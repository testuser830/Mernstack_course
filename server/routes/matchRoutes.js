const express = require('express');
const router = express.Router();
const authMiddleware = require('../middleware/authMiddleware');
const { getMatches, removeMatch } = require('../controllers/matchController');

router.get('/', authMiddleware, getMatches);
router.delete('/:matchId', authMiddleware, removeMatch);

module.exports = router;
