const Match = require('../models/Match');
const Message = require('../models/Message');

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

    // Mark incoming messages as read when opening chat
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

module.exports = { getMessages, createMessage };
