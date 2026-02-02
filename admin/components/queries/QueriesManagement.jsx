"use client";
import React, { useState } from "react";
import { useQueries, useMarkReplied, useReplyHistory } from "@/lib/hooks/useQueries";
import { Search, Eye, CheckCircle2, XCircle, MessageSquare, Mail, Phone, Calendar, User, Clock, Trash2, SlidersHorizontal, ChevronLeft, ChevronRight, Plus, History } from "lucide-react";
import toast from 'react-hot-toast';
import useDebounce from "@/lib/hooks/useDebounce";
import Pagination from "@/components/reusableComponents/Pagination";
import ReplyQueryModal from "./ReplyQueryModal";
import { replyToQuery } from "@/lib/api/queriesApi";
import QueryDetailModal from "./QueryDetailModal";
const QueriesManagement = () => {
  const [activeTab, setActiveTab] = useState('pending');
  const [currentPage, setCurrentPage] = useState(1);
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedQuery, setSelectedQuery] = useState(null);
  const [replyQuery, setReplyQuery] = useState(null);

  const ITEMS_PER_PAGE = 10;
  const debouncedSearch = useDebounce(searchQuery, 500);

  const {
    data: queriesData,
    isLoading,
    isError,
    refetch
  } = useQueries({
    page: currentPage,
    pageSize: ITEMS_PER_PAGE,
    isReplied: activeTab === 'replied',
    search: debouncedSearch
  });

  const markRepliedMutation = useMarkReplied();

  const handleMarkReplied = async (id) => {
    try {
      await markRepliedMutation.mutateAsync(id);
      toast.success('Query marked as replied');
      setSelectedQuery(null);
      refetch();
    } catch (error) {
      toast.error('Failed to update status');
    }
  };

  const handleReply = async (replyData) => {
    try {
      await replyToQuery({
        contact_id: replyData.contact_id,
        subject: replyData.subject,
        message: replyData.message
      });
      
      toast.success('Reply sent successfully');
      setReplyQuery(null);
      refetch();
    } catch (error) {
      console.error('Reply error:', error);
      toast.error(error.response?.data?.message || 'Failed to send reply');
      throw error;
    }
  };

  const queries = queriesData?.queries || [];
  const pagination = queriesData?.pagination || null;

  return (
    <div className="space-y-6 p-4 md:p-6 bg-[#f8fafc] min-h-screen">
      {/* Header Section */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold text-slate-900 border-l-4 border-[#0a326a] pl-4 uppercase tracking-tighter">Queries</h2>
          <p className="text-slate-500 text-sm ml-4 mt-1">Manage and track all client inquiries</p>
        </div>

        {/* Tab Switcher */}
        <div className="inline-flex p-1 bg-slate-200/50 rounded-xl border border-slate-200 shadow-sm">
          <button
            onClick={() => { setActiveTab('pending'); setCurrentPage(1); }}
            className={`px-6 py-2 rounded-lg text-xs font-bold transition-all uppercase tracking-wider ${activeTab === 'pending' ? 'bg-[#0a326a] text-white shadow-md' : 'text-slate-500 hover:text-slate-700'}`}
          >
            Pending
          </button>
          <button
            onClick={() => { setActiveTab('replied'); setCurrentPage(1); }}
            className={`px-6 py-2 rounded-lg text-xs font-bold transition-all uppercase tracking-wider ${activeTab === 'replied' ? 'bg-[#0a326a] text-white shadow-md' : 'text-slate-500 hover:text-slate-700'}`}
          >
            Replied
          </button>
        </div>
      </div>

      <div className="bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden">
        {/* Search and Actions */}
        <div className="p-6 border-b border-slate-100 flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="relative w-full md:w-96">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 w-5 h-5" />
            <input
              type="text"
              placeholder="Search"
              className="w-full pl-12 pr-4 py-2.5 bg-slate-50 rounded-lg border-none focus:ring-2 focus:ring-blue-500/20 text-slate-600 placeholder:text-slate-400 text-sm outline-none transition-all"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>
        </div>

        {/* Table Container */}
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead className="bg-slate-50/50">
              <tr className="text-[13px] font-semibold text-slate-500 uppercase tracking-wider">
                <th className="px-6 py-4 w-12 text-center">No.</th>
                <th className="px-4 py-4 min-w-[150px]">Client Name</th>
                <th className="px-4 py-4">Phone Number</th>
                <th className="px-4 py-4">Email</th>
                <th className="px-4 py-4 min-w-[200px]">Message</th>
                <th className="px-4 py-4">Date</th>
                <th className="px-6 py-4 text-right">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-50">
              {isLoading ? (
                [...Array(5)].map((_, i) => (
                  <tr key={i} className="animate-pulse">
                    <td colSpan="7" className="px-6 py-6 bg-slate-50/20" />
                  </tr>
                ))
              ) : queries.length === 0 ? (
                <tr>
                  <td colSpan="7" className="px-6 py-20 text-center text-slate-400 italic font-medium tracking-tight">No inquiries found matching your search.</td>
                </tr>
              ) : (
                queries.map((query, index) => (
                  <tr
                    key={query.id}
                    className="hover:bg-slate-50/80 transition-colors cursor-pointer group"
                  >
                    <td className="px-6 py-5 text-sm text-slate-700 font-medium text-center">
                      {(currentPage - 1) * ITEMS_PER_PAGE + index + 1}
                    </td>
                    <td className="px-4 py-5 text-sm text-slate-700">
                      {query.first_name} {query.last_name}
                    </td>
                    <td className="px-4 py-5 text-sm text-slate-700 whitespace-nowrap">
                      {query.phone}
                    </td>
                    <td className="px-4 py-5 text-sm text-slate-500">
                      {query.email}
                    </td>
                    <td className="px-4 py-5 text-sm text-slate-700 truncate max-w-[200px]">
                      {query.message}
                    </td>
                    <td className="px-4 py-5 text-sm text-slate-500 leading-tight">
                      {new Date(query.created_at).toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' })} <br/>
                      <span className="text-[11px] font-medium text-slate-400 uppercase">
                        {new Date(query.created_at).toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' })}
                      </span>
                    </td>
                    <td className="px-6 py-5 text-right whitespace-nowrap" onClick={(e) => e.stopPropagation()}>
                      <div className="flex justify-end gap-3 text-slate-400">
                        <button
                          onClick={() => setSelectedQuery(query)}
                          className="hover:text-blue-600 transition-colors"
                          title="View Full Message"
                        >
                          <Eye className="w-5 h-5" />
                        </button>
                        
                        {/* Only show reply button in pending tab */}
                        {activeTab === 'pending' && !query.is_replied && (
                          <button
                            onClick={() => setReplyQuery(query)}
                            className="hover:text-green-600 transition-colors"
                            title="Reply to Query"
                          >
                            <MessageSquare className="w-5 h-5" />
                          </button>
                        )}
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>

        {/* Pagination Section */}
        {pagination && pagination.totalPages > 1 && (
          <div className="p-6 border-t border-slate-100 bg-slate-50/30 flex items-center justify-between">
            <div className="flex items-center gap-2">
               <button
                 onClick={() => setCurrentPage(prev => Math.max(1, prev - 1))}
                 disabled={!pagination.hasPrevious}
                 className="p-2 border border-slate-200 rounded-lg hover:bg-white disabled:opacity-50 transition-all shadow-sm"
               >
                 <ChevronLeft size={16} />
               </button>
               <span className="text-xs font-bold text-slate-600 px-4">
                 Page {pagination.currentPage} / {pagination.totalPages}
               </span>
               <button
                 onClick={() => setCurrentPage(prev => Math.min(pagination.totalPages, prev + 1))}
                 disabled={!pagination.hasNext}
                 className="p-2 border border-slate-200 rounded-lg hover:bg-white disabled:opacity-50 transition-all shadow-sm"
               >
                 <ChevronRight size={16} />
               </button>
            </div>
            <div className="hidden md:block">
               <Pagination
                  currentPage={currentPage}
                  totalPages={pagination.totalPages}
                  onPageChange={setCurrentPage}
               />
            </div>
          </div>
        )}
      </div>

      {/* View Detail Modal */}
      {selectedQuery && (
        <QueryDetailModal
          query={selectedQuery}
          activeTab={activeTab}
          onClose={() => setSelectedQuery(null)}
          onMarkReplied={handleMarkReplied}
        />
      )}

      {/* Reply Modal */}
      {replyQuery && (
        <ReplyQueryModal
          query={replyQuery}
          onClose={() => setReplyQuery(null)}
          onReply={handleReply}
        />
      )}
    </div>
  );
};

export default QueriesManagement;