const Notification = require('../models/Notification');
const User = require('../models/User');
const { sendMatchEmail } = require('../utils/sendEmail');

// GET /api/notifications — Fetch Recent Notifications & Unread Count
const getNotifications = async (req, res, next) => {
  try {
    const [notifications, unreadCount, user] = await Promise.all([
      Notification.find({ userId: req.user.id }).sort({ createdAt: -1 }).limit(20),
      Notification.countDocuments({ userId: req.user.id, isRead: false }),
      User.findById(req.user.id).select('notificationPrefs'),
    ]);

    res.status(200).json({
      success: true,
      notifications,
      unreadCount,
      notificationPrefs: user?.notificationPrefs || {
        emailMatches: true,
        toastMessages: true,
        pushAlerts: false,
      },
    });
  } catch (err) {
    next(err);
  }
};

// PATCH /api/notifications/read-all — Mark All Unread Alerts as Read
const markAllRead = async (req, res, next) => {
  try {
    await Notification.updateMany(
      { userId: req.user.id, isRead: false },
      { $set: { isRead: true } }
    );
    res.status(200).json({ success: true, unreadCount: 0 });
  } catch (err) {
    next(err);
  }
};

// PUT /api/users/notifications — Save User Notification Channel Preferences
const updateNotificationPrefs = async (req, res, next) => {
  try {
    const { emailMatches = true, toastMessages = true, pushAlerts = false } =
      req.body || {};

    const updated = await User.findByIdAndUpdate(
      req.user.id,
      {
        notificationPrefs: {
          emailMatches: Boolean(emailMatches),
          toastMessages: Boolean(toastMessages),
          pushAlerts: Boolean(pushAlerts),
        },
      },
      { new: true }
    ).select('notificationPrefs');

    res.status(200).json({
      success: true,
      notificationPrefs: updated.notificationPrefs,
    });
  } catch (err) {
    next(err);
  }
};

// Internal Event Trigger — Create Match Notification + Send Email Respecting Prefs
const notifyMatchEvent = async (io, userA, userB) => {
  try {
    const [docA, docB] = await Promise.all([
      Notification.create({
        userId: userA._id,
        type: 'match',
        text: `It's a Match! You and ${userB.name} liked each other.`,
      }),
      Notification.create({
        userId: userB._id,
        type: 'match',
        text: `It's a Match! You and ${userA.name} liked each other.`,
      }),
    ]);

    if (io) {
      io.emit('newNotification', { userId: String(userA._id), notification: docA });
      io.emit('newNotification', { userId: String(userB._id), notification: docB });
    }

    if (userA.notificationPrefs?.emailMatches !== false) {
      sendMatchEmail(userA.email, userB.name).catch(() => {});
    }
    if (userB.notificationPrefs?.emailMatches !== false) {
      sendMatchEmail(userB.email, userA.name).catch(() => {});
    }
  } catch (err) {
    console.error('Notification trigger error:', err.message);
  }
};

module.exports = {
  getNotifications,
  markAllRead,
  updateNotificationPrefs,
  notifyMatchEvent,
};
