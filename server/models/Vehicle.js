const mongoose = require('mongoose');

const vehicleSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true },
    type: { type: String, enum: ['Car', 'Bike'], required: true },
    brand: { type: String, required: true },
    pricePerDay: { type: Number, required: true },
    description: { type: String, default: '' },
    images: [{ type: String }],
    mainImage: { type: String, default: '' },
    features: {
      fuelType: { type: String, default: 'Petrol' },
      transmission: { type: String, default: 'Manual' },
      seatingCapacity: { type: Number, default: 4 },
      mileage: { type: String, default: '' },
      airConditioning: { type: Boolean, default: false },
      gps: { type: Boolean, default: false },
      insurance: { type: Boolean, default: false },
    },
    isAvailable: { type: Boolean, default: true },
    rating: { type: Number, default: 0 },
    totalRatings: { type: Number, default: 0 },
  },
  { timestamps: true }
);

module.exports = mongoose.model('Vehicle', vehicleSchema);
