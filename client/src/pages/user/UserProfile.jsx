import React, { useState } from 'react';
import { useAuth } from '../../context/AuthContext';
import toast from 'react-hot-toast';
import API from '../../utils/api';
import { FiUser, FiMail, FiPhone, FiMapPin, FiCamera } from 'react-icons/fi';

export default function UserProfile() {
  const { user, updateUser } = useAuth();
  const [form, setForm] = useState({ name: user?.name || '', phone: user?.phone || '', address: user?.address || '' });
  const [avatar, setAvatar] = useState(null);
  const [preview, setPreview] = useState(user?.avatar ? `http://localhost:5000${user.avatar}` : '');
  const [loading, setLoading] = useState(false);

  const handleFile = (e) => {
    const file = e.target.files[0];
    if (file) { setAvatar(file); setPreview(URL.createObjectURL(file)); }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    const fd = new FormData();
    Object.entries(form).forEach(([k, v]) => fd.append(k, v));
    if (avatar) fd.append('avatar', avatar);
    try {
      const res = await API.put('/users/profile', fd);
      updateUser(res.data);
      toast.success('Profile updated!');
    } catch (err) {
      toast.error(err.response?.data?.message || 'Update failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-6 animate-fade-in max-w-xl">
      <h1 className="text-2xl font-bold text-white">My Profile</h1>
      <div className="card p-6">
        {/* Avatar */}
        <div className="flex items-center gap-4 mb-6">
          <div className="relative">
            <div className="w-20 h-20 rounded-2xl overflow-hidden bg-gradient-to-br from-primary-500 to-orange-400 flex items-center justify-center text-3xl font-bold text-white">
              {preview ? <img src={preview} alt="avatar" className="w-full h-full object-cover" /> : user?.name?.charAt(0).toUpperCase()}
            </div>
            <label className="absolute -bottom-1 -right-1 w-7 h-7 bg-primary-500 rounded-full flex items-center justify-center cursor-pointer hover:bg-primary-600">
              <FiCamera size={12} className="text-white" />
              <input type="file" accept="image/*" className="hidden" onChange={handleFile} />
            </label>
          </div>
          <div>
            <p className="text-white font-semibold">{user?.name}</p>
            <p className="text-dark-400 text-sm">{user?.email}</p>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          {[
            { field: 'name', icon: FiUser, label: 'Full Name', type: 'text' },
            { field: 'phone', icon: FiPhone, label: 'Phone', type: 'tel' },
            { field: 'address', icon: FiMapPin, label: 'Address', type: 'text' },
          ].map(({ field, icon: Icon, label, type }) => (
            <div key={field}>
              <label className="text-dark-300 text-sm mb-1 block">{label}</label>
              <div className="relative">
                <Icon className="absolute left-3 top-1/2 -translate-y-1/2 text-dark-400" size={16} />
                <input type={type} value={form[field]} onChange={(e) => setForm({ ...form, [field]: e.target.value })}
                  className="input-field pl-10" />
              </div>
            </div>
          ))}
          <div>
            <label className="text-dark-300 text-sm mb-1 block">Email (cannot change)</label>
            <div className="relative">
              <FiMail className="absolute left-3 top-1/2 -translate-y-1/2 text-dark-400" size={16} />
              <input type="email" value={user?.email} disabled className="input-field pl-10 opacity-50 cursor-not-allowed" />
            </div>
          </div>
          <button type="submit" disabled={loading} className="btn-primary w-full py-3 disabled:opacity-50">
            {loading ? 'Saving...' : 'Save Changes'}
          </button>
        </form>
      </div>
    </div>
  );
}
