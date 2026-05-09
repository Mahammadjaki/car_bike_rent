import React, { useEffect, useState } from 'react';
import {
  FiMail, FiTrash2, FiEye, FiCheck, FiMessageCircle,
  FiSearch, FiRefreshCw, FiX, FiUser, FiClock,
} from 'react-icons/fi';
import toast from 'react-hot-toast';
import API from '../../utils/api';

const STATUS_STYLES = {
  unread:  'bg-red-500/15 text-red-400 border border-red-500/30',
  read:    'bg-yellow-500/15 text-yellow-400 border border-yellow-500/30',
  replied: 'bg-green-500/15 text-green-400 border border-green-500/30',
};

const STATUS_ICONS = {
  unread:  FiMail,
  read:    FiEye,
  replied: FiCheck,
};

export default function AdminContacts() {
  const [contacts, setContacts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [filter, setFilter] = useState('all');
  const [selected, setSelected] = useState(null);
  const [replyNote, setReplyNote] = useState('');
  const [saving, setSaving] = useState(false);

  const fetchContacts = async () => {
    setLoading(true);
    try {
      const res = await API.get('/contacts/all');
      setContacts(res.data);
    } catch {
      toast.error('Failed to load contact messages');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { fetchContacts(); }, []);

  const openMessage = async (contact) => {
    setSelected(contact);
    setReplyNote(contact.adminNote || '');
    // Auto-mark as read if unread
    if (contact.status === 'unread') {
      try {
        const res = await API.put(`/contacts/${contact._id}/read`);
        setContacts((prev) => prev.map((c) => (c._id === contact._id ? res.data : c)));
        setSelected(res.data);
      } catch { /* silent */ }
    }
  };

  const handleReply = async () => {
    if (!selected) return;
    setSaving(true);
    try {
      const res = await API.put(`/contacts/${selected._id}/reply`, { adminNote: replyNote });
      setContacts((prev) => prev.map((c) => (c._id === selected._id ? res.data : c)));
      setSelected(res.data);
      toast.success('Marked as replied & note saved!');
    } catch {
      toast.error('Failed to save reply');
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Delete this message?')) return;
    try {
      await API.delete(`/contacts/${id}`);
      setContacts((prev) => prev.filter((c) => c._id !== id));
      if (selected?._id === id) setSelected(null);
      toast.success('Message deleted');
    } catch {
      toast.error('Delete failed');
    }
  };

  const filtered = contacts.filter((c) => {
    const matchFilter = filter === 'all' || c.status === filter;
    const q = search.toLowerCase();
    const matchSearch = !q
      || c.name.toLowerCase().includes(q)
      || c.email.toLowerCase().includes(q)
      || c.subject.toLowerCase().includes(q);
    return matchFilter && matchSearch;
  });

  const counts = {
    all: contacts.length,
    unread: contacts.filter((c) => c.status === 'unread').length,
    read: contacts.filter((c) => c.status === 'read').length,
    replied: contacts.filter((c) => c.status === 'replied').length,
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-white">Contact Messages</h1>
          <p className="text-dark-400 text-sm mt-1">Manage enquiries from the Contact page</p>
        </div>
        <button
          onClick={fetchContacts}
          className="flex items-center gap-2 px-4 py-2 bg-dark-800 border border-dark-700 rounded-xl text-dark-300 hover:text-white hover:border-dark-600 transition-all text-sm"
        >
          <FiRefreshCw size={14} /> Refresh
        </button>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        {[
          { key: 'all',     label: 'Total',    color: 'from-primary-500 to-orange-400' },
          { key: 'unread',  label: 'Unread',   color: 'from-red-500 to-pink-500' },
          { key: 'read',    label: 'Read',     color: 'from-yellow-500 to-amber-400' },
          { key: 'replied', label: 'Replied',  color: 'from-green-500 to-emerald-400' },
        ].map(({ key, label, color }) => (
          <button
            key={key}
            onClick={() => setFilter(key)}
            className={`card p-4 text-left transition-all border ${
              filter === key ? 'border-primary-500/50 bg-primary-500/5' : 'border-dark-700 hover:border-dark-600'
            }`}
          >
            <p className="text-dark-400 text-xs uppercase tracking-wider">{label}</p>
            <p className={`text-3xl font-bold mt-1 bg-gradient-to-r ${color} bg-clip-text text-transparent`}>
              {counts[key]}
            </p>
          </button>
        ))}
      </div>

      {/* Search + Filter */}
      <div className="flex gap-3">
        <div className="relative flex-1">
          <FiSearch className="absolute left-3 top-1/2 -translate-y-1/2 text-dark-400" size={15} />
          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search by name, email or subject…"
            className="input-field pl-9 w-full text-sm"
          />
        </div>
      </div>

      {/* Main layout: list + detail */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        {/* Message List */}
        <div className="space-y-2">
          {loading ? (
            <div className="card p-8 text-center text-dark-400">Loading…</div>
          ) : filtered.length === 0 ? (
            <div className="card p-10 text-center">
              <FiMail size={36} className="text-dark-600 mx-auto mb-3" />
              <p className="text-dark-400">No messages found</p>
            </div>
          ) : (
            filtered.map((contact) => {
              const StatusIcon = STATUS_ICONS[contact.status];
              return (
                <div
                  key={contact._id}
                  onClick={() => openMessage(contact)}
                  className={`card p-4 cursor-pointer transition-all hover:border-primary-500/40 ${
                    selected?._id === contact._id ? 'border-primary-500/50 bg-primary-500/5' : ''
                  } ${contact.status === 'unread' ? 'border-l-2 border-l-red-500' : ''}`}
                >
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2 mb-1">
                        <span className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-xs font-medium ${STATUS_STYLES[contact.status]}`}>
                          <StatusIcon size={10} /> {contact.status}
                        </span>
                        <span className="text-dark-500 text-xs">
                          {new Date(contact.createdAt).toLocaleDateString('en-IN', {
                            day: 'numeric', month: 'short', year: 'numeric'
                          })}
                        </span>
                      </div>
                      <p className={`font-semibold text-sm truncate ${contact.status === 'unread' ? 'text-white' : 'text-dark-200'}`}>
                        {contact.name}
                      </p>
                      <p className="text-dark-400 text-xs truncate">{contact.email}</p>
                      <p className="text-dark-300 text-xs mt-1 truncate font-medium">{contact.subject}</p>
                    </div>
                    <button
                      onClick={(e) => { e.stopPropagation(); handleDelete(contact._id); }}
                      className="text-dark-500 hover:text-red-400 transition-colors p-1 shrink-0"
                    >
                      <FiTrash2 size={14} />
                    </button>
                  </div>
                </div>
              );
            })
          )}
        </div>

        {/* Detail Panel */}
        <div>
          {selected ? (
            <div className="card p-6 space-y-5 sticky top-24">
              {/* Header */}
              <div className="flex items-start justify-between">
                <div>
                  <h3 className="text-lg font-bold text-white">{selected.subject}</h3>
                  <div className="flex items-center gap-3 mt-1 text-sm text-dark-400">
                    <span className="flex items-center gap-1"><FiUser size={12} /> {selected.name}</span>
                    <span className="flex items-center gap-1"><FiMail size={12} /> {selected.email}</span>
                  </div>
                  <div className="flex items-center gap-1 text-dark-500 text-xs mt-1">
                    <FiClock size={11} />
                    {new Date(selected.createdAt).toLocaleString('en-IN', {
                      day: 'numeric', month: 'short', year: 'numeric',
                      hour: '2-digit', minute: '2-digit'
                    })}
                  </div>
                </div>
                <button onClick={() => setSelected(null)} className="text-dark-500 hover:text-white">
                  <FiX size={18} />
                </button>
              </div>

              {/* Status badge */}
              <div>
                <span className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold ${STATUS_STYLES[selected.status]}`}>
                  {React.createElement(STATUS_ICONS[selected.status], { size: 12 })} {selected.status.charAt(0).toUpperCase() + selected.status.slice(1)}
                </span>
              </div>

              {/* Message body */}
              <div className="bg-dark-800/60 border border-dark-700 rounded-xl p-4">
                <p className="text-dark-300 text-sm leading-relaxed whitespace-pre-wrap">{selected.message}</p>
              </div>

              {/* Admin Note / Reply */}
              <div>
                <label className="block text-dark-300 text-sm font-medium mb-2">
                  <FiMessageCircle className="inline mr-1" size={13} /> Admin Note / Reply
                </label>
                <textarea
                  rows={4}
                  value={replyNote}
                  onChange={(e) => setReplyNote(e.target.value)}
                  placeholder="Write your internal note or reply draft here…"
                  className="input-field w-full resize-none text-sm"
                />
              </div>

              {/* Actions */}
              <div className="flex gap-3">
                <button
                  onClick={handleReply}
                  disabled={saving}
                  className="btn-primary flex-1 flex items-center justify-center gap-2 py-2.5 text-sm disabled:opacity-50"
                >
                  <FiCheck size={14} /> {saving ? 'Saving…' : 'Mark Replied & Save Note'}
                </button>
                <button
                  onClick={() => handleDelete(selected._id)}
                  className="px-4 py-2.5 bg-red-500/10 border border-red-500/30 text-red-400 hover:bg-red-500/20 rounded-xl text-sm transition-all"
                >
                  <FiTrash2 size={14} />
                </button>
              </div>
            </div>
          ) : (
            <div className="card p-12 text-center h-full flex flex-col items-center justify-center">
              <div className="w-16 h-16 bg-dark-800 rounded-2xl flex items-center justify-center mx-auto mb-4">
                <FiMail size={28} className="text-dark-500" />
              </div>
              <p className="text-dark-400 text-sm">Select a message to view details</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
