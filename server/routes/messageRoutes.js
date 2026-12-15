const express = require('express');
const router = express.Router();
const authMiddleware = require('../middleware/authMiddleware');
const { getMessages, createMessage } = require('../controllers/messageController');

router.get('/:matchId', authMiddleware, getMessages);
router.post('/:matchId', authMiddleware, createMessage);

module.exports = router;
