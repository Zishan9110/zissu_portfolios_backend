const mongoose = require('mongoose');

const profileSchema = new mongoose.Schema({
  name: { type: String, required: true },
  tagline: { type: String },
  bio: { type: String },
  about: { type: String },
  profileImage: { type: String },
  resumeUrl: { type: String },
  email: { type: String },
  phone: { type: String },
  location: { type: String },
  github: { type: String },
  linkedin: { type: String },
  twitter: { type: String },
  website: { type: String },
  goals: { type: String },
  availableForWork: { type: Boolean, default: true },
}, { timestamps: true });

module.exports = mongoose.model('Profile', profileSchema);
