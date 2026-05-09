import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { FiUser, FiMail, FiPhone, FiLock, FiEye, FiEyeOff, FiTruck } from 'react-icons/fi';
import toast from 'react-hot-toast';
import API from '../utils/api';
import { useAuth } from '../context/AuthContext';

export default function RegisterPage() {
  const { login } = useAuth();
  const navigate = useNavigate();
  const [form, setForm] = useState({ name: '', email: '', phone: '', password: '', confirmPassword: '' });
  const [showPw, setShowPw] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (form.password !== form.confirmPassword) { toast.error('Passwords do not match'); return; }
    setLoading(true);
    try {
      const res = await API.post('/auth/register', form);
      login(res.data);
      toast.success(`Welcome to CarBike Rentals, ${res.data.name}!`);
      navigate('/');
    } catch (err) {
      toast.error(err.response?.data?.message || 'Registration failed');
    } finally {
      setLoading(false);
    }
  };

  const set = (field) => (e) => setForm({ ...form, [field]: e.target.value });

  return (
    <div className="min-h-screen flex items-center justify-center px-4 py-20">
      <div className="w-full max-w-md">
        <div className="text-center mb-8">
          <div className="w-16 h-16 bg-gradient-to-br from-primary-500 to-orange-400 rounded-2xl flex items-center justify-center mx-auto mb-4 shadow-lg shadow-primary-500/30">
            <FiTruck className="text-white text-2xl" />
          </div>
          <h1 className="text-3xl font-bold text-white">Create Account</h1>
          <p className="text-dark-400 mt-2">Join CarBike Rentals today</p>
        </div>

        <div className="card p-8">
          <form onSubmit={handleSubmit} className="space-y-4">
            {[
              { field: 'name', icon: FiUser, placeholder: 'Full Name', type: 'text' },
              { field: 'email', icon: FiMail, placeholder: 'Email Address', type: 'email' },
              { field: 'phone', icon: FiPhone, placeholder: 'Phone Number', type: 'tel' },
            ].map(({ field, icon: Icon, placeholder, type }) => (
              <div key={field}>
                <div className="relative">
                  <Icon className="absolute left-3 top-1/2 -translate-y-1/2 text-dark-400" />
                  <input type={type} placeholder={placeholder} required={field !== 'phone'}
                    value={form[field]} onChange={set(field)} className="input-field pl-10" />
                </div>
              </div>
            ))}

            <div className="relative">
              <FiLock className="absolute left-3 top-1/2 -translate-y-1/2 text-dark-400" />
              <input type={showPw ? 'text' : 'password'} placeholder="Password" required minLength={6}
                value={form.password} onChange={set('password')} className="input-field pl-10 pr-10" />
              <button type="button" onClick={() => setShowPw(!showPw)} className="absolute right-3 top-1/2 -translate-y-1/2 text-dark-400 hover:text-white">
                {showPw ? <FiEyeOff /> : <FiEye />}
              </button>
            </div>

            <div className="relative">
              <FiLock className="absolute left-3 top-1/2 -translate-y-1/2 text-dark-400" />
              <input type="password" placeholder="Confirm Password" required
                value={form.confirmPassword} onChange={set('confirmPassword')} className="input-field pl-10" />
            </div>

            <button type="submit" disabled={loading} className="btn-primary w-full py-3 disabled:opacity-50 mt-2">
              {loading ? 'Creating account...' : 'Create Account'}
            </button>
          </form>

          <p className="text-center text-dark-400 text-sm mt-6">
            Already have an account?{' '}
            <Link to="/login" className="text-primary-400 hover:text-primary-300 font-medium">Sign in</Link>
          </p>
        </div>
      </div>
    </div>
  );
}
