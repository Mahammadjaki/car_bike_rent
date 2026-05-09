import React, { useEffect, useState } from 'react';
import { format } from 'date-fns';
import toast from 'react-hot-toast';
import API from '../../utils/api';
import Spinner from '../../components/ui/Spinner';
import { StatusBadge } from '../../components/ui/Badge';

const STATUSES = ['Pending', 'Approved', 'Ongoing', 'Completed', 'Cancelled'];

export default function AdminBookings() {
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState('All');

  useEffect(() => {
    API.get('/bookings/all').then((r) => setBookings(r.data)).finally(() => setLoading(false));
  }, []);

  const updateStatus = async (id, status) => {
    try {
      const res = await API.put(`/bookings/${id}/status`, { status });
      setBookings((p) => p.map((b) => b._id === id ? res.data : b));
      toast.success(`Status updated to ${status}`);
    } catch { toast.error('Update failed'); }
  };

  const filtered = filter === 'All' ? bookings : bookings.filter((b) => b.status === filter);

  if (loading) return <Spinner size="lg" className="py-20" />;

  return (
    <div className="space-y-6 animate-fade-in">
      <h1 className="text-2xl font-bold text-white">Bookings Management</h1>

      {/* Filter */}
      <div className="flex gap-2 flex-wrap">
        {['All', ...STATUSES].map((s) => (
          <button key={s} onClick={() => setFilter(s)}
            className={`px-3 py-1.5 rounded-lg text-sm font-medium transition-all ${filter === s ? 'bg-primary-500 text-white' : 'bg-dark-800 border border-dark-700 text-dark-300 hover:border-dark-600'}`}>
            {s}
          </button>
        ))}
      </div>

      <div className="card overflow-x-auto">
        <table className="w-full text-sm">
          <thead>
            <tr className="text-dark-400 border-b border-dark-700">
              {['User', 'Vehicle', 'Dates', 'Days', 'Amount', 'Status', 'Actions'].map((h) => (
                <th key={h} className="text-left py-3 px-4 font-medium">{h}</th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-dark-800">
            {filtered.map((b) => (
              <tr key={b._id} className="hover:bg-dark-800/50">
                <td className="py-3 px-4">
                  <p className="text-white">{b.user?.name}</p>
                  <p className="text-dark-500 text-xs">{b.user?.email}</p>
                </td>
                <td className="py-3 px-4 text-dark-300">{b.vehicle?.name}</td>
                <td className="py-3 px-4 text-dark-400 text-xs">
                  {format(new Date(b.startDate), 'MMM dd')} →<br/>{format(new Date(b.endDate), 'MMM dd, yy')}
                </td>
                <td className="py-3 px-4 text-dark-300">{b.totalDays}d</td>
                <td className="py-3 px-4 text-primary-400 font-semibold">₹{b.totalAmount?.toLocaleString()}</td>
                <td className="py-3 px-4"><StatusBadge status={b.status} /></td>
                <td className="py-3 px-4">
                  <select
                    value={b.status}
                    onChange={(e) => updateStatus(b._id, e.target.value)}
                    className="bg-dark-800 border border-dark-700 text-dark-300 text-xs rounded-lg px-2 py-1.5 focus:outline-none focus:border-primary-500"
                  >
                    {STATUSES.map((s) => <option key={s}>{s}</option>)}
                  </select>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        {filtered.length === 0 && (
          <div className="text-center py-12 text-dark-500">No bookings found</div>
        )}
      </div>
    </div>
  );
}
