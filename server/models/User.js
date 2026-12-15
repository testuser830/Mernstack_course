const mongoose = require('mongoose');

const userSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, 'Name is required'],
      trim: true,
      minlength: 2,
    },
    email: {
      type: String,
      required: [true, 'Email is required'],
      unique: true,
      lowercase: true,
      trim: true,
    },
    password: {
      type: String,
      required: [true, 'Password is required'],
      minlength: 6,
    },
    bio: {
      type: String,
      maxlength: 300,
      default: '',
    },
    age: {
      type: Number,
      min: 13,
      max: 100,
    },
    gender: {
      type: String,
      enum: ['Male', 'Female', 'Other', ''],
      default: '',
    },
    interests: [{ type: String, trim: true }],
    avatarUrl: {
      type: String,
      default: '',
    },
    phone: {
      type: String,
      default: '',
    },
    showEmail: {
      type: Boolean,
      default: false,
    },
    showPhone: {
      type: Boolean,
      default: false,
    },
    likedUsers: [{ type: mongoose.Schema.Types.ObjectId, ref: 'User' }],
    dislikedUsers: [{ type: mongoose.Schema.Types.ObjectId, ref: 'User' }],
    city: {
      type: String,
      default: '',
      trim: true,
    },
    preferences: {
      city: { type: String, default: '' },
      gender: { type: String, default: '' },
      minAge: { type: Number },
      maxAge: { type: Number },
      interests: [{ type: String }],
    },
    notificationPrefs: {
      emailMatches: { type: Boolean, default: true },
      toastMessages: { type: Boolean, default: true },
      pushAlerts: { type: Boolean, default: false },
    },
    role: {
      type: String,
      enum: ['user', 'admin'],
      default: 'user',
    },
    isBlocked: {
      type: Boolean,
      default: false,
    },
    isPremium: {
      type: Boolean,
      default: false,
    },
    plan: {
      type: String,
      enum: ['free', 'plus', 'gold'],
      default: 'free',
    },
    premiumUntil: {
      type: Date,
    },
  },
  { timestamps: true }
);

userSchema.index({ city: 1, gender: 1, age: 1 });

module.exports = mongoose.model('User', userSchema);
