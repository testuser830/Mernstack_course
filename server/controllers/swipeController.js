const User = require('../models/User');

// GET /api/users/feed — Fetch unseen random profiles
const getDiscoveryFeed = async (req, res, next) => {
  try {
    const me = await User.findById(req.user.id);
    if (!me) {
      return res.status(404).json({ success: false, message: 'User not found' });
    }

    const excludedIds = [me._id, ...(me.likedUsers || []), ...(me.dislikedUsers || [])];

    const profiles = await User.aggregate([
      { $match: { _id: { $nin: excludedIds } } },
      { $sample: { size: 15 } },
      { $project: { password: 0, email: 0, phone: 0 } },
    ]);

    res.status(200).json({ success: true, profiles });
  } catch (err) {
    next(err);
  }
};

// POST /api/swipes — Record left/right swipe without duplicates
const recordSwipe = async (req, res, next) => {
  try {
    const { targetUserId, direction } = req.body || {};

    if (!['left', 'right'].includes(direction)) {
      return res.status(400).json({ success: false, message: 'Direction must be left or right' });
    }
    if (!targetUserId) {
      return res.status(400).json({ success: false, message: 'targetUserId is required' });
    }
    if (targetUserId === req.user.id) {
      return res.status(400).json({ success: false, message: 'Cannot swipe on yourself' });
    }

    const field = direction === 'right' ? 'likedUsers' : 'dislikedUsers';
    await User.findByIdAndUpdate(req.user.id, {
      $addToSet: { [field]: targetUserId },
    });

    res.status(200).json({ success: true, direction, targetUserId });
  } catch (err) {
    next(err);
  }
};

// POST /api/swipes/undo — Undo last swipe from MongoDB
const undoLastSwipe = async (req, res, next) => {
  try {
    const { targetUserId } = req.body || {};
    if (!targetUserId) {
      return res.status(400).json({ success: false, message: 'targetUserId is required' });
    }

    await User.findByIdAndUpdate(req.user.id, {
      $pull: { likedUsers: targetUserId, dislikedUsers: targetUserId },
    });

    res.status(200).json({ success: true, message: 'Swipe undone' });
  } catch (err) {
    next(err);
  }
};

module.exports = { getDiscoveryFeed, recordSwipe, undoLastSwipe };
