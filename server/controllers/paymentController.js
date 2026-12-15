const Stripe = require('stripe');
const Payment = require('../models/Payment');
const User = require('../models/User');
const { PLANS } = require('../config/plans');

const stripeClient =
  process.env.STRIPE_SECRET_KEY &&
  process.env.STRIPE_SECRET_KEY.startsWith('sk_')
    ? new Stripe(process.env.STRIPE_SECRET_KEY)
    : null;

// GET /api/payments/plans — Return Authoritative Plan Catalog
const getPlans = (req, res) => {
  res.status(200).json({ success: true, plans: Object.values(PLANS) });
};

// POST /api/payments/create-checkout — Initiate Stripe or Mock Checkout Session
const createCheckout = async (req, res, next) => {
  try {
    const { planId } = req.body || {};
    const selectedPlan = PLANS[planId];
    if (!selectedPlan) {
      return res.status(400).json({ success: false, message: 'Invalid plan selected' });
    }

    if (stripeClient) {
      const clientOrigin = process.env.CLIENT_URL || 'http://localhost:5173';
      const session = await stripeClient.checkout.sessions.create({
        mode: 'payment',
        line_items: [
          {
            price_data: {
              currency: 'usd',
              product_data: { name: `MERNApp ${selectedPlan.name} Plan` },
              unit_amount: selectedPlan.priceInCents,
            },
            quantity: 1,
          },
        ],
        success_url: `${clientOrigin}/pricing?status=success&plan=${selectedPlan.id}`,
        cancel_url: `${clientOrigin}/pricing?status=cancelled`,
      });

      return res.status(200).json({
        success: true,
        mode: 'stripe',
        checkoutUrl: session.url,
        sessionId: session.id,
        plan: selectedPlan,
      });
    }

    return res.status(200).json({
      success: true,
      mode: 'mock',
      sessionId: `mock_sess_${Date.now()}`,
      plan: selectedPlan,
    });
  } catch (err) {
    next(err);
  }
};

// POST /api/payments/confirm — Verify Plan Server-Side, Save Receipt & Upgrade User
const confirmPayment = async (req, res, next) => {
  try {
    const { planId, sessionId = '' } = req.body || {};
    const selectedPlan = PLANS[planId];
    if (!selectedPlan) {
      return res.status(400).json({ success: false, message: 'Invalid plan selected' });
    }

    const payment = await Payment.create({
      userId: req.user.id,
      plan: selectedPlan.id,
      amount: selectedPlan.priceInINR,
      currency: 'INR',
      status: 'paid',
      providerSessionId: sessionId || `mock_paid_${Date.now()}`,
    });

    const premiumUntil = new Date(
      Date.now() + selectedPlan.durationDays * 24 * 60 * 60 * 1000
    );

    const user = await User.findByIdAndUpdate(
      req.user.id,
      {
        isPremium: true,
        plan: selectedPlan.id,
        premiumUntil,
      },
      { new: true }
    ).select('name email isPremium plan premiumUntil');

    res.status(200).json({
      success: true,
      message: `${selectedPlan.name} plan activated!`,
      payment,
      user,
    });
  } catch (err) {
    next(err);
  }
};

// GET /api/payments/premium-perks — Server-Gated Endpoint Requiring Active Premium Plan
const getPremiumPerks = async (req, res) => {
  res.status(200).json({
    success: true,
    plan: req.premiumPlan,
    message: 'Premium perks unlocked: Profile Boost & Unlimited Rewinds active!',
  });
};

module.exports = {
  getPlans,
  createCheckout,
  confirmPayment,
  getPremiumPerks,
};
