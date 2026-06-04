const mongoose = require('mongoose');

const skillSchema = new mongoose.Schema({
  name: { type: String, required: true },
  category: {
    type: String,
    enum: ['language', 'framework', 'database', 'tool', 'cloud', 'other'],
    default: 'other'
  },
  proficiency: { type: Number, min: 0, max: 100, default: 80 },
  icon: { type: String },
  order: { type: Number, default: 0 },
}, { timestamps: true });

module.exports = mongoose.model('Skill', skillSchema);
