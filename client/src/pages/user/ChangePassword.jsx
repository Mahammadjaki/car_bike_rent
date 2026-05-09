import React, { useState } from 'react';
import { FiLock } from 'react-icons/fi';
import toast from 'react-hot-toast';
import API from '../../utils/api';

export default function ChangePassword() {
  const [form, setForm] = useState({ currentPassword: '', newPassword: '', confirmPassword: '' });
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (form.newPassword !== form.confirmPassword) { toast.error('Passwords do not match'); return; }
    if (form.newPassword.length < 6) { toast.error('Password must be at least 6 characters'); return; }
    setLoading(true);
    try {
      await API.put('/users/change-password', { currentPassword: form.currentPassword, newPassword: form.newPassword });
      toast.success('Password changed successfully!');
      setForm({ currentPassword: '', newPassword: '', confirmPassword: '' });
    } catch (err) {
      toast.error(err.response?.data?.message || 'Failed to change password');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-6 animate-fade-in max-w-md">
      <h1 className="text-2xl font-bold text-white">Change Password</h1>
      <div className="card p-6">
        <form onSubmit={handleSubmit} className="space-y-4">
          {[
            { field: 'currentPassword', label: 'Current Password' },
            { field: 'newPassword', label: 'New Password' },
            { field: 'confirmPassword', label: 'Confirm New Password' },
          ].map(({ field, label }) => (
            <div key={field}>
              <label className="text-dark-300 text-sm block mb-1">{label}</label>
              <div className="relative">
                <FiLock className="absolute left-3 top-1/2 -translate-y-1/2 text-dark-400" size={16} />
                <input type="password" value={form[field]}
                  onChange={(e) => setForm({ ...form, [field]: e.target.value })}
                  className="input-field pl-10" required />
              </div>
            </div>
          ))}
          <button type="submit" disabled={loading} className="btn-primary w-full py-3 disabled:opacity-50">
            {loading ? 'Updating...' : 'Change Password'}
          </button>
        </form>
      </div>
    </div>
  );
}
