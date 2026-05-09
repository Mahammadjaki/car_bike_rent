const express = require('express');
const router = express.Router();
const Booking = require('../models/Booking');
const Vehicle = require('../models/Vehicle');
const Notification = require('../models/Notification');
const { protect, adminOnly } = require('../middleware/auth');

// Create booking (user)
router.post('/', protect, async (req, res) => {
  try {
    const { vehicle, startDate, endDate, pickupLocation, notes } = req.body;
    const veh = await Vehicle.findById(vehicle);
    if (!veh) return res.status(404).json({ message: 'Vehicle not found' });

    const start = new Date(startDate);
    const end = new Date(endDate);
    const totalDays = Math.ceil((end - start) / (1000 * 60 * 60 * 24));
    if (totalDays < 1) return res.status(400).json({ message: 'Invalid date range' });

    // Check availability
    const conflict = await Booking.findOne({
      vehicle,
      status: { $in: ['Approved', 'Ongoing'] },
      $or: [{ startDate: { $lte: end }, endDate: { $gte: start } }],
    });
    if (conflict) return res.status(400).json({ message: 'Vehicle not available for selected dates' });

    const booking = await Booking.create({
      user: req.user._id, vehicle, startDate: start, endDate: end,
      totalDays, totalAmount: totalDays * veh.pricePerDay,
      pickupLocation, notes,
    });

    // Notify user
    await Notification.create({
      user: req.user._id, title: 'Booking Submitted',
      message: `Your booking for ${veh.name} has been submitted and is pending approval.`,
      type: 'booking',
    });

    const populated = await booking.populate('vehicle');
    res.status(201).json(populated);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// Get user's bookings
router.get('/my', protect, async (req, res) => {
  try {
    const bookings = await Booking.find({ user: req.user._id })
      .populate('vehicle').sort({ createdAt: -1 });
    res.json(bookings);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// Cancel booking (user)
router.put('/:id/cancel', protect, async (req, res) => {
  try {
    const booking = await Booking.findById(req.params.id).populate('vehicle');
    if (!booking) return res.status(404).json({ message: 'Booking not found' });
    if (booking.user.toString() !== req.user._id.toString())
      return res.status(403).json({ message: 'Not authorized' });
    if (!['Pending', 'Approved'].includes(booking.status))
      return res.status(400).json({ message: 'Cannot cancel this booking' });
    booking.status = 'Cancelled';
    booking.cancelReason = req.body.reason || '';
    await booking.save();
    await Notification.create({
      user: req.user._id, title: 'Booking Cancelled',
      message: `Your booking for ${booking.vehicle.name} has been cancelled.`,
      type: 'booking',
    });
    res.json(booking);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// Admin: Get all bookings
router.get('/all', protect, adminOnly, async (req, res) => {
  try {
    const bookings = await Booking.find().populate('vehicle').populate('user', '-password').sort({ createdAt: -1 });
    res.json(bookings);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// Admin: Update booking status
router.put('/:id/status', protect, adminOnly, async (req, res) => {
  try {
    const { status } = req.body;
    const booking = await Booking.findByIdAndUpdate(
      req.params.id, { status }, { new: true }
    ).populate('vehicle').populate('user', '-password');
    if (!booking) return res.status(404).json({ message: 'Booking not found' });

    await Notification.create({
      user: booking.user._id,
      title: `Booking ${status}`,
      message: `Your booking for ${booking.vehicle.name} has been ${status.toLowerCase()}.`,
      type: 'booking',
    });
    res.json(booking);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

module.exports = router;
