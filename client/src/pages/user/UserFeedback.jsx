import React, { useState } from 'react';
import { FiStar } from 'react-icons/fi';
import toast from 'react-hot-toast';
import API from '../../utils/api';

export default function UserFeedback() {
  const [form, setForm] = useState({ rating: 5, comment: '' });
  const [loading, setLoading] = useState(false);
  const [done, setDone] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.comment.trim()) { toast.error('Please write a comment'); return; }
    setLoading(true);
    try {
      await API.post('/feedback', form);
      toast.success('Feedback submitted! Thank you.');
      setDone(true);
    } catch (err) {
      toast.error(err.response?.data?.message || 'Failed to submit');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-6 animate-fade-in max-w-xl">
      <h1 className="text-2xl font-bold text-white">Submit Feedback</h1>
      {done ? (
        <div className="card p-12 text-center">
          <p className="text-5xl mb-4">🎉</p>
          <p className="text-white font-semibold text-lg">Thank you for your feedback!</p>
          <button onClick={() => setDone(false)} className="btn-primary mt-5">Submit Another</button>
        </div>
      ) : (
        <div className="card p-6">
          <form onSubmit={handleSubmit} className="space-y-5">
            <div>
              <label className="block text-dark-300 text-sm font-medium mb-2">Rating</label>
              <div className="flex gap-2">
                {[1, 2, 3, 4, 5].map((star) => (
                  <button key={star} type="button" onClick={() => setForm({ ...form, rating: star })}>
                    <FiStar size={28} className={`transition-colors ${star <= form.rating ? 'text-yellow-400 fill-yellow-400' : 'text-dark-600'}`} />
                  </button>
                ))}
              </div>
            </div>
            <div>
              <label className="block text-dark-300 text-sm font-medium mb-1">Your Review</label>
              <textarea rows={5} placeholder="Share your experience..."
                value={form.comment} onChange={(e) => setForm({ ...form, comment: e.target.value })}
                className="input-field resize-none" required />
            </div>
            <button type="submit" disabled={loading} className="btn-primary w-full py-3 disabled:opacity-50">
              {loading ? 'Submitting...' : 'Submit Feedback'}
            </button>
          </form>
        </div>
      )}
    </div>
  );
}
