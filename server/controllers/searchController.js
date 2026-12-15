const User = require('../models/User');

// GET /api/users/search — Dynamic Multi-Field Filtering, Sorting & Pagination
const searchUsers = async (req, res, next) => {
  try {
    const {
      q,
      city,
      gender,
      minAge,
      maxAge,
      interests,
      sortBy = 'newest',
      page = 1,
      limit = 8,
    } = req.query;

    const query = { _id: { $ne: req.user.id } };

    if (q && q.trim()) {
      const regex = { $regex: q.trim(), $options: 'i' };
      query.$or = [{ name: regex }, { bio: regex }, { city: regex }];
    }

    if (city && city.trim()) {
      query.city = { $regex: city.trim(), $options: 'i' };
    }

    if (gender && gender.trim()) {
      query.gender = gender.trim();
    }

    if (minAge || maxAge) {
      query.age = {};
      if (minAge) query.age.$gte = Number(minAge);
      if (maxAge) query.age.$lte = Number(maxAge);
    }

    if (interests && interests.trim()) {
      const tags = interests
        .split(',')
        .map((t) => t.trim())
        .filter(Boolean)
        .map((t) => new RegExp(t, 'i'));
      if (tags.length > 0) {
        query.interests = { $in: tags };
      }
    }

    const sortMap = {
      ageAsc: { age: 1 },
      ageDesc: { age: -1 },
      newest: { createdAt: -1 },
    };
    const sortOrder = sortMap[sortBy] || { createdAt: -1 };

    const safePage = Math.max(Number(page) || 1, 1);
    const safeLimit = Math.min(Math.max(Number(limit) || 8, 1), 50);
    const skip = (safePage - 1) * safeLimit;

    const [users, total] = await Promise.all([
      User.find(query)
        .select('name bio age gender city interests avatarUrl createdAt')
        .sort(sortOrder)
        .skip(skip)
        .limit(safeLimit),
      User.countDocuments(query),
    ]);

    res.status(200).json({
      success: true,
      users,
      total,
      page: safePage,
      totalPages: Math.max(Math.ceil(total / safeLimit), 1),
    });
  } catch (err) {
    next(err);
  }
};

// GET /api/users/preferences — Read Saved Search Preferences
const getPreferences = async (req, res, next) => {
  try {
    const user = await User.findById(req.user.id).select('preferences');
    res.status(200).json({
      success: true,
      preferences: user?.preferences || {},
    });
  } catch (err) {
    next(err);
  }
};

// PUT /api/users/preferences — Save Preferred Search Filters
const savePreferences = async (req, res, next) => {
  try {
    const { city = '', gender = '', minAge, maxAge, interests = [] } = req.body;
    const normalizedInterests = Array.isArray(interests)
      ? interests
      : String(interests)
          .split(',')
          .map((t) => t.trim())
          .filter(Boolean);

    const updated = await User.findByIdAndUpdate(
      req.user.id,
      {
        preferences: {
          city,
          gender,
          minAge: minAge ? Number(minAge) : undefined,
          maxAge: maxAge ? Number(maxAge) : undefined,
          interests: normalizedInterests,
        },
      },
      { new: true }
    ).select('preferences');

    res.status(200).json({
      success: true,
      message: 'Preferences saved successfully',
      preferences: updated.preferences,
    });
  } catch (err) {
    next(err);
  }
};

module.exports = { searchUsers, getPreferences, savePreferences };
