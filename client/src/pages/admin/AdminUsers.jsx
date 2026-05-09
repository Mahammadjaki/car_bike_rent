import React, { useEffect, useState } from 'react';
import { format } from 'date-fns';
import toast from 'react-hot-toast';
import { FiUserX, FiUserCheck } from 'react-icons/fi';
import API from '../../utils/api';
import Spinner from '../../components/ui/Spinner';

export default function AdminUsers() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    API.get('/admin/users').then((r) => setUsers(r.data)).finally(() => setLoading(false));
  }, []);

  const toggleBlock = async (id) => {
    const res = await API.put(`/admin/users/${id}/block`);
    setUsers((p) => p.map((u) => u._id === id ? { ...u, isBlocked: res.data.isBlocked } : u));
    toast.success(res.data.message);
  };

  if (loading) return <Spinner size="lg" className="py-20" />;

  return (
    <div className="space-y-6 animate-fade-in">
      <h1 className="text-2xl font-bold text-white">Users ({users.length})</h1>
      <div className="card overflow-x-auto">
        <table className="w-full text-sm">
          <thead>
            <tr className="text-dark-400 border-b border-dark-700">
              {['Name', 'Email', 'Phone', 'Joined', 'Status', 'Actions'].map((h) => (
                <th key={h} className="text-left py-3 px-4 font-medium">{h}</th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-dark-800">
            {users.map((u) => (
              <tr key={u._id} className="hover:bg-dark-800/50">
                <td className="py-3 px-4">
                  <div className="flex items-center gap-2">
                    <div className="w-8 h-8 rounded-full bg-gradient-to-br from-primary-500 to-orange-400 flex items-center justify-center text-white text-xs font-bold">
                      {u.name?.charAt(0).toUpperCase()}
                    </div>
                    <span className="text-white">{u.name}</span>
                  </div>
                </td>
                <td className="py-3 px-4 text-dark-400">{u.email}</td>
                <td className="py-3 px-4 text-dark-400">{u.phone || '—'}</td>
                <td className="py-3 px-4 text-dark-500 text-xs">{format(new Date(u.createdAt), 'MMM dd, yyyy')}</td>
                <td className="py-3 px-4">
                  <span className={`badge ${u.isBlocked ? 'badge-cancelled' : 'badge-approved'}`}>
                    {u.isBlocked ? 'Blocked' : 'Active'}
                  </span>
                </td>
                <td className="py-3 px-4">
                  <button onClick={() => toggleBlock(u._id)}
                    className={`flex items-center gap-1 text-xs px-3 py-1.5 rounded-lg transition-colors ${u.isBlocked ? 'bg-green-500/10 text-green-400 hover:bg-green-500/20' : 'bg-red-500/10 text-red-400 hover:bg-red-500/20'}`}>
                    {u.isBlocked ? <><FiUserCheck size={12} /> Unblock</> : <><FiUserX size={12} /> Block</>}
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
