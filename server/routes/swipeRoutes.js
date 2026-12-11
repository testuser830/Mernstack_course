const express = require('express');
const router = express.Router();
const authMiddleware = require('../middleware/authMiddleware');
const { recordSwipe, undoLastSwipe } = require('../controllers/swipeController');

router.post('/', authMiddleware, recordSwipe);
router.post('/undo', authMiddleware, undoLastSwipe);

module.exports = router;
