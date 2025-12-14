const express = require('express');
const router = express.Router();
const Pickup = require('../models/Pickup');

// @route   POST /api/pickups
// @desc    Create a new pickup request
router.post('/', async (req, res) => {
  try {
    const newPickup = new Pickup(req.body);
    await newPickup.save();
    res.status(201).json({ message: 'Pickup scheduled successfully!', pickup: newPickup });
  } catch (err) {
    console.error('❌ Error creating pickup:', err);
    res.status(500).json({ message: 'Server error while scheduling pickup' });
  }
});

// @route   GET /api/pickups
// @desc    Get all pickup requests
router.get('/', async (req, res) => {
  try {
    const pickups = await Pickup.find().sort({ createdAt: -1 });
    res.json(pickups);
  } catch (err) {
    console.error('❌ Error fetching pickups:', err);
    res.status(500).json({ message: 'Server error fetching pickups' });
  }
});

// @route   PATCH /api/pickups/:id
// @desc    Mark pickup as collected
router.patch('/:id', async (req, res) => {
  try {
    const pickup = await Pickup.findByIdAndUpdate(
      req.params.id,
      { status: 'Collected' },
      { new: true }
    );
    res.json({ message: 'Pickup marked as collected', pickup });
  } catch (err) {
    console.error('❌ Error updating pickup:', err);
    res.status(500).json({ message: 'Server error updating pickup' });
  }
});

router.patch('/confirm/:id', async (req, res) => {
  try {
    const pickup = await Pickup.findByIdAndUpdate(
      req.params.id,
      { status: 'confirmed' }, // Set status to 'confirmed'
      { new: true }
    );
    if (!pickup) {
      return res.status(404).json({ message: 'Pickup not found' });
    }
    res.json({ message: 'Pickup status set to confirmed', pickup });
  } catch (err) {
    console.error('❌ Error confirming pickup:', err);
    res.status(500).json({ message: 'Server error confirming pickup' });
  }
});

// @route   PATCH /api/pickups/:id
// @desc    Mark pickup as collected (Existing route - Keep it)
router.patch('/:id', async (req, res) => {
  try {
    const pickup = await Pickup.findByIdAndUpdate(
      req.params.id,
      { status: 'collected' }, // Changed to lowercase 'collected' for consistency
      { new: true }
    );
    if (!pickup) {
      return res.status(404).json({ message: 'Pickup not found' });
    }
    res.json({ message: 'Pickup marked as collected', pickup });
  } catch (err) {
    console.error('❌ Error updating pickup:', err);
    res.status(500).json({ message: 'Server error updating pickup' });
  }
});

module.exports = router;
