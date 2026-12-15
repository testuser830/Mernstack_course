const PLANS = {
  plus: {
    id: 'plus',
    name: 'Plus',
    priceInINR: 199,
    priceInCents: 499,
    durationDays: 30,
    perks: ['Unlimited Rewinds (Undo)', '5 Profile Boosts / month', 'Ad-free Discovery Deck'],
  },
  gold: {
    id: 'gold',
    name: 'Gold',
    priceInINR: 499,
    priceInCents: 999,
    durationDays: 30,
    perks: [
      'Everything in Plus',
      'See Who Liked You',
      'Priority Match Placement',
      'GOLD Verified Badge',
    ],
  },
};

module.exports = { PLANS };
