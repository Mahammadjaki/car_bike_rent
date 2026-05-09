import React, { useState } from 'react';
import { FiMapPin, FiPhone, FiMail, FiClock, FiSend } from 'react-icons/fi';
import toast from 'react-hot-toast';
import API from '../utils/api';

export default function ContactPage() {
  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' });
  const [sending, setSending] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSending(true);
    try {
      await API.post('/contacts', form);
      toast.success("Message sent! We'll get back to you soon.");
      setForm({ name: '', email: '', subject: '', message: '' });
    } catch (err) {
      toast.error(err.response?.data?.message || 'Failed to send message. Try again.');
    } finally {
      setSending(false);
    }
  };

  const contacts = [
    { icon: FiMapPin, label: 'Address', value: '123 Rental Street, Andheri West, Mumbai - 400058' },
    { icon: FiPhone, label: 'Phone', value: '+91 98765 43210' },
    { icon: FiMail, label: 'Email', value: 'info@carbike.com' },
    { icon: FiClock, label: 'Hours', value: 'Mon-Sat: 9AM – 7PM | Sun: 10AM – 5PM' },
  ];

  return (
    <div className="min-h-screen pt-20">
      <div className="bg-gradient-to-b from-dark-900 to-dark-950 py-12 text-center">
        <div className="max-w-2xl mx-auto px-4">
          <p className="text-primary-500 font-semibold text-sm uppercase tracking-wider mb-2">Get In Touch</p>
          <h1 className="section-title mb-3">Contact Us</h1>
          <p className="text-dark-400">Have a question or need help? We're here for you 24/7.</p>
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-4 py-12 grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Info */}
        <div className="space-y-6">
          <h2 className="text-xl font-bold text-white">Contact Information</h2>
          <div className="space-y-4">
            {contacts.map((c) => (
              <div key={c.label} className="card p-4 flex items-start gap-4">
                <div className="w-10 h-10 bg-primary-500/10 rounded-xl flex items-center justify-center shrink-0">
                  <c.icon className="text-primary-400" size={18} />
                </div>
                <div>
                  <p className="text-dark-400 text-xs uppercase tracking-wider">{c.label}</p>
                  <p className="text-white text-sm mt-0.5">{c.value}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Form */}
        <div className="card p-6">
          <h2 className="text-xl font-bold text-white mb-5">Send a Message</h2>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="text-dark-300 text-sm block mb-1">Name</label>
                <input required value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} className="input-field" placeholder="Your name" />
              </div>
              <div>
                <label className="text-dark-300 text-sm block mb-1">Email</label>
                <input required type="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} className="input-field" placeholder="your@email.com" />
              </div>
            </div>
            <div>
              <label className="text-dark-300 text-sm block mb-1">Subject</label>
              <input required value={form.subject} onChange={(e) => setForm({ ...form, subject: e.target.value })} className="input-field" placeholder="How can we help?" />
            </div>
            <div>
              <label className="text-dark-300 text-sm block mb-1">Message</label>
              <textarea required rows={5} value={form.message} onChange={(e) => setForm({ ...form, message: e.target.value })} className="input-field resize-none" placeholder="Tell us more..." />
            </div>
            <button type="submit" disabled={sending} className="btn-primary w-full py-3 flex items-center justify-center gap-2 disabled:opacity-50">
              <FiSend size={16} /> {sending ? 'Sending...' : 'Send Message'}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
