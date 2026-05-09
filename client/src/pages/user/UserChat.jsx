import React, { useEffect, useState, useRef } from 'react';
import { format } from 'date-fns';
import { FiSend } from 'react-icons/fi';
import toast from 'react-hot-toast';
import API from '../../utils/api';
import Spinner from '../../components/ui/Spinner';
import { useAuth } from '../../context/AuthContext';

export default function UserChat() {
  const { user } = useAuth();
  const [messages, setMessages] = useState([]);
  const [loading, setLoading] = useState(true);
  const [text, setText] = useState('');
  const [sending, setSending] = useState(false);
  const bottomRef = useRef(null);

  const fetchMessages = async () => {
    const res = await API.get('/chat/my');
    setMessages(res.data);
    setLoading(false);
  };

  useEffect(() => { fetchMessages(); }, []);
  useEffect(() => { bottomRef.current?.scrollIntoView({ behavior: 'smooth' }); }, [messages]);

  const handleSend = async (e) => {
    e.preventDefault();
    if (!text.trim()) return;
    setSending(true);
    try {
      const res = await API.post('/chat', { message: text });
      setMessages((prev) => [...prev, res.data]);
      setText('');
    } catch {
      toast.error('Failed to send message');
    } finally {
      setSending(false);
    }
  };

  if (loading) return <Spinner size="lg" className="py-20" />;

  return (
    <div className="space-y-4 animate-fade-in">
      <h1 className="text-2xl font-bold text-white">Chat Support</h1>

      <div className="card overflow-hidden" style={{ height: '60vh' }}>
        {/* Messages */}
        <div className="flex-1 overflow-y-auto p-4 space-y-4 h-full" style={{ maxHeight: 'calc(60vh - 70px)' }}>
          {messages.length === 0 ? (
            <div className="h-full flex items-center justify-center">
              <p className="text-dark-500">Send a message to start the conversation</p>
            </div>
          ) : (
            messages.map((m) => (
              <div key={m._id} className={`flex ${m.sender === 'user' ? 'justify-end' : 'justify-start'}`}>
                <div className={`max-w-xs lg:max-w-md px-4 py-3 rounded-2xl text-sm ${
                  m.sender === 'user'
                    ? 'bg-primary-500 text-white rounded-br-sm'
                    : 'bg-dark-800 text-dark-200 rounded-bl-sm'
                }`}>
                  <p>{m.message}</p>
                  <p className={`text-xs mt-1 ${m.sender === 'user' ? 'text-orange-100' : 'text-dark-500'}`}>
                    {format(new Date(m.createdAt), 'hh:mm a')}
                  </p>
                </div>
              </div>
            ))
          )}
          <div ref={bottomRef} />
        </div>

        {/* Input */}
        <form onSubmit={handleSend} className="border-t border-dark-700 p-4 flex gap-3">
          <input
            type="text" placeholder="Type your message..." value={text}
            onChange={(e) => setText(e.target.value)}
            className="input-field flex-1 py-2"
          />
          <button type="submit" disabled={sending || !text.trim()} className="btn-primary px-4 py-2 disabled:opacity-50">
            <FiSend />
          </button>
        </form>
      </div>
    </div>
  );
}
