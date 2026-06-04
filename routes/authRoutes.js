const express = require('express');
const router = express.Router();
const { login, setup, changePassword } = require('../controllers/authController');
const { protect } = require('../middleware/authMiddleware');

router.post('/login', login);
router.post('/setup', setup);
router.put('/change-password', protect, changePassword);

module.exports = router;
