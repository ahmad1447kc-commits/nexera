"use client";

import React, { useState } from "react";
// import { useQueries, useMarkReplied, useReplyHistory } from "@/lib/hooks/useQueries";
import { Search, Eye, CheckCircle2, XCircle, MessageSquare, Mail, Phone, Calendar, User, Clock, Trash2, SlidersHorizontal, ChevronLeft, ChevronRight, Plus, History } from "lucide-react";

const API_BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL;
const QueryDetailModal = ({ query, onClose, onMarkReplied, activeTab }) => {
  const [isLoading, setIsLoading] = useState(false);
  const [replyHistory, setReplyHistory] = useState([]);
  const [error, setError] = useState(null);
  
  // Fetch reply history when modal opens for replied tab
  React.useEffect(() => {
    if (activeTab === 'replied' && query?.id) {
      fetchReplyHistory();
    }
  }, [query?.id, activeTab]);
const token = localStorage.getItem('admin_token');
  const ngrokFetch = (url, options = {}) => {
  return fetch(url, {
    ...options,
    headers: {
      ...(options.headers || {}),
      "ngrok-skip-browser-warning": "true",
      "Accept": "application/json",
      "Authorization": `${token}`,
      "Content-Type": "application/json",
    },
  });
};

  const fetchReplyHistory = async () => {
    if (!query?.id) return;
    
    setIsLoading(true);
    setError(null);
    
    try {
      // Direct API call since we need immediate data in modal
      const response = await ngrokFetch(`${API_BASE_URL}/apis/reply-contact-us/?contact_id=${query.id}`);
      const data = await response.json();
      
      if (data.data?.reply_history) {
        setReplyHistory(data.data.reply_history);
      }
    } catch (err) {
      console.error('Error fetching reply history:', err);
      setError('Failed to load reply history');
    } finally {
      setIsLoading(false);
    }
  };

  if (!query) return null;

  return (
    <div className="fixed inset-0 z-[110] flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-black/40 backdrop-blur-sm shadow-2xl transition-opacity animate-fadeIn" onClick={onClose} />
      <div className="relative bg-white rounded-3xl shadow-2xl w-full max-w-2xl max-h-[90vh] overflow-hidden flex flex-col animate-scaleIn border border-slate-100">
        {/* Header */}
        <div className="bg-[#003366] text-white p-8 relative overflow-hidden">
          <div className="absolute -right-8 -top-8 bg-white/10 w-32 h-32 rounded-full blur-2xl" />
          <div className="relative z-10">
            <div className="flex items-center gap-3 mb-2">
              <span className="bg-cyan-400/20 text-cyan-200 px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-widest border border-cyan-400/30">
                #{query.id} Inquiry
              </span>
              {query.is_replied ? (
                <span className="bg-green-500/20 text-green-200 px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-widest border border-green-500/30">
                  Replied
                </span>
              ) : (
                <span className="bg-rose-500/20 text-rose-200 px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-widest border border-rose-500/30">
                  Needs Action
                </span>
              )}
            </div>
            <h2 className="text-2xl font-bold tracking-tight">{query.subject}</h2>
          </div>
          <button onClick={onClose} className="absolute top-6 right-6 p-2 z-10 hover:bg-white/10 hover:cursor-pointer rounded-full transition-colors">
            <XCircle size={30} className="text-white/60 hover:text-white " />
          </button>
        </div>

        {/* Content */}
        <div className="flex-1 overflow-y-auto p-8 space-y-8">
          <div className="grid grid-cols-2 gap-6 bg-slate-50/50 p-6 rounded-2xl border border-slate-100">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 bg-white rounded-xl shadow-sm flex items-center justify-center text-[#003366] border border-slate-100">
                <User size={20} />
              </div>
              <div>
                <p className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">From Client</p>
                <p className="text-sm font-bold text-slate-700">{query.first_name} {query.last_name}</p>
              </div>
            </div>
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 bg-white rounded-xl shadow-sm flex items-center justify-center text-[#003366] border border-slate-100">
                <Clock size={20} />
              </div>
              <div>
                <p className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Received At</p>
                <p className="text-sm font-bold text-slate-700">{new Date(query.created_at).toLocaleDateString('en-US', { month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit' })}</p>
              </div>
            </div>
          </div>

          <div className="space-y-4">
             <div className="flex items-center gap-3 text-slate-600">
               <Mail size={16} className="text-[#003366]" />
               <span className="text-sm font-medium">{query.email}</span>
             </div>
             <div className="flex items-center gap-3 text-slate-600">
               <Phone size={16} className="text-[#003366]" />
               <span className="text-sm font-medium">{query.phone}</span>
             </div>
          </div>

          <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm min-h-[150px]">
            <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-3 flex items-center gap-2">
              <MessageSquare size={14} /> Message Content
            </p>
            <p className="text-slate-700 leading-relaxed text-sm whitespace-pre-wrap font-medium">
              {query.message}
            </p>
          </div>

          {/* Reply History Section - Only show in replied tab or if there are replies */}
          {activeTab === 'replied' && (
            <div className="space-y-4">
              <div className="flex items-center gap-2 text-slate-600">
                <History size={16} className="text-[#003366]" />
                <h3 className="text-sm font-bold text-slate-700 uppercase tracking-wider">Reply History</h3>
              </div>
              
              {isLoading ? (
                <div className="text-center py-4">
                  <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-[#003366] mx-auto"></div>
                  <p className="text-sm text-slate-500 mt-2">Loading reply history...</p>
                </div>
              ) : error ? (
                <div className="bg-red-50 border border-red-100 rounded-xl p-4">
                  <p className="text-sm text-red-600">{error}</p>
                </div>
              ) : replyHistory.length === 0 ? (
                <div className="bg-slate-50 border border-slate-100 rounded-xl p-4">
                  <p className="text-sm text-slate-500 text-center">No replies sent yet</p>
                </div>
              ) : (
                <div className="space-y-4">
                  {replyHistory.map((reply, index) => (
                    <div key={reply.id} className="bg-blue-50 border border-blue-100 rounded-2xl p-5">
                      <div className="flex items-center justify-between mb-3">
                        <div className="flex items-center gap-2">
                          <span className="bg-blue-100 text-blue-600 px-2 py-0.5 rounded text-[10px] font-bold uppercase tracking-widest">
                            Reply #{index + 1}
                          </span>
                          <span className="text-xs text-slate-500">
                            {new Date(reply.created_at).toLocaleDateString('en-US', { 
                              month: 'short', 
                              day: 'numeric',
                              hour: '2-digit',
                              minute: '2-digit'
                            })}
                          </span>
                        </div>
                      </div>
                      <p className="text-xs font-bold text-blue-500 mb-1">Subject: {reply.subject}</p>
                      <p className="text-slate-700 leading-relaxed text-sm whitespace-pre-wrap">
                        {reply.message}
                      </p>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="p-6 border-t bg-slate-50 flex items-center justify-between">
          <button onClick={onClose} className="px-6 py-2.5 text-sm font-bold text-slate-500 hover:text-slate-700 transition-colors uppercase tracking-widest">
            Back
          </button>
          
          {!query.is_replied && onMarkReplied && (
            <button
              onClick={() => onMarkReplied(query.id)}
              className="flex items-center gap-2 px-6 py-2.5 bg-green-500 text-white rounded-xl text-sm font-bold hover:bg-green-600 transition-colors uppercase tracking-wider"
            >
              <CheckCircle2 size={16} />
              Mark as Replied
            </button>
          )}
        </div>
      </div>
    </div>
  );
};

export default QueryDetailModal;