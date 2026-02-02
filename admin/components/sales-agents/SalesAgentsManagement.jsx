"use client";

import React, { useState, useEffect } from "react";
import { useSalesAgents } from "@/lib/hooks/useSalesAgents";
import { Search, Eye, CheckCircle2, XCircle, UserCog, Edit2, Trash2 } from "lucide-react";
import { approveSalesAgent, updateSalesAgent, deleteSalesAgent } from "@/lib/api/salesAgentApi";
import toast from 'react-hot-toast';
import useDebounce from "@/lib/hooks/useDebounce";
import EditAgentModal from "./EditAgentModal";
import ApprovalEditModal from "./ApprovalEditModal";
import ConfirmDeleteModal from "./ConfirmDeleteModal";
import ViewAgentModal from "./ViewAgentModal";
import SalesAgentDetailView from "./SalesAgentDetailView";
import ConfirmApprovalModal from "./ConfirmApprovalModal";

const SalesAgentsManagement = () => {
  const [currentPage, setCurrentPage] = useState(1);
  const [searchQuery, setSearchQuery] = useState("");
  const [approvalStatusFilter, setApprovalStatusFilter] = useState("all");
  const [statusFilter, setStatusFilter] = useState("all");
  const [editAgent, setEditAgent] = useState(null);
  const [approvalAgent, setApprovalAgent] = useState(null);
  const [deleteAgent, setDeleteAgent] = useState(null);
  const [isDeleting, setIsDeleting] = useState(false);
  const [confirmApproval, setConfirmApproval] = useState(null); // { agent, type: 'approve' | 'disapprove' }
  const [isProcessingApproval, setIsProcessingApproval] = useState(false);
  const [currentView, setCurrentView] = useState('list'); // 'list' or 'detail'
  const [selectedAgent, setSelectedAgent] = useState(null);
  const [viewAgent, setViewAgent] = useState(null); // For simple view modal (pending/disapproved)

  const ITEMS_PER_PAGE = 10;

  // Debounce search query for API calls
  const debouncedSearch = useDebounce(searchQuery, 500);

  // Reset to page 1 when filters change
  useEffect(() => {
    setCurrentPage(1);
  }, [debouncedSearch, approvalStatusFilter, statusFilter]);

  // Fetch sales agents from API with filters
  const {
    data: agentsData,
    isLoading,
    isError,
    refetch,
  } = useSalesAgents({
    page: currentPage,
    pageSize: ITEMS_PER_PAGE,
    search: debouncedSearch,
    approvalStatus: approvalStatusFilter,
    status: statusFilter,
  });

  const agents = agentsData?.agents || [];
  const pagination = agentsData?.pagination || null;
  const statistics = agentsData?.statistics || null;

  // Action handlers
  const handleView = (agent) => {
    if (agent.approval_status === 'approved') {
      // Show full detail view with orders and service providers
      setSelectedAgent(agent);
      setCurrentView('detail');
    } else {
      // Show simple modal for pending/disapproved
      setViewAgent(agent);
    }
  };

  const handleBackToList = () => {
    setCurrentView('list');
    setSelectedAgent(null);
  };

  const handleEdit = (agent) => {
    setEditAgent(agent);
  };

  const handleApprovalEdit = (agent) => {
    setApprovalAgent(agent);
  };

  const handleApprovalConfirm = async () => {
    if (!confirmApproval) return;

    setIsProcessingApproval(true);
    try {
      const isApprove = confirmApproval.type === 'approve';
      await approveSalesAgent(confirmApproval.agent.id, isApprove);
      toast.success(`Distributor ${isApprove ? 'approved' : 'disapproved'} successfully!`);
      setConfirmApproval(null);
      refetch();
    } catch (error) {
      toast.error(error.message || `Failed to ${confirmApproval.type} Distributor`);
    } finally {
      setIsProcessingApproval(false);
    }
  };

  const handleStatusChange = async (agent, newStatus) => {
    try {
      await updateSalesAgent(agent.id, { status: newStatus });
      toast.success(`Status updated to ${newStatus}!`);
      refetch();
    } catch (error) {
      toast.error(error.message || 'Failed to update status');
    }
  };

  const handleDelete = async () => {
    if (!deleteAgent) return;

    setIsDeleting(true);
    try {
      await deleteSalesAgent(deleteAgent.id);
      toast.success('Distributor deleted successfully!');
      setDeleteAgent(null);
      refetch();
    } catch (error) {
      toast.error(error.message || 'Failed to delete Distributor');
    } finally {
      setIsDeleting(false);
    }
  };

  const handlePageChange = (page) => {
    setCurrentPage(page);
  };

  // Helper function to get approval status badge
  const getApprovalBadge = (approvalStatus) => {
    switch (approvalStatus) {
      case 'approved':
        return (
          <span className="px-3 py-1 bg-emerald-100 text-emerald-700 rounded-lg text-xs font-semibold">
            Approved
          </span>
        );
      case 'disapproved':
        return (
          <span className="px-3 py-1 bg-red-100 text-red-700 rounded-lg text-xs font-semibold">
            Disapproved
          </span>
        );
      default:
        return (
          <span className="px-3 py-1 bg-amber-100 text-amber-700 rounded-lg text-xs font-semibold">
            Pending
          </span>
        );
    }
  };

  // Helper function to render status column
  const renderStatusColumn = (agent) => {
    if (agent.approval_status === 'approved') {
      return (
        <select
          value={agent.status}
          onChange={(e) => handleStatusChange(agent, e.target.value)}
          className="px-3 py-1 border border-slate-200 rounded-lg text-xs font-semibold text-gray-900 focus:outline-none focus:ring-2 focus:ring-slate-200 cursor-pointer"
        >
          <option value="active">Active</option>
          <option value="inactive">Inactive</option>
        </select>
      );
    } else {
      return (
        <span className="px-3 py-1 bg-slate-100 text-slate-600 rounded-lg text-xs font-semibold">
          Pending
        </span>
      );
    }
  };

  // Helper function to render action buttons
  const renderActionButtons = (agent) => {
    if (agent.approval_status === 'pending') {
      return (
        <div className="flex items-center justify-end space-x-2">
          <button
            type="button"
            onClick={() => handleView(agent)}
            className="p-1 hover:text-blue-600 text-gray-400 transition-colors"
            title="View Details"
          >
            <Eye size={18} />
          </button>
          <button
            type="button"
            onClick={() => setConfirmApproval({ agent, type: 'approve' })}
            className="p-1.5 hover:bg-emerald-50 text-emerald-600 rounded transition-colors"
            title="Approve"
          >
            <CheckCircle2 size={18} />
          </button>
          <button
            type="button"
            onClick={() => setConfirmApproval({ agent, type: 'disapprove' })}
            className="p-1.5 hover:bg-red-50 text-red-600 rounded transition-colors"
            title="Disapprove"
          >
            <XCircle size={18} />
          </button>
        </div>
      );
    } else if (agent.approval_status === 'approved') {
      return (
        <div className="flex items-center justify-end space-x-2 text-gray-400">
          <button
            type="button"
            onClick={() => handleView(agent)}
            className="p-1 hover:text-blue-600 transition-colors"
            title="View Details"
          >
            <Eye size={18} />
          </button>
          <button
            type="button"
            onClick={() => handleEdit(agent)}
            className="p-1 hover:text-amber-600 transition-colors"
            title="Edit Agent"
          >
            <Edit2 size={18} />
          </button>
          <button
            type="button"
            onClick={() => setDeleteAgent(agent)}
            className="p-1 hover:text-red-600 transition-colors"
            title="Delete"
          >
            <Trash2 size={18} />
          </button>
        </div>
      );
    } else if (agent.approval_status === 'disapproved') {
      return (
        <div className="flex items-center justify-end space-x-2 text-gray-400">
          <button
            type="button"
            onClick={() => handleView(agent)}
            className="p-1 hover:text-blue-600 transition-colors"
            title="View Details"
          >
            <Eye size={18} />
          </button>
          <button
            type="button"
            onClick={() => handleApprovalEdit(agent)}
            className="p-1 hover:text-amber-600 transition-colors"
            title="Edit Approval"
          >
            <Edit2 size={18} />
          </button>
        </div>
      );
    }
  };

  // If viewing detail view
  if (currentView === 'detail' && selectedAgent) {
    return <SalesAgentDetailView agent={selectedAgent} onBack={handleBackToList} />;
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-bold text-slate-900">
          Distributor Management
        </h2>
      </div>

      {/* Statistics Cards */}
      {!isLoading && statistics && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 max-w-2xl">
          <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
            <h4 className="text-md font-medium  text-slate-500">
              Total Distributors
            </h4>
            <h4 className="text-sm  text-slate-500">
              Till the day
            </h4>
            <div className="mt-4 flex justify-between">
              <span className="text-4xl font-bold  text-slate-900">
                {statistics.total_sales_agents || 0}
              </span>
              <UserCog className="w-7 h-7 text-black" />
            </div>
            <div className="flex">
              <span className="text-sm  text-slate-900">
                Previous 7 days
              </span>
              <span className="text-sm px-1   text-blue-500">
                {" "}  {"("} {statistics.recent_sales_agents_last_7_days || 0}  {")"}
              </span>
            </div>
          </div>
          {/* <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
            <h4 className="text-sm font-bold text-slate-500"></h4>
            <div className="mt-4">
            </div>
          </div> */}
        </div>
      )}

      {/* Loading State */}
      {isLoading && (
        <div className="bg-white rounded-xl border border-slate-200 p-12 text-center">
          <p className="text-slate-500">Loading Distributors...</p>
        </div>
      )}

      {/* Error State */}
      {isError && (
        <div className="bg-white rounded-xl border border-slate-200 p-12 text-center">
          <p className="text-red-500">
            Failed to load Distributors. Please try again.
          </p>
        </div>
      )}

      {/* Sales Agents Table */}
      {!isLoading && !isError && (
        <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
          <div className="p-6 flex flex-col md:flex-row md:items-center justify-between gap-4">
            <h3 className="text-xl font-bold text-slate-800">
              Distributor Listing
            </h3>

            {/* Filters Row */}
            <div className="flex flex-wrap items-center gap-3">
              {/* Search */}
              <div className="relative">
                <Search
                  className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
                  size={18}
                />
                <input
                  type="text"
                  placeholder="Search distributor..."
                  className="pl-10 pr-4 py-2 bg-gray-50 border border-gray-300 text-gray-700 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-slate-200 w-full md:w-48"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                />
              </div>

              {/* Approval Status Filter */}
              <div className="relative">
                <select
                  value={approvalStatusFilter}
                  onChange={(e) => setApprovalStatusFilter(e.target.value)}
                  className="appearance-none pl-3 pr-8 py-2 bg-gray-50 border border-gray-100 rounded-lg text-sm text-gray-900 focus:outline-none focus:ring-2 focus:ring-slate-200 cursor-pointer"
                >
                  <option value="all">All Approval</option>
                  <option value="pending">Pending</option>
                  <option value="approved">Approved</option>
                  <option value="disapproved">Disapproved</option>
                </select>
                <div className="absolute right-2 top-1/2 -translate-y-1/2 pointer-events-none text-gray-500">
                  <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="m6 9 6 6 6-6" />
                  </svg>
                </div>
              </div>

              {/* Status Filter */}
              <div className="relative">
                <select
                  value={statusFilter}
                  onChange={(e) => setStatusFilter(e.target.value)}
                  className="appearance-none pl-3 pr-8 py-2 bg-gray-50 border border-gray-100 rounded-lg text-sm text-gray-900 focus:outline-none focus:ring-2 focus:ring-slate-200 cursor-pointer"
                >
                  <option value="all">All Status</option>
                  <option value="pending">Pending</option>
                  <option value="active">Active</option>
                  <option value="inactive">Inactive</option>
                </select>
                <div className="absolute right-2 top-1/2 -translate-y-1/2 pointer-events-none text-gray-500">
                  <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="m6 9 6 6 6-6" />
                  </svg>
                </div>
              </div>
            </div>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-slate-50/50 border-y border-gray-50">
                  <th className="px-6 py-4 text-[13px] font-semibold text-gray-500 uppercase tracking-wider">
                    ID
                  </th>
                  <th className="px-6 py-4 text-[13px] font-semibold text-gray-500 uppercase tracking-wider">
                    Name
                  </th>
                  <th className="px-6 py-4 text-[13px] font-semibold text-gray-500 uppercase tracking-wider">
                    Email
                  </th>
                  <th className="px-6 py-4 text-[13px] font-semibold text-gray-500 uppercase tracking-wider">
                    Phone
                  </th>
                  <th className="px-6 py-4 text-[13px] font-semibold text-gray-500 uppercase tracking-wider text-center">
                    Service Providers
                  </th>
                  <th className="px-6 py-4 text-[13px] font-semibold text-gray-500 uppercase tracking-wider text-center">
                    Admin Approval
                  </th>
                  <th className="px-6 py-4 text-[13px] font-semibold text-gray-500 uppercase tracking-wider text-center">
                    Status
                  </th>
                  <th className="px-6 py-4 text-[13px] font-semibold text-gray-500 uppercase tracking-wider text-right">
                    Action
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {agents.length === 0 ? (
                  <tr>
                    <td
                      colSpan="8"
                      className="px-6 py-20 text-center text-gray-400 italic"
                    >
                      {searchQuery || approvalStatusFilter !== 'all' || statusFilter !== 'all'
                        ? 'No distributors found matching your filters.'
                        : 'No distributors found.'}
                    </td>
                  </tr>
                ) : (
                  agents.map((agent) => (
                    <tr
                      key={agent.id}
                      onClick={() => handleView(agent)}
                      className="cursor-pointer hover:bg-gray-50 transition-colors"
                    >
                      <td className="px-6 py-4 text-sm text-gray-500">
                        {agent.id}
                      </td>
                      <td className="px-6 py-4">
                        <span className="text-sm font-medium text-slate-700">
                          {agent.first_name} {agent.last_name}
                        </span>
                      </td>
                      <td className="px-6 py-4 text-sm text-gray-500">
                        {agent.email}
                      </td>
                      <td className="px-6 py-4 text-sm text-gray-500">
                        {agent.phone}
                      </td>
                      <td className="px-6 py-4 text-sm text-gray-500 text-center">
                        {agent.service_providers_count || 0}
                      </td>
                      <td className="px-6 py-4">
                        <div className="flex justify-center">
                          {getApprovalBadge(agent.approval_status)}
                        </div>
                      </td>
                      <td className="px-6 py-4" onClick={(e) => e.stopPropagation()}>
                        <div className="flex justify-center">
                          {renderStatusColumn(agent)}
                        </div>
                      </td>
                      <td className="px-6 py-4 text-right" onClick={(e) => e.stopPropagation()}>
                        {renderActionButtons(agent)}
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>

          {/* Pagination */}
          {pagination && pagination.totalPages > 1 && (
            <div className="border-t border-slate-200 px-6 py-4 flex items-center justify-between">
              <div className="text-sm text-slate-600">
                Showing page {pagination.currentPage} of {pagination.totalPages}
              </div>
              <div className="flex items-center gap-2">
                <button
                  onClick={() => handlePageChange(currentPage - 1)}
                  disabled={!pagination.hasPrevious}
                  className="px-3 py-1.5 border border-slate-200 rounded text-sm font-medium text-slate-600 hover:bg-slate-50 disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  Previous
                </button>
                <span className="px-3 py-1.5 text-sm text-slate-600">
                  Page {currentPage} of {pagination.totalPages}
                </span>
                <button
                  onClick={() => handlePageChange(currentPage + 1)}
                  disabled={!pagination.hasNext}
                  className="px-3 py-1.5 border border-slate-200 rounded text-sm font-medium text-slate-600 hover:bg-slate-50 disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  Next
                </button>
              </div>
            </div>
          )}
        </div>
      )}


      {/* Edit Agent Modal */}
      {editAgent && (
        <EditAgentModal
          agent={editAgent}
          onClose={() => setEditAgent(null)}
          onSuccess={refetch}
        />
      )}

      {/* Approval Edit Modal */}
      {approvalAgent && (
        <ApprovalEditModal
          agent={approvalAgent}
          onClose={() => setApprovalAgent(null)}
          onSuccess={refetch}
        />
      )}

      {/* Delete Confirmation Modal */}
      {deleteAgent && (
        <ConfirmDeleteModal
          isOpen={!!deleteAgent}
          onClose={() => setDeleteAgent(null)}
          onConfirm={handleDelete}
          agentName={`${deleteAgent.first_name} ${deleteAgent.last_name}`}
          isDeleting={isDeleting}
        />
      )}

      {/* Approval Confirmation Modal */}
      {confirmApproval && (
        <ConfirmApprovalModal
          isOpen={!!confirmApproval}
          onClose={() => setConfirmApproval(null)}
          onConfirm={handleApprovalConfirm}
          agentName={`${confirmApproval.agent.first_name} ${confirmApproval.agent.last_name}`}
          actionType={confirmApproval.type}
          isProcessing={isProcessingApproval}
        />
      )}
      {/* View Agent Modal (for pending/disapproved) */}
      {viewAgent && (
        <ViewAgentModal
          agent={viewAgent}
          onClose={() => setViewAgent(null)}
        />
      )}
    </div>
  );
};

export default SalesAgentsManagement;
