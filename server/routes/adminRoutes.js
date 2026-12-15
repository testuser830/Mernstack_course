const express = require('express');
const router = express.Router();
const authMiddleware = require('../middleware/authMiddleware');
const adminOnly = require('../middleware/adminMiddleware');
const {
  getAdminStats,
  getAllUsersAdmin,
  toggleBlockUser,
  deleteUserAdmin,
} = require('../controllers/adminController');

router.use(authMiddleware, adminOnly);

router.get('/stats', getAdminStats);
router.get('/users', getAllUsersAdmin);
router.patch('/users/:id/block', toggleBlockUser);
router.delete('/users/:id', deleteUserAdmin);

module.exports = router;
