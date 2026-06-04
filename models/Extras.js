const mongoose = require('mongoose');

const certificationSchema = new mongoose.Schema({
  title: { type: String, required: true },
  issuer: { type: String, required: true },
  date: { type: Date },
  credentialId: { type: String },
  credentialUrl: { type: String },
  image: { type: String },
  order: { type: Number, default: 0 },
}, { timestamps: true });

const achievementSchema = new mongoose.Schema({
  title: { type: String, required: true },
  description: { type: String },
  date: { type: Date },
  category: { type: String, enum: ['award', 'hackathon', 'coding', 'academic', 'other'], default: 'other' },
  link: { type: String },
  image: { type: String },
  order: { type: Number, default: 0 },
}, { timestamps: true });

const timelineSchema = new mongoose.Schema({
  title: { type: String, required: true },
  description: { type: String },
  date: { type: Date, required: true },
  type: { type: String, enum: ['education', 'work', 'project', 'achievement', 'other'], default: 'other' },
  icon: { type: String },
  order: { type: Number, default: 0 },
}, { timestamps: true });

const toolSchema = new mongoose.Schema({
  name: { type: String, required: true },
  category: { type: String, enum: ['editor', 'devops', 'design', 'collaboration', 'testing', 'other'], default: 'other' },
  icon: { type: String },
  description: { type: String },
  order: { type: Number, default: 0 },
}, { timestamps: true });

module.exports = {
  Certification: mongoose.model('Certification', certificationSchema),
  Achievement: mongoose.model('Achievement', achievementSchema),
  Timeline: mongoose.model('Timeline', timelineSchema),
  Tool: mongoose.model('Tool', toolSchema),
};
