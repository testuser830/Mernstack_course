const User = require('../models/User');
const Match = require('../models/Match');
const Message = require('../models/Message');
const Notification = require('../models/Notification');

// GET /api/admin/stats — Aggregate Platform KPIs
const getAdminStats = async (req, res, next) => {
  try {
    const [totalUsers, totalMatches, totalMessages, blockedUsers] =
      await Promise.all([
        User.countDocuments(),
        Match.countDocuments(),
        Message.countDocuments(),
        User.countDocuments({ isBlocked: true }),
      ]);

    res.status(200).json({
      success: true,
      stats: { totalUsers, totalMatches, totalMessages, blockedUsers },
    });
  } catch (err) {
    next(err);
  }
};

// GET /api/admin/users — List All Users for Admin Table
const getAllUsersAdmin = async (req, res, next) => {
  try {
    const users = await User.find()
      .select('name email role isBlocked city age gender createdAt')
      .sort({ createdAt: -1 });
    res.status(200).json({ success: true, users });
  } catch (err) {
    next(err);
  }
};

// PATCH /api/admin/users/:id/block — Toggle Account Block Status
const toggleBlockUser = async (req, res, next) => {
  try {
    if (req.params.id === req.user.id) {
      return res
        .status(400)
        .json({ success: false, message: 'Admin cannot block themselves' });
    }

    const user = await User.findById(req.params.id).select('-password');
    if (!user) {
      return res.status(404).json({ success: false, message: 'User not found' });
    }

    user.isBlocked = !user.isBlocked;
    await user.save();

    res.status(200).json({
      success: true,
      message: user.isBlocked ? 'User blocked' : 'User unblocked',
      user,
    });
  } catch (err) {
    next(err);
  }
};

// DELETE /api/admin/users/:id — Delete User & Related Data Safely
const deleteUserAdmin = async (req, res, next) => {
  try {
    if (req.params.id === req.user.id) {
      return res
        .status(400)
        .json({ success: false, message: 'Admin cannot delete themselves' });
    }

    const deleted = await User.findByIdAndDelete(req.params.id);
    if (!deleted) {
      return res.status(404).json({ success: false, message: 'User not found' });
    }

    await Promise.all([
      Match.deleteMany({ users: req.params.id }),
      Message.deleteMany({ senderId: req.params.id }),
      Notification.deleteMany({ userId: req.params.id }),
    ]);

    res.status(200).json({
      success: true,
      message: 'User and related records deleted',
    });
  } catch (err) {
    next(err);
  }
};

module.exports = {
  getAdminStats,
  getAllUsersAdmin,
  toggleBlockUser,
  deleteUserAdmin,
};
