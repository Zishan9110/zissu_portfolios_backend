const jwt = require('jsonwebtoken');
const Admin = require('../models/Admin');

const generateToken = (id) =>
  jwt.sign({ id }, process.env.JWT_SECRET, { expiresIn: '7d' });

// POST /api/auth/login
const login = async (req, res) => {
  const { email, password } = req.body;
  const admin = await Admin.findOne({ email });
  if (admin && (await admin.matchPassword(password))) {
    return res.json({
      _id: admin._id,
      email: admin.email,
      token: generateToken(admin._id),
    });
  }
  res.status(401).json({ message: 'Invalid credentials' });
};

// POST /api/auth/setup  (first-time only)
const setup = async (req, res) => {
  const count = await Admin.countDocuments();
  if (count > 0) return res.status(400).json({ message: 'Admin already exists' });
  const { email, password } = req.body;
  const admin = await Admin.create({ email, password });
  res.status(201).json({
    _id: admin._id,
    email: admin.email,
    token: generateToken(admin._id),
  });
};

// PUT /api/auth/change-password
const changePassword = async (req, res) => {
  const admin = await Admin.findById(req.admin.id);
  const { currentPassword, newPassword } = req.body;
  if (!(await admin.matchPassword(currentPassword))) {
    return res.status(401).json({ message: 'Current password is incorrect' });
  }
  admin.password = newPassword;
  await admin.save();
  res.json({ message: 'Password updated' });
};

module.exports = { login, setup, changePassword };
