const express = require('express');
const router = express.Router();
const Feedback = require('../models/Feedback');
const { protect, adminOnly } = require('../middleware/auth');

// Submit feedback
router.post('/', protect, async (req, res) => {
  try {
    const { vehicle, rating, comment } = req.body;
    const fb = await Feedback.create({ user: req.user._id, vehicle, rating, comment });
    res.status(201).json(fb);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// Get feedback for a vehicle
router.get('/vehicle/:id', async (req, res) => {
  try {
    const feedbacks = await Feedback.find({ vehicle: req.params.id, isApproved: true })
      .populate('user', 'name avatar');
    res.json(feedbacks);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// Admin: Get all feedbacks
router.get('/all', protect, adminOnly, async (req, res) => {
  try {
    const feedbacks = await Feedback.find()
      .populate('user', 'name email').populate('vehicle', 'name').sort({ createdAt: -1 });
    res.json(feedbacks);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// Admin: Approve feedback
router.put('/:id/approve', protect, adminOnly, async (req, res) => {
  try {
    const fb = await Feedback.findByIdAndUpdate(req.params.id, { isApproved: true }, { new: true });
    res.json(fb);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// Admin: Delete feedback
router.delete('/:id', protect, adminOnly, async (req, res) => {
  try {
    await Feedback.findByIdAndDelete(req.params.id);
    res.json({ message: 'Feedback deleted' });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

module.exports = router;
