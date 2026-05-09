import React, { useEffect, useState } from 'react';
import { FiStar, FiCheck, FiTrash2 } from 'react-icons/fi';
import toast from 'react-hot-toast';
import { format } from 'date-fns';
import API from '../../utils/api';
import Spinner from '../../components/ui/Spinner';

export default function AdminFeedback() {
  const [feedbacks, setFeedbacks] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    API.get('/feedback/all').then((r) => setFeedbacks(r.data)).finally(() => setLoading(false));
  }, []);

  const approve = async (id) => {
    await API.put(`/feedback/${id}/approve`);
    setFeedbacks((p) => p.map((f) => f._id === id ? { ...f, isApproved: true } : f));
    toast.success('Approved');
  };

  const remove = async (id) => {
    await API.delete(`/feedback/${id}`);
    setFeedbacks((p) => p.filter((f) => f._id !== id));
    toast.success('Deleted');
  };

  if (loading) return <Spinner size="lg" className="py-20" />;

  return (
    <div className="space-y-6 animate-fade-in">
      <h1 className="text-2xl font-bold text-white">Feedback ({feedbacks.length})</h1>
      <div className="space-y-4">
        {feedbacks.length === 0 ? (
          <div className="card p-12 text-center text-dark-500">No feedback yet</div>
        ) : (
          feedbacks.map((f) => (
            <div key={f._id} className="card p-5">
              <div className="flex items-start justify-between gap-4">
                <div className="flex items-start gap-3">
                  <div className="w-10 h-10 rounded-full bg-gradient-to-br from-primary-500 to-orange-400 flex items-center justify-center text-white font-bold shrink-0">
                    {f.user?.name?.charAt(0).toUpperCase()}
                  </div>
                  <div>
                    <p className="text-white font-medium">{f.user?.name}</p>
                    <p className="text-dark-500 text-xs">{f.user?.email}</p>
                    <div className="flex gap-0.5 mt-1">
                      {[...Array(5)].map((_, i) => <FiStar key={i} size={12} className={i < f.rating ? 'text-yellow-400 fill-yellow-400' : 'text-dark-600'} />)}
                    </div>
                    <p className="text-dark-300 text-sm mt-2">{f.comment}</p>
                    {f.vehicle && <p className="text-dark-500 text-xs mt-1">Vehicle: {f.vehicle?.name}</p>}
                  </div>
                </div>
                <div className="flex flex-col items-end gap-2 shrink-0">
                  <p className="text-dark-500 text-xs">{format(new Date(f.createdAt), 'MMM dd, yyyy')}</p>
                  <span className={`badge ${f.isApproved ? 'badge-approved' : 'badge-pending'}`}>{f.isApproved ? 'Approved' : 'Pending'}</span>
                  <div className="flex gap-2">
                    {!f.isApproved && (
                      <button onClick={() => approve(f._id)} className="text-green-400 hover:text-green-300 p-1"><FiCheck size={16} /></button>
                    )}
                    <button onClick={() => remove(f._id)} className="text-red-400 hover:text-red-300 p-1"><FiTrash2 size={16} /></button>
                  </div>
                </div>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}
