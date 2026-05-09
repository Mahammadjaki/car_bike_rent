import React, { useState } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { FiMenu, FiX, FiBell, FiUser, FiLogOut, FiChevronDown, FiTruck } from 'react-icons/fi';

export default function Navbar() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const [menuOpen, setMenuOpen] = useState(false);
  const [dropOpen, setDropOpen] = useState(false);

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  const isActive = (path) => location.pathname === path;

  const navLinks = [
    { to: '/', label: 'Home' },
    { to: '/vehicles', label: 'Vehicles' },
    { to: '/about', label: 'About' },
    { to: '/contact', label: 'Contact' },
  ];

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-dark-950/90 backdrop-blur-xl border-b border-dark-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-2 group">
            <div className="w-9 h-9 bg-gradient-to-br from-primary-500 to-orange-400 rounded-xl flex items-center justify-center shadow-lg group-hover:shadow-primary-500/40 transition-all duration-300">
              <FiTruck className="text-white text-lg" />
            </div>
            <span className="text-xl font-bold">
              <span className="gradient-text">CarBike</span>
              <span className="text-dark-300"> Rentals</span>
            </span>
          </Link>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center gap-1">
            {navLinks.map((link) => (
              <Link
                key={link.to}
                to={link.to}
                className={`px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200 ${
                  isActive(link.to)
                    ? 'text-primary-400 bg-primary-500/10'
                    : 'text-dark-300 hover:text-white hover:bg-dark-800'
                }`}
              >
                {link.label}
              </Link>
            ))}
          </div>

          {/* Auth */}
          <div className="hidden md:flex items-center gap-3">
            {user ? (
              <div className="relative">
                <button
                  onClick={() => setDropOpen(!dropOpen)}
                  className="flex items-center gap-2 bg-dark-800 border border-dark-700 rounded-xl px-3 py-2 hover:border-dark-600 transition-all duration-200"
                >
                  <div className="w-7 h-7 rounded-full bg-gradient-to-br from-primary-500 to-orange-400 flex items-center justify-center text-sm font-bold">
                    {user.name?.charAt(0).toUpperCase()}
                  </div>
                  <span className="text-sm font-medium text-dark-200">{user.name}</span>
                  <FiChevronDown className={`text-dark-400 transition-transform duration-200 ${dropOpen ? 'rotate-180' : ''}`} />
                </button>

                {dropOpen && (
                  <div className="absolute right-0 mt-2 w-52 bg-dark-800 border border-dark-700 rounded-2xl shadow-xl overflow-hidden animate-fade-in">
                    {user.role === 'admin' ? (
                      <Link to="/admin" onClick={() => setDropOpen(false)} className="flex items-center gap-2 px-4 py-3 text-sm text-dark-200 hover:bg-dark-700 hover:text-white transition-colors">
                        <FiUser /> Admin Dashboard
                      </Link>
                    ) : (
                      <>
                        <Link to="/dashboard" onClick={() => setDropOpen(false)} className="flex items-center gap-2 px-4 py-3 text-sm text-dark-200 hover:bg-dark-700 hover:text-white transition-colors">
                          <FiUser /> My Dashboard
                        </Link>
                        <Link to="/notifications" onClick={() => setDropOpen(false)} className="flex items-center gap-2 px-4 py-3 text-sm text-dark-200 hover:bg-dark-700 hover:text-white transition-colors">
                          <FiBell /> Notifications
                        </Link>
                      </>
                    )}
                    <hr className="border-dark-700" />
                    <button onClick={handleLogout} className="w-full flex items-center gap-2 px-4 py-3 text-sm text-red-400 hover:bg-red-500/10 transition-colors">
                      <FiLogOut /> Logout
                    </button>
                  </div>
                )}
              </div>
            ) : (
              <div className="flex items-center gap-2">
                <Link to="/login" className="btn-secondary text-sm py-2">Login</Link>
                <Link to="/register" className="btn-primary text-sm py-2">Register</Link>
              </div>
            )}
          </div>

          {/* Mobile Toggle */}
          <button onClick={() => setMenuOpen(!menuOpen)} className="md:hidden text-dark-300 hover:text-white">
            {menuOpen ? <FiX size={24} /> : <FiMenu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {menuOpen && (
        <div className="md:hidden bg-dark-900 border-t border-dark-800 px-4 py-4 space-y-2 animate-fade-in">
          {navLinks.map((link) => (
            <Link key={link.to} to={link.to} onClick={() => setMenuOpen(false)}
              className="block px-4 py-2 rounded-lg text-sm text-dark-300 hover:text-white hover:bg-dark-800">
              {link.label}
            </Link>
          ))}
          <hr className="border-dark-700 my-2" />
          {user ? (
            <>
              <Link to={user.role === 'admin' ? '/admin' : '/dashboard'} onClick={() => setMenuOpen(false)}
                className="block px-4 py-2 rounded-lg text-sm text-dark-300 hover:text-white hover:bg-dark-800">
                Dashboard
              </Link>
              <button onClick={handleLogout} className="w-full text-left px-4 py-2 rounded-lg text-sm text-red-400 hover:bg-red-500/10">
                Logout
              </button>
            </>
          ) : (
            <div className="flex gap-2">
              <Link to="/login" className="btn-secondary text-sm flex-1 text-center py-2">Login</Link>
              <Link to="/register" className="btn-primary text-sm flex-1 text-center py-2">Register</Link>
            </div>
          )}
        </div>
      )}
    </nav>
  );
}
