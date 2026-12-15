const express = require('express');
const router = express.Router();
const authMiddleware = require('../middleware/authMiddleware');
const { recordSwipe, undoLastSwipe } = require('../controllers/swipeController');
const { likeUser, dislikeUser } = require('../controllers/matchController');

router.post('/', authMiddleware, recordSwipe);
router.post('/undo', authMiddleware, undoLastSwipe);
router.post('/like/:targetId', authMiddleware, likeUser);
router.post('/dislike/:targetId', authMiddleware, dislikeUser);

module.exports = router;
