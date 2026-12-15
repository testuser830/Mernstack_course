const express = require('express');
const router = express.Router();
const authMiddleware = require('../middleware/authMiddleware');
const premiumOnly = require('../middleware/premiumMiddleware');
const {
  getPlans,
  createCheckout,
  confirmPayment,
  getPremiumPerks,
} = require('../controllers/paymentController');

router.get('/plans', getPlans);
router.post('/create-checkout', authMiddleware, createCheckout);
router.post('/confirm', authMiddleware, confirmPayment);
router.get('/premium-perks', authMiddleware, premiumOnly, getPremiumPerks);

module.exports = router;
