const express = require('express');
const router = express.Router();
const Chat = require('../models/Chat');
const { protect, adminOnly } = require('../middleware/auth');

// User: Send message
router.post('/', protect, async (req, res) => {
  try {
    const chat = await Chat.create({ user: req.user._id, message: req.body.message, sender: 'user' });
    res.status(201).json(chat);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// User: Get own conversation
router.get('/my', protect, async (req, res) => {
  try {
    const chats = await Chat.find({ user: req.user._id }).sort({ createdAt: 1 });
    res.json(chats);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// Admin: Get all conversations
router.get('/all', protect, adminOnly, async (req, res) => {
  try {
    const chats = await Chat.find().populate('user', 'name email avatar').sort({ createdAt: -1 });
    res.json(chats);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// Admin: Get conversation by user
router.get('/user/:userId', protect, adminOnly, async (req, res) => {
  try {
    const chats = await Chat.find({ user: req.params.userId })
      .populate('user', 'name email').sort({ createdAt: 1 });
    res.json(chats);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// Admin: Reply
router.post('/reply/:userId', protect, adminOnly, async (req, res) => {
  try {
    const chat = await Chat.create({
      user: req.params.userId, message: req.body.message, sender: 'admin',
    });
    res.status(201).json(chat);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

module.exports = router;
