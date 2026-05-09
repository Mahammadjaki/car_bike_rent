const mongoose = require('mongoose');
const dotenv = require('dotenv');
const User = require('./models/User');
const Vehicle = require('./models/Vehicle');

dotenv.config();

const seedData = async () => {
  await mongoose.connect(process.env.MONGO_URI);
  console.log('Connected to MongoDB');

  // Create Admin
  const adminExists = await User.findOne({ email: 'admin@carbike.com' });
  if (!adminExists) {
    await User.create({
      name: 'Admin',
      email: 'admin@carbike.com',
      password: 'admin123',
      role: 'admin',
      phone: '9999999999',
    });
    console.log('✅ Admin created: admin@carbike.com / admin123');
  }

  // Create Demo Vehicles
  const count = await Vehicle.countDocuments();
  if (count === 0) {
    await Vehicle.insertMany([
      {
        name: 'Toyota Camry',
        type: 'Car',
        brand: 'Toyota',
        pricePerDay: 2500,
        description: 'Comfortable sedan perfect for city and highway drives. Spacious interior with premium features.',
        images: [],
        mainImage: '',
        features: {
          fuelType: 'Petrol',
          transmission: 'Automatic',
          seatingCapacity: 5,
          mileage: '15 km/l',
          airConditioning: true,
          gps: true,
          insurance: true,
        },
      },
      {
        name: 'Honda City',
        type: 'Car',
        brand: 'Honda',
        pricePerDay: 2000,
        description: 'Stylish and fuel-efficient sedan with advanced safety features.',
        images: [],
        mainImage: '',
        features: {
          fuelType: 'Petrol',
          transmission: 'Automatic',
          seatingCapacity: 5,
          mileage: '18 km/l',
          airConditioning: true,
          gps: false,
          insurance: true,
        },
      },
      {
        name: 'Royal Enfield Classic 350',
        type: 'Bike',
        brand: 'Royal Enfield',
        pricePerDay: 800,
        description: 'Iconic cruiser bike with a thumping engine. Perfect for long rides.',
        images: [],
        mainImage: '',
        features: {
          fuelType: 'Petrol',
          transmission: 'Manual',
          seatingCapacity: 2,
          mileage: '35 km/l',
          airConditioning: false,
          gps: false,
          insurance: true,
        },
      },
      {
        name: 'KTM Duke 390',
        type: 'Bike',
        brand: 'KTM',
        pricePerDay: 1200,
        description: 'Powerful street naked bike for the thrill seekers. Advanced electronics package.',
        images: [],
        mainImage: '',
        features: {
          fuelType: 'Petrol',
          transmission: 'Manual',
          seatingCapacity: 2,
          mileage: '28 km/l',
          airConditioning: false,
          gps: true,
          insurance: true,
        },
      },
      {
        name: 'Mahindra Thar',
        type: 'Car',
        brand: 'Mahindra',
        pricePerDay: 3500,
        description: 'Rugged 4x4 SUV built for adventure. Take it anywhere!',
        images: [],
        mainImage: '',
        features: {
          fuelType: 'Diesel',
          transmission: 'Manual',
          seatingCapacity: 4,
          mileage: '12 km/l',
          airConditioning: true,
          gps: true,
          insurance: true,
        },
      },
      {
        name: 'Yamaha R15 V4',
        type: 'Bike',
        brand: 'Yamaha',
        pricePerDay: 900,
        description: 'Sportbike with race-bred technology. Sleek design and agile handling.',
        images: [],
        mainImage: '',
        features: {
          fuelType: 'Petrol',
          transmission: 'Manual',
          seatingCapacity: 2,
          mileage: '40 km/l',
          airConditioning: false,
          gps: false,
          insurance: false,
        },
      },
    ]);
    console.log('✅ Demo vehicles created');
  }

  console.log('🌱 Seeding complete!');
  process.exit();
};

seedData().catch((err) => {
  console.error(err);
  process.exit(1);
});
