const express = require('express');
const router = express.Router();
const { getProfile, updateProfile, uploadImage, uploadResume } = require('../controllers/profileController');
const { protect } = require('../middleware/authMiddleware');
const { upload } = require('../config/cloudinary');

router.get('/', getProfile);
router.put('/', protect, updateProfile);
router.post('/upload-image', protect, upload.single('image'), uploadImage);
router.post('/upload-resume', protect, upload.single('resume'), uploadResume);

module.exports = router;
