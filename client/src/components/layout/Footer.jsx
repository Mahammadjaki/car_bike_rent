import React from 'react';
import { Link } from 'react-router-dom';
import { FiTruck, FiMail, FiPhone, FiMapPin, FiFacebook, FiInstagram, FiTwitter } from 'react-icons/fi';

export default function Footer() {
  return (
    <footer className="bg-dark-900 border-t border-dark-800 mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Brand */}
          <div className="col-span-1 md:col-span-2">
            <div className="flex items-center gap-2 mb-4">
              <div className="w-9 h-9 bg-gradient-to-br from-primary-500 to-orange-400 rounded-xl flex items-center justify-center">
                <FiTruck className="text-white text-lg" />
              </div>
              <span className="text-xl font-bold gradient-text">CarBike Rentals</span>
            </div>
            <p className="text-dark-400 text-sm leading-relaxed max-w-xs">
              Your trusted vehicle rental partner. Premium cars and bikes available for any occasion, anytime, anywhere.
            </p>
            <div className="flex gap-3 mt-5">
              {[FiFacebook, FiInstagram, FiTwitter].map((Icon, i) => (
                <a key={i} href="#" className="w-9 h-9 bg-dark-800 border border-dark-700 rounded-xl flex items-center justify-center text-dark-400 hover:text-primary-400 hover:border-primary-500/50 transition-all duration-200">
                  <Icon size={16} />
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-white font-semibold mb-4">Quick Links</h4>
            <ul className="space-y-2">
              {[['/', 'Home'], ['/vehicles', 'Vehicles'], ['/about', 'About Us'], ['/contact', 'Contact']].map(([to, label]) => (
                <li key={to}>
                  <Link to={to} className="text-dark-400 text-sm hover:text-primary-400 transition-colors">{label}</Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-white font-semibold mb-4">Contact</h4>
            <ul className="space-y-3">
              <li className="flex items-center gap-2 text-dark-400 text-sm">
                <FiMapPin className="text-primary-500 shrink-0" /> 123 Rental Street, Mumbai
              </li>
              <li className="flex items-center gap-2 text-dark-400 text-sm">
                <FiPhone className="text-primary-500 shrink-0" /> +91 98765 43210
              </li>
              <li className="flex items-center gap-2 text-dark-400 text-sm">
                <FiMail className="text-primary-500 shrink-0" /> info@carbike.com
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-dark-800 mt-10 pt-6 flex flex-col sm:flex-row justify-between items-center gap-3">
          <p className="text-dark-500 text-sm">© 2024 CarBike Rentals. All rights reserved.</p>
          <p className="text-dark-500 text-sm">Built with ❤️ for Academic Project</p>
        </div>
      </div>
    </footer>
  );
}
