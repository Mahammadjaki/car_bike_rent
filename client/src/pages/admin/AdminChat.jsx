import React, { useEffect, useState, useRef } from 'react';
import { format } from 'date-fns';
import { FiSend } from 'react-icons/fi';
import toast from 'react-hot-toast';
import API from '../../utils/api';
import Spinner from '../../components/ui/Spinner';

export default function AdminChat() {
  const [allChats, setAllChats] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedUser, setSelectedUser] = useState(null);
  const [conversation, setConversation] = useState([]);
  const [reply, setReply] = useState('');
  const bottomRef = useRef(null);

  useEffect(() => {
    API.get('/chat/all').then((r) => {
      // Group by user
      const usersMap = {};
      r.data.forEach((msg) => {
        if (msg.user?._id && !usersMap[msg.user._id]) {
          usersMap[msg.user._id] = msg.user;
        }
      });
      setAllChats(Object.values(usersMap));
      setLoading(false);
    });
  }, []);

  const loadConversation = async (userId) => {
    setSelectedUser(userId);
    const res = await API.get(`/chat/user/${userId._id}`);
    setConversation(res.data);
  };

  useEffect(() => { bottomRef.current?.scrollIntoView({ behavior: 'smooth' }); }, [conversation]);

  const handleReply = async (e) => {
    e.preventDefault();
    if (!reply.trim()) return;
    try {
      const res = await API.post(`/chat/reply/${selectedUser._id}`, { message: reply });
      setConversation((p) => [...p, res.data]);
      setReply('');
    } catch { toast.error('Failed to send'); }
  };

  if (loading) return <Spinner size="lg" className="py-20" />;

  return (
    <div className="space-y-4 animate-fade-in">
      <h1 className="text-2xl font-bold text-white">Chat Management</h1>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4" style={{ height: '65vh' }}>
        {/* Users list */}
        <div className="card overflow-y-auto">
          <div className="p-4 border-b border-dark-700">
            <p className="text-dark-300 text-sm font-medium">Conversations ({allChats.length})</p>
          </div>
          {allChats.length === 0 ? (
            <p className="text-dark-500 text-sm p-4">No conversations yet</p>
          ) : (
            allChats.map((u) => (
              <button key={u._id} onClick={() => loadConversation(u)}
                className={`w-full text-left flex items-center gap-3 px-4 py-3 hover:bg-dark-800 transition-colors ${selectedUser?._id === u._id ? 'bg-dark-800 border-l-2 border-primary-500' : ''}`}>
                <div className="w-9 h-9 rounded-full bg-gradient-to-br from-primary-500 to-orange-400 flex items-center justify-center text-white text-sm font-bold shrink-0">
                  {u.name?.charAt(0).toUpperCase()}
                </div>
                <div>
                  <p className="text-white text-sm font-medium">{u.name}</p>
                  <p className="text-dark-500 text-xs">{u.email}</p>
                </div>
              </button>
            ))
          )}
        </div>

        {/* Conversation */}
        <div className="card md:col-span-2 flex flex-col overflow-hidden">
          {!selectedUser ? (
            <div className="flex-1 flex items-center justify-center text-dark-500">Select a user to view conversation</div>
          ) : (
            <>
              <div className="p-4 border-b border-dark-700">
                <p className="text-white font-semibold">{selectedUser.name}</p>
                <p className="text-dark-500 text-xs">{selectedUser.email}</p>
              </div>
              <div className="flex-1 overflow-y-auto p-4 space-y-3">
                {conversation.map((m) => (
                  <div key={m._id} className={`flex ${m.sender === 'admin' ? 'justify-end' : 'justify-start'}`}>
                    <div className={`max-w-xs px-4 py-2 rounded-2xl text-sm ${m.sender === 'admin' ? 'bg-primary-500 text-white rounded-br-sm' : 'bg-dark-700 text-dark-200 rounded-bl-sm'}`}>
                      <p>{m.message}</p>
                      <p className={`text-xs mt-1 ${m.sender === 'admin' ? 'text-orange-100' : 'text-dark-500'}`}>{format(new Date(m.createdAt), 'hh:mm a')}</p>
                    </div>
                  </div>
                ))}
                <div ref={bottomRef} />
              </div>
              <form onSubmit={handleReply} className="border-t border-dark-700 p-3 flex gap-2">
                <input value={reply} onChange={(e) => setReply(e.target.value)} placeholder="Type reply..." className="input-field flex-1 py-2 text-sm" />
                <button type="submit" className="btn-primary px-4 py-2"><FiSend /></button>
              </form>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
