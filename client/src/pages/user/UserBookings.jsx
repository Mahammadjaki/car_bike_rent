import React, { useEffect, useState } from 'react';
import { format } from 'date-fns';
import toast from 'react-hot-toast';
import API from '../../utils/api';
import Spinner from '../../components/ui/Spinner';
import { StatusBadge } from '../../components/ui/Badge';

export default function UserBookings() {
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [cancelId, setCancelId] = useState(null);
  const [reason, setReason] = useState('');
  const [modalOpen, setModalOpen] = useState(false);

  useEffect(() => {
    API.get('/bookings/my')
      .then((res) => setBookings(res.data))
      .finally(() => setLoading(false));
  }, []);

  const openCancel = (id) => { setCancelId(id); setModalOpen(true); };

  const handleCancel = async () => {
    try {
      await API.put(`/bookings/${cancelId}/cancel`, { reason });
      setBookings((prev) => prev.map((b) => b._id === cancelId ? { ...b, status: 'Cancelled' } : b));
      toast.success('Booking cancelled');
      setModalOpen(false);
    } catch (err) {
      toast.error(err.response?.data?.message || 'Cancel failed');
    }
  };

  if (loading) return <Spinner size="lg" className="py-20" />;

  return (
    <div className="space-y-6 animate-fade-in">
      <h1 className="text-2xl font-bold text-white">My Bookings</h1>

      {bookings.length === 0 ? (
        <div className="card p-12 text-center">
          <p className="text-4xl mb-4">📋</p>
          <p className="text-dark-400">You haven't made any bookings yet.</p>
        </div>
      ) : (
        <div className="space-y-4">
          {bookings.map((b) => (
            <div key={b._id} className="card p-5">
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div className="flex items-center gap-4">
                  <div className="w-16 h-16 rounded-xl overflow-hidden bg-dark-700 shrink-0">
                    {b.vehicle?.mainImage || b.vehicle?.images?.[0] ? (
                      <img
                        src={`http://localhost:5000${b.vehicle.mainImage || b.vehicle.images[0]}`}
                        alt={b.vehicle.name}
                        className="w-full h-full object-cover"
                      />
                    ) : (
                      <div className="w-full h-full flex items-center justify-center text-dark-500 text-2xl">🚗</div>
                    )}
                  </div>
                  <div>
                    <h3 className="text-white font-semibold">{b.vehicle?.name}</h3>
                    <p className="text-dark-400 text-sm">{b.vehicle?.brand} · {b.vehicle?.type}</p>
                    <p className="text-dark-500 text-xs mt-1">
                      {format(new Date(b.startDate), 'MMM dd')} → {format(new Date(b.endDate), 'MMM dd, yyyy')} ({b.totalDays} days)
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-4">
                  <div className="text-right">
                    <StatusBadge status={b.status} />
                    <p className="text-primary-400 font-bold mt-1">₹{b.totalAmount?.toLocaleString()}</p>
                  </div>
                  {['Pending', 'Approved'].includes(b.status) && (
                    <button onClick={() => openCancel(b._id)} className="text-red-400 text-sm border border-red-500/30 hover:bg-red-500/10 rounded-lg px-3 py-1.5 transition-colors">
                      Cancel
                    </button>
                  )}
                </div>
              </div>
              {b.pickupLocation && <p className="text-dark-500 text-xs mt-3 border-t border-dark-700 pt-3">📍 {b.pickupLocation}</p>}
            </div>
          ))}
        </div>
      )}

      {/* Cancel Modal */}
      {modalOpen && (
        <div className="fixed inset-0 bg-black/60 z-50 flex items-center justify-center px-4">
          <div className="card p-6 w-full max-w-md animate-slide-up">
            <h3 className="text-lg font-bold text-white mb-3">Cancel Booking</h3>
            <p className="text-dark-400 text-sm mb-4">Are you sure? This action cannot be undone.</p>
            <textarea
              rows={3} placeholder="Reason for cancellation (optional)"
              value={reason} onChange={(e) => setReason(e.target.value)}
              className="input-field resize-none mb-4"
            />
            <div className="flex gap-3">
              <button onClick={() => setModalOpen(false)} className="btn-secondary flex-1">Keep Booking</button>
              <button onClick={handleCancel} className="flex-1 bg-red-600 hover:bg-red-700 text-white py-2.5 rounded-xl font-semibold transition-colors">
                Cancel Booking
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
