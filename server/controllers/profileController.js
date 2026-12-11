const User = require('../models/User');
const cloudinary = require('../config/cloudinary');

const uploadToCloudinary = (buffer) =>
  new Promise((resolve, reject) => {
    const stream = cloudinary.uploader.upload_stream(
      { folder: 'mern_profiles' },
      (err, result) => (err ? reject(err) : resolve(result.secure_url))
    );
    stream.end(buffer);
  });

const parseBoolean = (val) => val === true || val === 'true';

// PUT /api/users/profile — Edit Profile Info + Photo Upload (Protected)
const updateProfile = async (req, res, next) => {
  try {
    const { name, bio, age, gender, interests, phone, showEmail, showPhone } = req.body || {};
    const updates = {};

    if (name !== undefined && name.trim()) updates.name = name.trim();
    if (bio !== undefined) updates.bio = bio;
    if (age !== undefined && age !== '') updates.age = Number(age);
    if (gender !== undefined) updates.gender = gender;
    if (phone !== undefined) updates.phone = phone;
    if (showEmail !== undefined) updates.showEmail = parseBoolean(showEmail);
    if (showPhone !== undefined) updates.showPhone = parseBoolean(showPhone);

    if (interests !== undefined) {
      updates.interests = Array.isArray(interests)
        ? interests
        : String(interests)
            .split(',')
            .map((s) => s.trim())
            .filter(Boolean);
    }

    if (req.file) {
      if (process.env.CLOUD_NAME && process.env.CLOUD_API_KEY && process.env.CLOUD_API_SECRET) {
        updates.avatarUrl = await uploadToCloudinary(req.file.buffer);
      } else {
        // Local demo fallback when Cloudinary keys are not yet configured in .env
        updates.avatarUrl = `data:${req.file.mimetype};base64,${req.file.buffer.toString('base64')}`;
      }
    }

    const updated = await User.findByIdAndUpdate(
      req.user.id,
      updates,
      { returnDocument: 'after', runValidators: true }
    ).select('-password');

    if (!updated) {
      return res.status(404).json({ success: false, message: 'User not found' });
    }

    res.status(200).json({ success: true, user: updated });
  } catch (err) {
    next(err);
  }
};

// GET /api/users/public/:id — Strip Hidden Fields Based on User Visibility
const getPublicProfile = async (req, res, next) => {
  try {
    const user = await User.findById(req.params.id).select('-password').lean();
    if (!user) {
      return res.status(404).json({ success: false, message: 'User not found' });
    }

    if (!user.showEmail) delete user.email;
    if (!user.showPhone) delete user.phone;

    res.status(200).json({ success: true, user });
  } catch (err) {
    next(err);
  }
};

module.exports = { updateProfile, getPublicProfile };
