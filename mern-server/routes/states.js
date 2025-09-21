const express = require('express');
const router = express.Router();
const State = require('../models/State');

// GET /api/states  -> list states
router.get('/', async (req, res) => {
  try {
    const states = await State.find().sort({ name: 1 });
    res.json(states);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// POST create state (used by seed or admin)
router.post('/', async (req, res) => {
  try {
    const s = new State({ name: req.body.name });
    const saved = await s.save();
    res.status(201).json(saved);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

module.exports = router;
