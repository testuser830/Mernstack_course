const mongoose = require('mongoose');
const Match = require('../models/Match');
const Message = require('../models/Message');

// GET /api/messages/unread/counts — Unread Message Counts Per Match
const getUnreadCounts = async (req, res, next) => {
  try {
    const matches = await Match.find({ users: req.user.id }).select('_id');
    const matchIds = matches.map((m) => m._id);

    const unreadDocs = await Message.aggregate([
      {
        $match: {
          matchId: { $in: matchIds },
          senderId: { $ne: new mongoose.Types.ObjectId(req.user.id) },
          isRead: false,
        },
      },
      { $group: { _id: '$matchId', count: { $sum: 1 } } },
    ]);

    const unreadByMatch = {};
    let totalUnread = 0;
    for (const row of unreadDocs) {
      const id = String(row._id);
      unreadByMatch[id] = row.count;
      totalUnread += row.count;
    }

    res.status(200).json({ success: true, totalUnread, unreadByMatch });
  } catch (err) {
    next(err);
  }
};

// PATCH /api/messages/:matchId/read — Mark Incoming Messages Read Immediately
const markMessagesRead = async (req, res, next) => {
  try {
    const match = await Match.findById(req.params.matchId);
    if (!match) {
      return res.status(404).json({ success: false, message: 'Match not found' });
    }

    const isParticipant = match.users.some((id) => id.toString() === req.user.id);
    if (!isParticipant) {
      return res.status(403).json({ success: false, message: 'Forbidden' });
    }

    await Message.updateMany(
      {
        matchId: req.params.matchId,
        senderId: { $ne: req.user.id },
        isRead: false,
      },
      { $set: { isRead: true } }
    );

    res.status(200).json({ success: true, matchId: req.params.matchId });
  } catch (err) {
    next(err);
  }
};

// GET /api/messages/:matchId — Load Chat History Safely
const getMessages = async (req, res, next) => {
  try {
    const match = await Match.findById(req.params.matchId);
    if (!match) {
      return res.status(404).json({ success: false, message: 'Match not found' });
    }

    const isParticipant = match.users.some((id) => id.toString() === req.user.id);
    if (!isParticipant) {
      return res.status(403).json({ success: false, message: 'Forbidden' });
    }

    await Message.updateMany(
      {
        matchId: req.params.matchId,
        senderId: { $ne: req.user.id },
        isRead: false,
      },
      { $set: { isRead: true } }
    );

    const messages = await Message.find({ matchId: req.params.matchId }).sort({
      createdAt: 1,
    });

    const partnerId = match.users.find((id) => id.toString() !== req.user.id);

    res.status(200).json({
      success: true,
      messages,
      partnerId,
    });
  } catch (err) {
    next(err);
  }
};

// POST /api/messages/:matchId — Save a Message via REST Fallback
const createMessage = async (req, res, next) => {
  try {
    const { text } = req.body;
    if (!text || !text.trim()) {
      return res
        .status(400)
        .json({ success: false, message: 'Message text is required' });
    }

    const match = await Match.findById(req.params.matchId);
    if (!match) {
      return res.status(404).json({ success: false, message: 'Match not found' });
    }

    const isParticipant = match.users.some((id) => id.toString() === req.user.id);
    if (!isParticipant) {
      return res.status(403).json({ success: false, message: 'Forbidden' });
    }

    const msg = await Message.create({
      matchId: req.params.matchId,
      senderId: req.user.id,
      text: text.trim(),
    });

    res.status(201).json({ success: true, message: msg });
  } catch (err) {
    next(err);
  }
};

module.exports = {
  getUnreadCounts,
  markMessagesRead,
  getMessages,
  createMessage,
};
