const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');
const connectDB = require('./config/db');

dotenv.config();
connectDB();

const app = express();

app.use(cors({
  origin: [
    'http://localhost:3000',
    'http://localhost:5173',
    'https://zishans-portfolio.netlify.app'
  ],
  credentials: true,
}));

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Routes
app.use('/api/auth', require('./routes/authRoutes'));
app.use('/api/profile', require('./routes/profileRoutes'));

const {
  projectRouter,
  skillRouter,
  experienceRouter,
  educationRouter,
  certificationRouter,
  achievementRouter,
  timelineRouter,
  toolRouter,
} = require('./routes/crudRoutes');

app.use('/api/projects', projectRouter);
app.use('/api/skills', skillRouter);
app.use('/api/experience', experienceRouter);
app.use('/api/education', educationRouter);
app.use('/api/certifications', certificationRouter);
app.use('/api/achievements', achievementRouter);
app.use('/api/timeline', timelineRouter);
app.use('/api/tools', toolRouter);

// Health check
app.get('/api/health', (req, res) => {
  res.json({ status: 'OK', timestamp: new Date() });
});

// Error handler
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({ message: err.message || 'Server Error' });
});

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`🚀 Server running on port ${PORT}`);
});