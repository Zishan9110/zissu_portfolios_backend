// Generic CRUD factory for simple models
const createCRUD = (Model, sortField = 'order') => ({
  getAll: async (req, res) => {
    const items = await Model.find().sort({ [sortField]: 1, createdAt: -1 });
    res.json(items);
  },

  getOne: async (req, res) => {
    const item = await Model.findById(req.params.id);
    if (!item) return res.status(404).json({ message: 'Not found' });
    res.json(item);
  },

  create: async (req, res) => {
    const item = await Model.create(req.body);
    res.status(201).json(item);
  },

  update: async (req, res) => {
    const item = await Model.findByIdAndUpdate(req.params.id, req.body, { new: true, runValidators: true });
    if (!item) return res.status(404).json({ message: 'Not found' });
    res.json(item);
  },

  remove: async (req, res) => {
    const item = await Model.findByIdAndDelete(req.params.id);
    if (!item) return res.status(404).json({ message: 'Not found' });
    res.json({ message: 'Deleted successfully' });
  },
});

module.exports = createCRUD;
