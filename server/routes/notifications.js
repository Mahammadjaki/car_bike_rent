const express = require('express');
const router = express.Router();
const Notification = require('../models/Notification');
const { protect, adminOnly } = require('../middleware/auth');

// Get user notifications
router.get('/', protect, async (req, res) => {
  try {
    const notifications = await Notification.find({
      $or: [{ user: req.user._id }, { isGlobal: true }],
    }).sort({ createdAt: -1 });
    res.json(notifications);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// Mark as read
router.put('/:id/read', protect, async (req, res) => {
  try {
    const n = await Notification.findByIdAndUpdate(req.params.id, { isRead: true }, { new: true });
    res.json(n);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// Admin: Send global notification
router.post('/send', protect, adminOnly, async (req, res) => {
  try {
    const { title, message, type, userId } = req.body;
    const data = { title, message, type: type || 'general' };
    if (userId) { data.user = userId; }
    else { data.isGlobal = true; }
    const n = await Notification.create(data);
    res.status(201).json(n);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// Admin: Get all notifications
router.get('/all', protect, adminOnly, async (req, res) => {
  try {
    const notifications = await Notification.find().populate('user', 'name email').sort({ createdAt: -1 });
    res.json(notifications);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

module.exports = router;
