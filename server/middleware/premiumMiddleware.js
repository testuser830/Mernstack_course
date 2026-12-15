const User = require('../models/User');

const premiumOnly = async (req, res, next) => {
  try {
    const user = await User.findById(req.user.id).select('isPremium premiumUntil plan');
    const isExpired = user?.premiumUntil && new Date(user.premiumUntil) < new Date();
    if (!user?.isPremium || isExpired) {
      return res.status(403).json({
        success: false,
        message: 'Upgrade to a Premium plan to unlock this feature.',
      });
    }
    req.premiumPlan = user.plan;
    next();
  } catch (err) {
    next(err);
  }
};

module.exports = premiumOnly;
