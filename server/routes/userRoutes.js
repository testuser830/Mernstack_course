const express = require('express');
const router = express.Router();
const authMiddleware = require('../middleware/authMiddleware');
const upload = require('../middleware/upload');
const {
  getAllUsers,
  registerUser,
  loginUser,
  getProfile,
  updateUser,
  deleteUser,
} = require('../controllers/userController');
const {
  updateProfile,
  getPublicProfile,
} = require('../controllers/profileController');
const { getDiscoveryFeed } = require('../controllers/swipeController');
const { getActivityStats } = require('../controllers/matchController');
const {
  searchUsers,
  getPreferences,
  savePreferences,
} = require('../controllers/searchController');
const { updateNotificationPrefs } = require('../controllers/notificationController');

router.get('/', getAllUsers);
router.post('/register', registerUser);
router.post('/login', loginUser);
router.get('/feed', authMiddleware, getDiscoveryFeed);
router.get('/search', authMiddleware, searchUsers);
router.get('/preferences', authMiddleware, getPreferences);
router.put('/preferences', authMiddleware, savePreferences);
router.put('/notifications', authMiddleware, updateNotificationPrefs);
router.get('/stats', authMiddleware, getActivityStats);
router.get('/profile', authMiddleware, getProfile);
router.put('/profile', authMiddleware, upload.single('avatar'), updateProfile);
router.get('/public/:id', getPublicProfile);
router.put('/:id', updateUser);
router.delete('/:id', deleteUser);

module.exports = router;
