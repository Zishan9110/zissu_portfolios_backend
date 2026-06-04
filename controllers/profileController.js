const Profile = require('../models/Profile');
const { cloudinary } = require('../config/cloudinary');

// GET /api/profile
const getProfile = async (req, res) => {
  const profile = await Profile.findOne();
  if (!profile) return res.status(404).json({ message: 'Profile not found' });
  res.json(profile);
};

// PUT /api/profile  (upsert)
const updateProfile = async (req, res) => {
  let profile = await Profile.findOne();
  if (!profile) {
    profile = await Profile.create(req.body);
  } else {
    Object.assign(profile, req.body);
    await profile.save();
  }
  res.json(profile);
};

// POST /api/profile/upload-image
const uploadImage = async (req, res) => {
  if (!req.file) return res.status(400).json({ message: 'No file uploaded' });
  const profile = await Profile.findOne();
  if (profile) {
    profile.profileImage = req.file.path;
    await profile.save();
  }
  res.json({ url: req.file.path });
};

// POST /api/profile/upload-resume
const uploadResume = async (req, res) => {
  if (!req.file) return res.status(400).json({ message: 'No file uploaded' });
  const profile = await Profile.findOne();
  if (profile) {
    profile.resumeUrl = req.file.path;
    await profile.save();
  }
  res.json({ url: req.file.path });
};

module.exports = { getProfile, updateProfile, uploadImage, uploadResume };
