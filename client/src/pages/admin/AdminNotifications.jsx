import React, { useEffect, useState } from 'react';
import { FiSend } from 'react-icons/fi';
import toast from 'react-hot-toast';
import { format } from 'date-fns';
import API from '../../utils/api';
import Spinner from '../../components/ui/Spinner';

export default function AdminNotifications() {
  const [notifications, setNotifications] = useState([]);
  const [loading, setLoading] = useState(true);
  const [form, setForm] = useState({ title: '', message: '', type: 'general' });
  const [sending, setSending] = useState(false);

  useEffect(() => {
    API.get('/notifications/all').then((r) => setNotifications(r.data)).finally(() => setLoading(false));
  }, []);

  const handleSend = async (e) => {
    e.preventDefault();
    setSending(true);
    try {
      const res = await API.post('/notifications/send', form);
      setNotifications((p) => [res.data, ...p]);
      setForm({ title: '', message: '', type: 'general' });
      toast.success('Notification sent!');
    } catch { toast.error('Failed'); } finally { setSending(false); }
  };

  if (loading) return <Spinner size="lg" className="py-20" />;

  return (
    <div className="space-y-6 animate-fade-in">
      <h1 className="text-2xl font-bold text-white">Notifications</h1>

      {/* Send form */}
      <div className="card p-6">
        <h2 className="text-lg font-semibold text-white mb-4">Send Announcement</h2>
        <form onSubmit={handleSend} className="space-y-3">
          <input required value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })}
            className="input-field" placeholder="Notification title" />
          <textarea required rows={3} value={form.message} onChange={(e) => setForm({ ...form, message: e.target.value })}
            className="input-field resize-none" placeholder="Message..." />
          <div className="flex gap-3">
            <select value={form.type} onChange={(e) => setForm({ ...form, type: e.target.value })} className="input-field w-40">
              <option value="general">General</option>
              <option value="booking">Booking</option>
              <option value="alert">Alert</option>
            </select>
            <button type="submit" disabled={sending} className="btn-primary flex items-center gap-2 disabled:opacity-50">
              <FiSend size={14} /> {sending ? 'Sending...' : 'Send to All'}
            </button>
          </div>
        </form>
      </div>

      {/* List */}
      <div className="card overflow-x-auto">
        <table className="w-full text-sm">
          <thead>
            <tr className="text-dark-400 border-b border-dark-700">
              {['Title', 'Message', 'Type', 'Sent To', 'Date'].map((h) => (
                <th key={h} className="text-left py-3 px-4 font-medium">{h}</th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-dark-800">
            {notifications.map((n) => (
              <tr key={n._id} className="hover:bg-dark-800/50">
                <td className="py-3 px-4 text-white font-medium">{n.title}</td>
                <td className="py-3 px-4 text-dark-400 max-w-xs truncate">{n.message}</td>
                <td className="py-3 px-4"><span className="badge bg-blue-500/20 text-blue-400 border border-blue-500/30">{n.type}</span></td>
                <td className="py-3 px-4 text-dark-400">{n.isGlobal ? 'All Users' : (n.user?.name || '—')}</td>
                <td className="py-3 px-4 text-dark-500 text-xs">{format(new Date(n.createdAt), 'MMM dd, hh:mm a')}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
