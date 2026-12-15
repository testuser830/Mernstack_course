const User = require('../models/User');
const Match = require('../models/Match');
const { notifyMatchEvent } = require('./notificationController');

// POST /api/swipes/like/:targetId
const likeUser = async (req, res, next) => {
  try {
    const myId = req.user.id;
    const { targetId } = req.params;

    if (targetId === myId) {
      return res.status(400).json({ success: false, message: 'Cannot like yourself' });
    }

    const [target, currentUser] = await Promise.all([
      User.findById(targetId).select('name email avatarUrl likedUsers notificationPrefs'),
      User.findById(myId).select('name email notificationPrefs'),
    ]);

    if (!target) {
      return res.status(404).json({ success: false, message: 'User not found' });
    }

    await User.findByIdAndUpdate(myId, { $addToSet: { likedUsers: targetId } });

    const isMutual = (target.likedUsers || []).some((id) => id.toString() === myId);
    let match = null;

    if (isMutual) {
      match = await Match.findOne({ users: { $all: [myId, targetId] } });
      if (!match) {
        match = await Match.create({ users: [myId, targetId] });
        if (currentUser) {
          notifyMatchEvent(req.app.get('io'), currentUser, target);
        }
      }
    }

    res.status(200).json({
      success: true,
      isMatch: isMutual,
      match,
      matchedUser: isMutual
        ? { id: target._id, name: target.name, avatarUrl: target.avatarUrl }
        : null,
    });
  } catch (err) {
    next(err);
  }
};

// POST /api/swipes/dislike/:targetId
const dislikeUser = async (req, res, next) => {
  try {
    await User.findByIdAndUpdate(req.user.id, {
      $addToSet: { dislikedUsers: req.params.targetId },
    });
    res.status(200).json({ success: true, isMatch: false });
  } catch (err) {
    next(err);
  }
};

// GET /api/matches — Fetch all matched profiles
const getMatches = async (req, res, next) => {
  try {
    const matches = await Match.find({ users: req.user.id })
      .populate('users', 'name bio age avatarUrl')
      .sort({ createdAt: -1 });

    const formatted = matches.map((m) => {
      const partner = m.users.find((u) => u._id.toString() !== req.user.id);
      return {
        matchId: m._id,
        matchedAt: m.matchedAt,
        user: partner,
        partner,
      };
    });

    res.status(200).json({ success: true, matches: formatted });
  } catch (err) {
    next(err);
  }
};

// DELETE /api/matches/:matchId — Remove Match Safely
const removeMatch = async (req, res, next) => {
  try {
    const match = await Match.findById(req.params.matchId);
    if (!match) {
      return res.status(404).json({ success: false, message: 'Match not found' });
    }

    const isParticipant = match.users.some((id) => id.toString() === req.user.id);
    if (!isParticipant) {
      return res.status(403).json({ success: false, message: 'Forbidden' });
    }

    await match.deleteOne();
    res.status(200).json({ success: true, message: 'Match removed' });
  } catch (err) {
    next(err);
  }
};

// GET /api/users/stats — Count Total Swipes & Matches
const getActivityStats = async (req, res, next) => {
  try {
    const [user, totalMatches] = await Promise.all([
      User.findById(req.user.id).select('likedUsers dislikedUsers'),
      Match.countDocuments({ users: req.user.id }),
    ]);

    const totalLikes = (user?.likedUsers || []).length;
    const totalDislikes = (user?.dislikedUsers || []).length;

    res.status(200).json({
      success: true,
      totalLikes,
      totalDislikes,
      totalSwipes: totalLikes + totalDislikes,
      totalMatches,
    });
  } catch (err) {
    next(err);
  }
};

module.exports = {
  likeUser,
  dislikeUser,
  getMatches,
  removeMatch,
  getActivityStats,
};
