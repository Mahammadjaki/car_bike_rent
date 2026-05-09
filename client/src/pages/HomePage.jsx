import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { FiArrowRight, FiShield, FiStar, FiTruck, FiMapPin } from 'react-icons/fi';
import { motion } from 'framer-motion';
import API from '../utils/api';
import VehicleCard from '../components/vehicles/VehicleCard';
import Spinner from '../components/ui/Spinner';

const stats = [
  { label: 'Vehicles Available', value: '50+' },
  { label: 'Happy Customers', value: '2K+' },
  { label: 'Cities Covered', value: '10+' },
  { label: 'Years Experience', value: '5+' },
];

const features = [
  { icon: FiShield, title: 'Fully Insured', desc: 'All vehicles come with comprehensive insurance coverage for your peace of mind.' },
  { icon: FiStar, title: 'Premium Quality', desc: 'Well-maintained fleet of premium cars and bikes in perfect condition.' },
  { icon: FiTruck, title: 'Doorstep Delivery', desc: 'We deliver the vehicle right to your doorstep at no extra cost.' },
  { icon: FiMapPin, title: 'GPS Tracking', desc: 'Select vehicles come equipped with real-time GPS tracking systems.' },
];

export default function HomePage() {
  const [vehicles, setVehicles] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    API.get('/vehicles?limit=6')
      .then((res) => setVehicles(res.data.slice(0, 6)))
      .catch(console.error)
      .finally(() => setLoading(false));
  }, []);

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
        {/* Background */}
        <div className="absolute inset-0 bg-gradient-to-br from-dark-950 via-dark-900 to-dark-950">
          <div className="absolute inset-0 opacity-30"
            style={{
              backgroundImage: `radial-gradient(circle at 20% 50%, rgba(249, 115, 22, 0.15) 0%, transparent 50%), 
                                radial-gradient(circle at 80% 20%, rgba(234, 88, 12, 0.1) 0%, transparent 40%)`,
            }}
          />
          {/* Grid pattern */}
          <div className="absolute inset-0 opacity-5"
            style={{
              backgroundImage: `linear-gradient(rgba(249,115,22,0.3) 1px, transparent 1px), linear-gradient(90deg, rgba(249,115,22,0.3) 1px, transparent 1px)`,
              backgroundSize: '60px 60px',
            }}
          />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center pt-20">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <div className="inline-flex items-center gap-2 bg-primary-500/10 border border-primary-500/20 rounded-full px-4 py-2 text-sm text-primary-400 mb-6">
              <span className="w-2 h-2 bg-primary-500 rounded-full animate-pulse" />
              Premium Vehicle Rental Service
            </div>
            <h1 className="text-5xl md:text-7xl font-bold text-white mb-6 leading-tight">
              Rent Any Vehicle,<br />
              <span className="gradient-text">Anytime, Anywhere</span>
            </h1>
            <p className="text-dark-300 text-xl max-w-2xl mx-auto mb-10 leading-relaxed">
              Choose from our wide range of premium cars and bikes. Easy booking, instant confirmation, and seamless experience.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link to="/vehicles" className="btn-primary text-lg px-8 py-4 flex items-center gap-2 justify-center">
                Explore Vehicles <FiArrowRight />
              </Link>
              <Link to="/about" className="btn-secondary text-lg px-8 py-4">
                Learn More
              </Link>
            </div>
          </motion.div>

          {/* Stats */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="grid grid-cols-2 md:grid-cols-4 gap-6 mt-20 max-w-3xl mx-auto"
          >
            {stats.map((s) => (
              <div key={s.label} className="glass rounded-2xl p-5 text-center">
                <p className="text-3xl font-bold gradient-text">{s.value}</p>
                <p className="text-dark-400 text-sm mt-1">{s.label}</p>
              </div>
            ))}
          </motion.div>
        </div>

        {/* Scroll indicator */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
          <div className="w-6 h-10 border-2 border-dark-600 rounded-full flex items-start justify-center pt-2">
            <div className="w-1.5 h-3 bg-primary-500 rounded-full animate-pulse" />
          </div>
        </div>
      </section>

      {/* Featured Vehicles */}
      <section className="py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <p className="text-primary-500 font-semibold text-sm uppercase tracking-wider mb-2">Our Fleet</p>
          <h2 className="section-title mb-4">Featured Vehicles</h2>
          <p className="text-dark-400 max-w-xl mx-auto">Handpicked premium vehicles for your every need</p>
        </div>

        {loading ? (
          <Spinner size="lg" className="py-20" />
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {vehicles.map((v) => <VehicleCard key={v._id} vehicle={v} />)}
          </div>
        )}

        <div className="text-center mt-10">
          <Link to="/vehicles" className="btn-outline">View All Vehicles <FiArrowRight className="inline ml-1" /></Link>
        </div>
      </section>

      {/* Features */}
      <section className="py-20 bg-dark-900/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <p className="text-primary-500 font-semibold text-sm uppercase tracking-wider mb-2">Why Us</p>
            <h2 className="section-title mb-4">Why Choose CarBike Rentals</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {features.map((f, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1 }}
                viewport={{ once: true }}
                className="card p-6 hover:border-primary-500/30 transition-colors duration-300"
              >
                <div className="w-12 h-12 bg-gradient-to-br from-primary-500/20 to-orange-500/10 rounded-xl flex items-center justify-center mb-4">
                  <f.icon className="text-primary-400" size={22} />
                </div>
                <h3 className="text-white font-semibold mb-2">{f.title}</h3>
                <p className="text-dark-400 text-sm leading-relaxed">{f.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Banner */}
      <section className="py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-primary-600 to-orange-500 p-12 text-center">
          <div className="absolute inset-0 opacity-10"
            style={{ backgroundImage: 'radial-gradient(circle at 50% 50%, white 1px, transparent 1px)', backgroundSize: '30px 30px' }}
          />
          <div className="relative z-10">
            <h2 className="text-4xl font-bold text-white mb-4">Ready to Hit the Road?</h2>
            <p className="text-orange-100 text-lg mb-8 max-w-xl mx-auto">Book your dream vehicle today and experience the freedom of open roads.</p>
            <Link to="/register" className="bg-white text-primary-600 font-bold px-8 py-4 rounded-xl hover:bg-orange-50 transition-colors duration-200 inline-block">
              Get Started Free
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
