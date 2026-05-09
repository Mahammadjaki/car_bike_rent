import React from 'react';
import { FiTarget, FiHeart, FiAward, FiUsers } from 'react-icons/fi';

const team = [
  { name: 'Rahul Sharma', role: 'Founder & CEO' },
  { name: 'Priya Patel', role: 'Operations Manager' },
  { name: 'Amit Kumar', role: 'Fleet Manager' },
];

const values = [
  { icon: FiTarget, title: 'Our Mission', desc: 'To make premium vehicle rentals accessible, affordable, and hassle-free for everyone.' },
  { icon: FiHeart, title: 'Our Values', desc: 'Customer-first approach with transparency, reliability, and integrity in every transaction.' },
  { icon: FiAward, title: 'Our Excellence', desc: 'Award-winning service with 5-star reviews from thousands of satisfied customers across India.' },
  { icon: FiUsers, title: 'Our Community', desc: 'Building a community of responsible travelers who share a passion for exploration.' },
];

export default function AboutPage() {
  return (
    <div className="min-h-screen pt-20">
      {/* Hero */}
      <div className="bg-gradient-to-b from-dark-900 to-dark-950 py-16 text-center">
        <div className="max-w-3xl mx-auto px-4">
          <p className="text-primary-500 font-semibold text-sm uppercase tracking-wider mb-3">About Us</p>
          <h1 className="section-title mb-4">India's Trusted Vehicle<br/><span className="gradient-text">Rental Platform</span></h1>
          <p className="text-dark-300 text-lg leading-relaxed">
            CarBike Rentals was founded in 2019 with a simple vision — to make vehicle rentals as simple as ordering food online. We've grown from a small local service to a trusted name across major Indian cities.
          </p>
        </div>
      </div>

      {/* Values */}
      <div className="max-w-7xl mx-auto px-4 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {values.map((v, i) => (
            <div key={i} className="card p-6 flex gap-4">
              <div className="w-12 h-12 shrink-0 bg-gradient-to-br from-primary-500/20 to-orange-500/10 rounded-xl flex items-center justify-center">
                <v.icon className="text-primary-400" size={22} />
              </div>
              <div>
                <h3 className="text-white font-semibold text-lg mb-2">{v.title}</h3>
                <p className="text-dark-400 leading-relaxed">{v.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Stats Banner */}
      <div className="bg-gradient-to-r from-primary-600 to-orange-500 py-12">
        <div className="max-w-4xl mx-auto px-4 grid grid-cols-2 md:grid-cols-4 gap-6 text-center text-white">
          {[['5+', 'Years'], ['50+', 'Vehicles'], ['2000+', 'Customers'], ['10+', 'Cities']].map(([val, lab]) => (
            <div key={lab}>
              <p className="text-4xl font-bold">{val}</p>
              <p className="text-orange-100 mt-1">{lab}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Team */}
      <div className="max-w-7xl mx-auto px-4 py-16 text-center">
        <h2 className="section-title mb-10">Meet Our Team</h2>
        <div className="flex flex-wrap justify-center gap-6">
          {team.map((t, i) => (
            <div key={i} className="card p-6 w-48 text-center">
              <div className="w-16 h-16 bg-gradient-to-br from-primary-500 to-orange-400 rounded-2xl mx-auto mb-3 flex items-center justify-center text-2xl font-bold text-white">
                {t.name.charAt(0)}
              </div>
              <p className="text-white font-semibold">{t.name}</p>
              <p className="text-dark-400 text-sm mt-1">{t.role}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
