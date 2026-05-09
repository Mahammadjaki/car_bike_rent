import React, { useEffect, useState } from 'react';
import { FiUsers, FiTruck, FiCalendar, FiDollarSign, FiClock } from 'react-icons/fi';
import API from '../../utils/api';
import Spinner from '../../components/ui/Spinner';

export default function AdminDashboard() {
  const [stats, setStats] = useState(null);
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    Promise.all([API.get('/admin/stats'), API.get('/bookings/all')]).then(([s, b]) => {
      setStats(s.data);
      setBookings(b.data.slice(0, 5));
    }).finally(() => setLoading(false));
  }, []);

  if (loading) return <Spinner size="lg" className="py-20" />;

  const cards = [
    { label: 'Total Users', value: stats?.totalUsers, icon: FiUsers, color: 'from-blue-500 to-blue-600' },
    { label: 'Total Vehicles', value: stats?.totalVehicles, icon: FiTruck, color: 'from-primary-500 to-orange-500' },
    { label: 'Total Bookings', value: stats?.totalBookings, icon: FiCalendar, color: 'from-purple-500 to-purple-600' },
    { label: 'Pending', value: stats?.pendingBookings, icon: FiClock, color: 'from-yellow-500 to-yellow-600' },
    { label: 'Total Revenue', value: `₹${stats?.totalRevenue?.toLocaleString()}`, icon: FiDollarSign, color: 'from-green-500 to-green-600' },
  ];

  return (
    <div className="space-y-6 animate-fade-in">
      <h1 className="text-2xl font-bold text-white">Dashboard Overview</h1>

      {/* Stat Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
        {cards.map((c) => (
          <div key={c.label} className="card p-5">
            <div className={`w-10 h-10 rounded-xl bg-gradient-to-br ${c.color} flex items-center justify-center mb-3`}>
              <c.icon className="text-white" size={18} />
            </div>
            <p className="text-2xl font-bold text-white">{c.value}</p>
            <p className="text-dark-400 text-sm mt-1">{c.label}</p>
          </div>
        ))}
      </div>

      {/* Recent Bookings Table */}
      <div className="card p-6">
        <h2 className="text-lg font-semibold text-white mb-4">Recent Bookings</h2>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="text-dark-400 border-b border-dark-700">
                {['User', 'Vehicle', 'Dates', 'Amount', 'Status'].map((h) => (
                  <th key={h} className="text-left py-3 px-2 font-medium">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-dark-800">
              {bookings.map((b) => (
                <tr key={b._id} className="hover:bg-dark-800/50 transition-colors">
                  <td className="py-3 px-2 text-white">{b.user?.name}</td>
                  <td className="py-3 px-2 text-dark-300">{b.vehicle?.name}</td>
                  <td className="py-3 px-2 text-dark-400">{new Date(b.startDate).toLocaleDateString()} → {new Date(b.endDate).toLocaleDateString()}</td>
                  <td className="py-3 px-2 text-primary-400">₹{b.totalAmount?.toLocaleString()}</td>
                  <td className="py-3 px-2">
                    <span className={`badge badge-${b.status?.toLowerCase()}`}>{b.status}</span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
