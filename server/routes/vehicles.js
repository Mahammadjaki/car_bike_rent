const express = require('express');
const router = express.Router();
const Vehicle = require('../models/Vehicle');
const { protect, adminOnly } = require('../middleware/auth');
const upload = require('../middleware/upload');

// Get all vehicles (public)
router.get('/', async (req, res) => {
  try {
    const { type, minPrice, maxPrice, search } = req.query;
    const filter = {};
    if (type && type !== 'All') filter.type = type;
    if (minPrice || maxPrice) {
      filter.pricePerDay = {};
      if (minPrice) filter.pricePerDay.$gte = Number(minPrice);
      if (maxPrice) filter.pricePerDay.$lte = Number(maxPrice);
    }
    if (search) filter.name = { $regex: search, $options: 'i' };
    const vehicles = await Vehicle.find(filter).sort({ createdAt: -1 });
    res.json(vehicles);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// Get single vehicle (public)
router.get('/:id', async (req, res) => {
  try {
    const vehicle = await Vehicle.findById(req.params.id);
    if (!vehicle) return res.status(404).json({ message: 'Vehicle not found' });
    res.json(vehicle);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// Add vehicle (admin)
router.post('/', protect, adminOnly, upload.array('images', 10), async (req, res) => {
  try {
    const { name, type, brand, pricePerDay, description, features } = req.body;
    const images = req.files ? req.files.map((f) => `/uploads/${f.filename}`) : [];
    const parsedFeatures = features ? JSON.parse(features) : {};
    const vehicle = await Vehicle.create({
      name, type, brand, pricePerDay, description,
      images, mainImage: images[0] || '', features: parsedFeatures,
    });
    res.status(201).json(vehicle);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// Update vehicle (admin)
router.put('/:id', protect, adminOnly, upload.array('images', 10), async (req, res) => {
  try {
    const { name, type, brand, pricePerDay, description, features, mainImage, existingImages } = req.body;
    const newImages = req.files ? req.files.map((f) => `/uploads/${f.filename}`) : [];
    const oldImages = existingImages ? JSON.parse(existingImages) : [];
    const allImages = [...oldImages, ...newImages];
    const parsedFeatures = features ? JSON.parse(features) : {};
    const vehicle = await Vehicle.findByIdAndUpdate(
      req.params.id,
      { name, type, brand, pricePerDay, description, images: allImages,
        mainImage: mainImage || allImages[0] || '', features: parsedFeatures },
      { new: true }
    );
    res.json(vehicle);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// Delete vehicle (admin)
router.delete('/:id', protect, adminOnly, async (req, res) => {
  try {
    await Vehicle.findByIdAndDelete(req.params.id);
    res.json({ message: 'Vehicle deleted' });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

module.exports = router;
