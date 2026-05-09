import React, { useEffect, useState } from 'react';
import { format } from 'date-fns';
import toast from 'react-hot-toast';
import { FiBell, FiCheck } from 'react-icons/fi';
import API from '../../utils/api';
import Spinner from '../../components/ui/Spinner';

export default function UserNotifications() {
  const [notifications, setNotifications] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    API.get('/notifications')
      .then((res) => setNotifications(res.data))
      .finally(() => setLoading(false));
  }, []);

  const markRead = async (id) => {
    await API.put(`/notifications/${id}/read`);
    setNotifications((prev) => prev.map((n) => n._id === id ? { ...n, isRead: true } : n));
  };

  const markAllRead = async () => {
    const unread = notifications.filter((n) => !n.isRead);
    await Promise.all(unread.map((n) => API.put(`/notifications/${n._id}/read`)));
    setNotifications((prev) => prev.map((n) => ({ ...n, isRead: true })));
    toast.success('All marked as read');
  };

  if (loading) return <Spinner size="lg" className="py-20" />;

  const unread = notifications.filter((n) => !n.isRead);

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold text-white">Notifications</h1>
        {unread.length > 0 && (
          <button onClick={markAllRead} className="text-primary-400 text-sm hover:text-primary-300 flex items-center gap-1">
            <FiCheck size={14} /> Mark all read
          </button>
        )}
      </div>

      {notifications.length === 0 ? (
        <div className="card p-12 text-center">
          <FiBell className="text-dark-600 text-4xl mx-auto mb-3" />
          <p className="text-dark-400">No notifications yet</p>
        </div>
      ) : (
        <div className="space-y-3">
          {notifications.map((n) => (
            <div
              key={n._id}
              className={`card p-4 border-l-4 cursor-pointer transition-all ${
                n.isRead ? 'border-dark-700 opacity-60' : 'border-primary-500'
              }`}
              onClick={() => !n.isRead && markRead(n._id)}
            >
              <div className="flex items-start justify-between gap-3">
                <div>
                  <p className={`font-semibold ${n.isRead ? 'text-dark-300' : 'text-white'}`}>{n.title}</p>
                  <p className="text-dark-400 text-sm mt-1">{n.message}</p>
                </div>
                <div className="text-right shrink-0">
                  <p className="text-dark-500 text-xs">{format(new Date(n.createdAt), 'MMM dd, hh:mm a')}</p>
                  {!n.isRead && <span className="inline-block w-2 h-2 bg-primary-500 rounded-full mt-1" />}
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
