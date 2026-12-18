const express = require('express');
const router = express.Router();
const authMiddleware = require('../middleware/authMiddleware');
const {
  getUnreadCounts,
  markMessagesRead,
  getMessages,
  createMessage,
} = require('../controllers/messageController');

router.get('/unread/counts', authMiddleware, getUnreadCounts);
router.patch('/:matchId/read', authMiddleware, markMessagesRead);
router.get('/:matchId', authMiddleware, getMessages);
router.post('/:matchId', authMiddleware, createMessage);

module.exports = router;
