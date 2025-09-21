const express = require('express');
const router = express.Router();
const Person = require('../models/Person');

// GET all people (list)
router.get('/', async (req, res) => {
  try {
    const people = await Person.find()
      .populate('state')
      .populate('city')
      .sort({ createdAt: -1 });
    res.json(people);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// POST create person
router.post('/', async (req, res) => {
  try {
    const { firstName, lastName, email, mobile, state, city } = req.body;

    // server-side validation
    if (!firstName || !lastName || !email || !mobile || !state || !city) {
      return res.status(400).json({ message: 'All fields are required' });
    }
    if (!/^\d{10}$/.test(mobile)) {
      return res.status(400).json({ message: 'Mobile must be 10 digits' });
    }

    const person = new Person({ firstName, lastName, email, mobile, state, city });
    const saved = await person.save();
    res.status(201).json(saved);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

// GET /api/people/:id
router.get('/:id', async (req, res) => {
  try {
    const p = await Person.findById(req.params.id).populate('state').populate('city');
    if (!p) return res.status(404).json({ message: 'Not found' });
    res.json(p);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// PUT update person
router.put('/:id', async (req, res) => {
  try {
    const { firstName, lastName, email, mobile, state, city } = req.body;
    if (!firstName || !lastName || !email || !mobile || !state || !city) {
      return res.status(400).json({ message: 'All fields are required' });
    }
    if (!/^\d{10}$/.test(mobile)) {
      return res.status(400).json({ message: 'Mobile must be 10 digits' });
    }

    const updated = await Person.findByIdAndUpdate(
      req.params.id,
      { firstName, lastName, email, mobile, state, city },
      { new: true, runValidators: true }
    );
    if (!updated) return res.status(404).json({ message: 'Not found' });
    res.json(updated);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

// DELETE person
router.delete('/:id', async (req, res) => {
  try {
    const d = await Person.findByIdAndDelete(req.params.id);
    if (!d) return res.status(404).json({ message: 'Not found' });
    res.json({ message: 'Deleted' });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

module.exports = router;
