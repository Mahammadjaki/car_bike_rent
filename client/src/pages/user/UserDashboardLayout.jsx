import React, { useState } from 'react';
import { NavLink, Outlet, useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import {
  FiHome, FiCalendar, FiBell, FiMessageSquare, FiStar,
  FiUser, FiLogOut, FiMenu, FiX, FiLock,
} from 'react-icons/fi';

const navItems = [
  { to: '/dashboard', icon: FiHome, label: 'Overview', end: true },
  { to: '/dashboard/bookings', icon: FiCalendar, label: 'My Bookings' },
  { to: '/dashboard/notifications', icon: FiBell, label: 'Notifications' },
  { to: '/dashboard/chat', icon: FiMessageSquare, label: 'Chat Support' },
  { to: '/dashboard/feedback', icon: FiStar, label: 'Submit Feedback' },
  { to: '/dashboard/profile', icon: FiUser, label: 'Profile' },
  { to: '/dashboard/change-password', icon: FiLock, label: 'Change Password' },
];

export default function UserDashboardLayout() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const handleLogout = () => { logout(); navigate('/'); };

  return (
    <div className="min-h-screen pt-16 flex">
      {/* Sidebar */}
      <aside className={`fixed top-16 left-0 bottom-0 z-40 w-64 bg-dark-900 border-r border-dark-800 flex flex-col transition-transform duration-300 ${sidebarOpen ? 'translate-x-0' : '-translate-x-full'} lg:translate-x-0`}>
        {/* User info */}
        <div className="p-6 border-b border-dark-800">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-primary-500 to-orange-400 flex items-center justify-center text-white font-bold text-lg">
              {user?.name?.charAt(0).toUpperCase()}
            </div>
            <div className="overflow-hidden">
              <p className="text-white font-semibold truncate">{user?.name}</p>
              <p className="text-dark-400 text-xs truncate">{user?.email}</p>
            </div>
          </div>
        </div>

        {/* Nav */}
        <nav className="flex-1 p-4 space-y-1 overflow-y-auto">
          {navItems.map(({ to, icon: Icon, label, end }) => (
            <NavLink
              key={to} to={to} end={end}
              onClick={() => setSidebarOpen(false)}
              className={({ isActive }) =>
                `flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-all duration-200 ${
                  isActive
                    ? 'bg-primary-500/10 text-primary-400 border border-primary-500/20'
                    : 'text-dark-400 hover:text-white hover:bg-dark-800'
                }`
              }
            >
              <Icon size={18} /> {label}
            </NavLink>
          ))}
        </nav>

        {/* Logout */}
        <div className="p-4 border-t border-dark-800">
          <button onClick={handleLogout} className="w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm text-red-400 hover:bg-red-500/10 transition-colors">
            <FiLogOut size={18} /> Logout
          </button>
        </div>
      </aside>

      {/* Overlay */}
      {sidebarOpen && <div onClick={() => setSidebarOpen(false)} className="fixed inset-0 bg-black/50 z-30 lg:hidden" />}

      {/* Main */}
      <div className="flex-1 lg:ml-64 min-h-screen">
        {/* Mobile header */}
        <div className="lg:hidden fixed top-16 left-0 right-0 z-20 bg-dark-900 border-b border-dark-800 px-4 py-3 flex items-center gap-3">
          <button onClick={() => setSidebarOpen(true)} className="text-dark-300 hover:text-white">
            <FiMenu size={22} />
          </button>
          <span className="text-white font-semibold">My Dashboard</span>
        </div>

        <div className="p-6 pt-6 lg:pt-6 mt-0 lg:mt-0">
          <div className="lg:mt-0 mt-12">
            <Outlet />
          </div>
        </div>
      </div>
    </div>
  );
}
