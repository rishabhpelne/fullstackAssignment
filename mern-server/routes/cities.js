const express = require('express');
const router = express.Router();
const City = require('../models/City');

// GET /api/cities?stateId=...
router.get('/', async (req, res) => {
  try {
    const { stateId } = req.query;
    const filter = stateId ? { state: stateId } : {};
    const cities = await City.find(filter).populate('state').sort({ name: 1 });
    res.json(cities);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// POST create city
router.post('/', async (req, res) => {
  try {
    const c = new City({ name: req.body.name, state: req.body.state });
    const saved = await c.save();
    res.status(201).json(saved);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

module.exports = router;
