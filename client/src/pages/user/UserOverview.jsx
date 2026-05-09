import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { FiCalendar, FiBell, FiMessageSquare, FiArrowRight } from 'react-icons/fi';
import { useAuth } from '../../context/AuthContext';
import API from '../../utils/api';
import Spinner from '../../components/ui/Spinner';
import { StatusBadge } from '../../components/ui/Badge';
import { format } from 'date-fns';

export default function UserOverview() {
  const { user } = useAuth();
  const [bookings, setBookings] = useState([]);
  const [notifications, setNotifications] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    Promise.all([
      API.get('/bookings/my'),
      API.get('/notifications'),
    ]).then(([b, n]) => {
      setBookings(b.data);
      setNotifications(n.data.filter((n) => !n.isRead).slice(0, 3));
    }).finally(() => setLoading(false));
  }, []);

  const stats = [
    { label: 'Total Bookings', value: bookings.length, color: 'text-blue-400' },
    { label: 'Active', value: bookings.filter((b) => b.status === 'Ongoing').length, color: 'text-green-400' },
    { label: 'Pending', value: bookings.filter((b) => b.status === 'Pending').length, color: 'text-yellow-400' },
    { label: 'Completed', value: bookings.filter((b) => b.status === 'Completed').length, color: 'text-purple-400' },
  ];

  if (loading) return <Spinner size="lg" className="py-20" />;

  return (
    <div className="space-y-6 animate-fade-in">
      <div>
        <h1 className="text-2xl font-bold text-white">Welcome back, {user?.name}! 👋</h1>
        <p className="text-dark-400 mt-1">Here's what's happening with your account</p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {stats.map((s) => (
          <div key={s.label} className="card p-5">
            <p className={`text-3xl font-bold ${s.color}`}>{s.value}</p>
            <p className="text-dark-400 text-sm mt-1">{s.label}</p>
          </div>
        ))}
      </div>

      {/* Recent Bookings */}
      <div className="card p-6">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-lg font-semibold text-white flex items-center gap-2">
            <FiCalendar className="text-primary-500" /> Recent Bookings
          </h2>
          <Link to="/dashboard/bookings" className="text-primary-400 text-sm hover:text-primary-300 flex items-center gap-1">
            View all <FiArrowRight size={14} />
          </Link>
        </div>
        {bookings.length === 0 ? (
          <div className="text-center py-8">
            <p className="text-dark-400">No bookings yet.</p>
            <Link to="/vehicles" className="btn-primary inline-block mt-3 text-sm py-2">Browse Vehicles</Link>
          </div>
        ) : (
          <div className="space-y-3">
            {bookings.slice(0, 3).map((b) => (
              <div key={b._id} className="flex items-center justify-between bg-dark-900 rounded-xl p-4">
                <div>
                  <p className="text-white font-medium">{b.vehicle?.name}</p>
                  <p className="text-dark-400 text-sm">
                    {format(new Date(b.startDate), 'MMM dd')} – {format(new Date(b.endDate), 'MMM dd, yyyy')}
                  </p>
                </div>
                <div className="text-right">
                  <StatusBadge status={b.status} />
                  <p className="text-primary-400 text-sm mt-1">₹{b.totalAmount?.toLocaleString()}</p>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Unread Notifications */}
      {notifications.length > 0 && (
        <div className="card p-6">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-lg font-semibold text-white flex items-center gap-2">
              <FiBell className="text-primary-500" /> Unread Notifications
            </h2>
            <Link to="/dashboard/notifications" className="text-primary-400 text-sm hover:text-primary-300">View all</Link>
          </div>
          <div className="space-y-3">
            {notifications.map((n) => (
              <div key={n._id} className="bg-dark-900 rounded-xl p-4 border-l-2 border-primary-500">
                <p className="text-white font-medium text-sm">{n.title}</p>
                <p className="text-dark-400 text-sm mt-1">{n.message}</p>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
