"use client"

import React, { useState } from 'react';
import { X, Send, Mail, User, AlertCircle, MessageSquare } from 'lucide-react';
import toast from 'react-hot-toast';

const ReplyQueryModal = ({ query, onClose, onReply }) => {
  const [replyData, setReplyData] = useState({
    subject: `Regarding your inquiry at Nexera Bio - #${query?.id}`,
    message: ""
  });
  const [isSubmitting, setIsSubmitting] = useState(false);

  if (!query) return null;

  const handleChange = (e) => {
    const { name, value } = e.target;
    setReplyData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!replyData.message.trim()) {
      toast.error("Please enter a message");
      return;
    }

    setIsSubmitting(true);
    try {
      await onReply({
        contact_id: query.id,
        subject: replyData.subject,
        message: replyData.message
      });
      toast.success("Reply sent successfully");
      onClose();
    } catch (error) {
      toast.error("Failed to send reply");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="fixed inset-0 z-[120]  flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-black/60  backdrop-blur-sm" onClick={onClose} />
      <div className="relative bg-white rounded-md max-h-[90%] shadow-2xl w-full max-w-2xl overflow-hidden flex flex-col animate-scaleIn border border-slate-100">
        {/* Header */}
        <div className="bg-[#0a326a] text-white p-8">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 bg-white/10 rounded-2xl flex items-center justify-center">
                <MessageSquare className="text-white" size={24} />
              </div>
              <div>
                <h2 className="text-xl font-bold tracking-tight uppercase tracking-tighter">Compose Reply</h2>
                <p className="text-blue-100/60 text-[10px] font-bold uppercase tracking-widest mt-0.5">Contact ID: #{query.id}</p>
              </div>
            </div>
            <button onClick={onClose} className="p-2 hover:bg-white/10 rounded-full transition-colors text-white/60 hover:text-white">
              <X size={20} />
            </button>
          </div>
        </div>

        {/* Form Body */}
        <form onSubmit={handleSubmit} className="flex-1 overflow-y-auto p-8 space-y-6">
          {/* Recipient Info Card */}
          <div className="bg-slate-50 border border-slate-100 rounded-2xl p-5 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-white rounded-xl shadow-sm flex items-center justify-center text-[#0a326a]">
                <User size={18} />
              </div>
              <div>
                <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Recipient</p>
                <p className="text-sm font-bold text-slate-700">{query.first_name} {query.last_name}</p>
              </div>
            </div>
            <div className="text-right">
              <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest text-right">Destination</p>
              <p className="text-sm font-medium text-slate-500">{query.email}</p>
            </div>
          </div>

          <div className="space-y-4">
            <div className="space-y-1.5">
              <label className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] pl-1">Subject Line</label>
              <div className="relative">
                <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-300 pointer-events-none" size={16} />
                <input
                  type="text"
                  name="subject"
                  value={replyData.subject}
                  onChange={handleChange}
                  className="w-full bg-slate-50 border border-slate-100 rounded-xl py-3.5 pl-12 pr-4 text-sm font-medium text-slate-700 focus:ring-2 focus:ring-blue-500/10 focus:border-blue-500/30 outline-none transition-all"
                  placeholder="Enter email subject"
                  required
                />
              </div>
            </div>

            <div className="space-y-1.5">
              <label className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] pl-1">Message Content</label>
              <textarea
                name="message"
                value={replyData.message}
                onChange={handleChange}
                rows={8}
                className="w-full bg-slate-50 border border-slate-100 rounded-2xl p-5 text-sm font-medium text-slate-700 focus:ring-2 focus:ring-blue-500/10 focus:border-blue-500/30 outline-none transition-all resize-none leading-relaxed"
                placeholder="Type your official response here..."
                required
              />
            </div>
          </div>

          <div className="flex items-start gap-3 bg-amber-50 rounded-xl p-4 border border-amber-100/50">
            <AlertCircle size={18} className="text-amber-600 flex-shrink-0 mt-0.5" />
            <p className="text-xs text-amber-800 font-medium leading-tight">
              This message will be sent directly to the client's email address. Please ensure all details are correct.
            </p>
          </div>
        </form>

        {/* Actions */}
        <div className="p-8 border-t bg-slate-50 flex items-center justify-between">
          <button
            type="button"
            onClick={onClose}
            className="px-6 py-2.5 text-xs font-bold text-slate-400 hover:text-slate-600 transition-colors uppercase tracking-widest"
          >
            Cancel
          </button>
          <button
            type="submit"
            onClick={handleSubmit}
            disabled={isSubmitting}
            className="flex items-center gap-3 px-10 py-3.5 bg-[#0a326a] text-white rounded-2xl text-[11px] font-black uppercase tracking-[0.15em] transition-all shadow-xl hover:shadow-2xl hover:bg-[#07254d] active:scale-95 disabled:opacity-50"
          >
            {isSubmitting ? "Transmitting..." : "Send Reply"}
            <Send size={16} />
          </button>
        </div>
      </div>
    </div>
  );
};

export default ReplyQueryModal;
