const express = require('express');
const { protect } = require('../middleware/authMiddleware');
const { upload } = require('../config/cloudinary');
const createCRUD = require('../controllers/crudController');

// Models
const Project = require('../models/Project');
const Skill = require('../models/Skill');
const Experience = require('../models/Experience');
const Education = require('../models/Education');
const { Certification, Achievement, Timeline, Tool } = require('../models/Extras');

const makeRouter = (Model, sortField = 'order', hasImage = false) => {
  const router = express.Router();
  const crud = createCRUD(Model, sortField);

  router.get('/', crud.getAll);
  router.get('/:id', crud.getOne);

  if (hasImage) {
    router.post('/', protect, upload.single('image'), async (req, res) => {
      try {
        const data = { ...req.body };
        if (req.file) data.image = req.file.path;
        if (data.techStack && typeof data.techStack === 'string') data.techStack = JSON.parse(data.techStack);
        if (data.bullets && typeof data.bullets === 'string') data.bullets = JSON.parse(data.bullets);
        if (data.techUsed && typeof data.techUsed === 'string') data.techUsed = JSON.parse(data.techUsed);
        const item = await Model.create(data);
        res.status(201).json(item);
      } catch (err) {
        res.status(400).json({ message: err.message });
      }
    });
    router.put('/:id', protect, upload.single('image'), async (req, res) => {
      try {
        const data = { ...req.body };
        if (req.file) data.image = req.file.path;
        if (data.techStack && typeof data.techStack === 'string') data.techStack = JSON.parse(data.techStack);
        if (data.bullets && typeof data.bullets === 'string') data.bullets = JSON.parse(data.bullets);
        if (data.techUsed && typeof data.techUsed === 'string') data.techUsed = JSON.parse(data.techUsed);
        const item = await Model.findByIdAndUpdate(req.params.id, data, { new: true });
        if (!item) return res.status(404).json({ message: 'Not found' });
        res.json(item);
      } catch (err) {
        res.status(400).json({ message: err.message });
      }
    });
  } else {
    router.post('/', protect, crud.create);
    router.put('/:id', protect, crud.update);
  }

  router.delete('/:id', protect, crud.remove);
  return router;
};

module.exports = {
  projectRouter: makeRouter(Project, 'order', true),
  skillRouter: makeRouter(Skill, 'order'),
  experienceRouter: makeRouter(Experience, 'order', true),
  educationRouter: makeRouter(Education, 'order', true),
  certificationRouter: makeRouter(Certification, 'order', true),
  achievementRouter: makeRouter(Achievement, 'order', true),
  timelineRouter: makeRouter(Timeline, 'date'),
  toolRouter: makeRouter(Tool, 'order'),
};
