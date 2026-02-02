"use client";

import React, { useState, useEffect } from "react";
import { useDispatch } from 'react-redux';
import { useRouter } from 'next/navigation';
import { setBehalfMode } from '@/store/slices/behalfSlice';
import { clearCart } from '@/store/slices/cartSlice';
import { useIndependentServiceProviders } from "@/lib/hooks/useIndependentServiceProviders";
import { Search, Eye, CheckCircle2, XCircle, UserCog, Edit2, Trash2, ShieldCheck, DollarSign, ShoppingCart } from "lucide-react";
import {
  approveIndependentServiceProvider,
  updateIndependentServiceProvider,
  deleteIndependentServiceProvider
} from "@/lib/api/independentServiceProviderApi";
import toast from 'react-hot-toast';
import useDebounce from "@/lib/hooks/useDebounce";
import ConfirmApprovalModal from "../sales-agents/ConfirmApprovalModal";
import EditServiceProviderModal from "./EditServiceProviderModal";
import ViewServiceProviderModal from "./ViewServiceProviderModal";
import IndependentApprovalEditModal from "./IndependentApprovalEditModal";
import ConfirmDeleteModal from "../sales-agents/ConfirmDeleteModal";
import IndependentServiceProviderOrderHistory from "./IndependentServiceProviderOrderHistory";
import OrderDetails from "@/components/account/OrderDetails";
import AddISPSpecialPricingModal from "./AddISPSpecialPricingModal";
import AssignISPToAgentModal from "./AssignISPToAgentModal";

const IndependentServiceProvidersManagement = () => {
  const [currentPage, setCurrentPage] = useState(1);
  const [searchQuery, setSearchQuery] = useState("");
  const [approvalStatusFilter, setApprovalStatusFilter] = useState("all");
  const [statusFilter, setStatusFilter] = useState("all");

  const [viewProvider, setViewProvider] = useState(null);
  const [editProvider, setEditProvider] = useState(null);
  const [approvalEditProvider, setApprovalEditProvider] = useState(null);
  const [deleteProvider, setDeleteProvider] = useState(null);
  const [confirmApproval, setConfirmApproval] = useState(null); // { provider, type: 'approve' | 'disapprove' }
  const [selectedProviderForOrders, setSelectedProviderForOrders] = useState(null);
  const [selectedOrder, setSelectedOrder] = useState(null);
  const [addPricingProvider, setAddPricingProvider] = useState(null);
  const [assignAgentProvider, setAssignAgentProvider] = useState(null);

  const [isProcessing, setIsProcessing] = useState(false);
  const ITEMS_PER_PAGE = 10;

  const dispatch = useDispatch();
  const router = useRouter();

  const debouncedSearch = useDebounce(searchQuery, 500);

  useEffect(() => {
    setCurrentPage(1);
  }, [debouncedSearch, approvalStatusFilter, statusFilter]);

  const {
    data: providersData,
    isLoading,
    isError,
    refetch,
  } = useIndependentServiceProviders({
    page: currentPage,
    pageSize: ITEMS_PER_PAGE,
    search: debouncedSearch,
    approvalStatus: approvalStatusFilter,
    status: statusFilter,
  });

  const providers = providersData?.serviceProviders || [];
  const pagination = providersData?.pagination || null;
  const statistics = providersData?.statistics || null;

  const handleApprovalConfirm = async () => {
    if (!confirmApproval) return;
    setIsProcessing(true);
    try {
      const isApprove = confirmApproval.type === 'approve';
      await approveIndependentServiceProvider(confirmApproval.provider.id, isApprove);

      // Explicitly update status based on approval action
      const newStatus = isApprove ? 'active' : 'inactive';
      await updateIndependentServiceProvider(confirmApproval.provider.id, { status: newStatus });

      toast.success(`Service Provider ${isApprove ? 'approved' : 'disapproved'} successfully!`);
      setConfirmApproval(null);
      refetch();
    } catch (error) {
      toast.error(error.message || `Failed to ${confirmApproval.type} Service Provider`);
    } finally {
      setIsProcessing(false);
    }
  };

  const handleStatusChange = async (provider, newStatus) => {
    try {
      await updateIndependentServiceProvider(provider.id, { status: newStatus });
      toast.success(`Status updated to ${newStatus}!`);
      refetch();
    } catch (error) {
      toast.error(error.message || 'Failed to update status');
    }
  };

  const handleDelete = async () => {
    if (!deleteProvider) return;
    setIsProcessing(true);
    try {
      await deleteIndependentServiceProvider(deleteProvider.id);
      toast.success('Service Provider deleted successfully!');
      setDeleteProvider(null);
      refetch();
    } catch (error) {
      toast.error(error.message || 'Failed to delete Service Provider');
    } finally {
      setIsProcessing(false);
    }
  };

  const handlePlaceOrder = (provider) => {
    // Inject independent_service_provider flag and dispatch
    dispatch(clearCart());
    dispatch(setBehalfMode({
      ...provider,
      independent_service_provider: true
    }));
    toast.success(`Started order session for ${provider.first_name}`);
    router.push('/admin/shop');
  };

  const getApprovalBadge = (approvalStatus) => {
    switch (approvalStatus) {
      case 'approved':
        return <span className="px-3 py-1 bg-emerald-100 text-emerald-700 rounded-lg text-xs font-semibold tracking-wide">Approved</span>;
      case 'disapproved':
        return <span className="px-3 py-1 bg-rose-100 text-rose-700 rounded-lg text-xs font-semibold tracking-wide">Disapproved</span>;
      default:
        return <span className="px-3 py-1 bg-amber-100 text-amber-700 rounded-lg text-xs font-semibold tracking-wide">Pending</span>;
    }
  };

  const renderActionButtons = (provider) => {
    const status = provider.approval_status;

    if (status === 'pending') {
      return (
        <div className="flex items-center justify-end space-x-2">
          <button onClick={() => setViewProvider(provider)} className="p-1 hover:text-blue-600 text-gray-400 transition-colors" title="View Details"><Eye size={18} /></button>
          <button
            onClick={() => setConfirmApproval({ provider, type: 'approve' })}
            className="p-1.5 hover:bg-emerald-50 text-emerald-600 rounded-lg transition-colors"
            title="Approve"
          >
            <CheckCircle2 size={18} />
          </button>
          <button
            onClick={() => setConfirmApproval({ provider, type: 'disapprove' })}
            className="p-1.5 hover:bg-rose-50 text-rose-600 rounded-lg transition-colors"
            title="Disapprove"
          >
            <XCircle size={18} />
          </button>
        </div>
      );
    }

    if (status === 'approved') {
      return (
        <div className="flex items-center justify-end space-x-2">
          <button onClick={() => setSelectedProviderForOrders(provider)} className="p-1 hover:text-blue-600 text-gray-400 transition-colors" title="View details"><Eye size={18} /></button>
          <button onClick={() => handlePlaceOrder(provider)} className="p-1 hover:text-cyan-600 text-gray-400 transition-colors" title="Place Order"><ShoppingCart size={18} /></button>
          <button onClick={() => setAddPricingProvider(provider)} className="p-1 hover:text-green-600 text-gray-400 transition-colors" title="Add Special Pricing"><DollarSign size={18} /></button>
          <button onClick={() => setEditProvider(provider)} className="p-1 hover:text-amber-600 text-gray-400 transition-colors" title="Edit"><Edit2 size={18} /></button>
          <button onClick={() => setDeleteProvider(provider)} className="p-1 hover:text-rose-600 text-gray-400 transition-colors" title="Delete"><Trash2 size={18} /></button>
        </div>
      );
    }

    if (status === 'disapproved') {
      return (
        <div className="flex items-center justify-end space-x-2">
          <button onClick={() => setViewProvider(provider)} className="p-1 hover:text-blue-600 text-gray-400 transition-colors" title="View Details"><Eye size={18} /></button>
          <button
            onClick={() => setApprovalEditProvider(provider)}
            className="p-1 hover:text-amber-600 text-gray-400 transition-colors"
            title="Update Approval"
          >
            <Edit2 size={18} />
          </button>
        </div>
      );
    }
  };

  // If viewing order details
  if (selectedOrder) {
    return <OrderDetails order={selectedOrder} onBack={() => setSelectedOrder(null)} />;
  }

  // If viewing provider's orders
  if (selectedProviderForOrders) {
    return (
      <IndependentServiceProviderOrderHistory
        provider={selectedProviderForOrders}
        onBack={() => setSelectedProviderForOrders(null)}
        onViewOrder={(order) => setSelectedOrder(order)}
      />
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-bold text-slate-900">Independent Service Providers</h2>
      </div>

      {!isLoading && statistics && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 max-w-2xl">
          <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
            <h4 className="text-md font-medium text-slate-500">Total Service Providers</h4>
            <div className="mt-4 flex justify-between">
              <span className="text-4xl font-bold text-slate-900">{statistics.total_service_providers || 0}</span>
              <UserCog className="w-7 h-7 text-black" />
            </div>
          </div>
        </div>
      )}

      <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
        <div className="p-6 flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="flex flex-wrap items-center gap-3">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
              <input
                type="text"
                placeholder="Search providers..."
                className="pl-10 pr-4 py-2 bg-gray-50 border border-gray-300 text-gray-700 rounded-lg text-sm focus:outline-none w-full md:w-64"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </div>
            <select
              value={approvalStatusFilter}
              onChange={(e) => setApprovalStatusFilter(e.target.value)}
              className="pl-3 pr-8 py-2 bg-gray-50 border border-gray-100 rounded-lg text-sm cursor-pointer"
            >
              <option value="all">All Approval</option>
              <option value="pending">Pending</option>
              <option value="approved">Approved</option>
              <option value="disapproved">Disapproved</option>
            </select>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-slate-50/50 border-y border-gray-50">
                <th className="px-6 py-4 text-[13px] font-semibold text-gray-500 uppercase">ID</th>
                <th className="px-6 py-4 text-[13px] font-semibold text-gray-500 uppercase">Name</th>
                <th className="px-6 py-4 text-[13px] font-semibold text-gray-500 uppercase">Email</th>
                <th className="px-6 py-4 text-[13px] font-semibold text-gray-500 uppercase">Group</th>
                <th className="px-6 py-4 text-[13px] font-semibold text-gray-500 uppercase text-center">Approval</th>
                <th className="px-6 py-4 text-[13px] font-semibold text-gray-500 uppercase text-center">Status</th>
                <th className="px-6 py-4 text-[13px] font-semibold text-gray-500 uppercase text-center">Assigning</th>
                <th className="md:pl-20 py-4 text-[13px] font-semibold text-gray-500 uppercase  text-center">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {providers.map((provider) => (
                <tr key={provider.id} className="hover:bg-gray-50 transition-colors">
                  <td className="px-6 py-4 text-sm text-gray-500">{provider.id}</td>
                  <td className="px-6 py-4 font-medium text-slate-700">{provider.first_name} {provider.last_name}</td>
                  <td className="px-6 py-4 text-sm text-gray-500">{provider.email}</td>
                  {/* <td className="px-6 py-4 text-sm text-gray-500">{provider.npin}</td> */}
                  <td className="px-6 py-4 text-sm text-gray-500">{provider.group}</td>
                  <td className="px-6 py-4 text-center">{getApprovalBadge(provider.approval_status)}</td>
               
                  <td className="px-6 py-4 text-center">
                    {provider.approval_status === 'approved' ? (
                      <select
                        value={provider.status}
                        onChange={(e) => handleStatusChange(provider, e.target.value)}
                        className="px-2 py-1 border rounded text-xs cursor-pointer"
                      >
                        <option value="active">Active</option>
                        <option value="inactive">Inactive</option>
                      </select>
                    ) : (
                      <span className="text-xs text-gray-400 capitalize">{provider.status}</span>
                    )}
                  </td>
                     <td className="px-6 py-4 text-center">
                    {provider.approval_status === 'approved' && (
                      <button
                        onClick={() => setAssignAgentProvider(provider)}
                        className="px-3 py-2 bg-blue-950 text-white rounded-md text-xs font-semibold hover:bg-blue-900 hover:cursor-pointer transition-colors"
                      >
                        <img  src="/assets/assign.png" alt="arrow-right" className="inline-block h-4 pr-1 " />  Assign to
                      </button>
                    )}
                  </td>
                  <td className="px-6 py-4 text-right">
                    {renderActionButtons(provider)}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Modals */}
      {viewProvider && <ViewServiceProviderModal provider={viewProvider} onClose={() => setViewProvider(null)} />}
      {editProvider && <EditServiceProviderModal provider={editProvider} onClose={() => setEditProvider(null)} onSuccess={refetch} />}
      {approvalEditProvider && (
        <IndependentApprovalEditModal
          provider={approvalEditProvider}
          onClose={() => setApprovalEditProvider(null)}
          onSuccess={refetch}
        />
      )}
      {confirmApproval && (
        <ConfirmApprovalModal
          isOpen={!!confirmApproval}
          onClose={() => setConfirmApproval(null)}
          onConfirm={handleApprovalConfirm}
          agentName={`${confirmApproval.provider.first_name} ${confirmApproval.provider.last_name}`}
          actionType={confirmApproval.type}
          isProcessing={isProcessing}
        />
      )}
      {deleteProvider && (
        <ConfirmDeleteModal
          isOpen={!!deleteProvider}
          onClose={() => setDeleteProvider(null)}
          onConfirm={handleDelete}
          agentName={`${deleteProvider.first_name} ${deleteProvider.last_name}`}
          isDeleting={isProcessing}
        />
      )}
      {addPricingProvider && (
        <AddISPSpecialPricingModal
          provider={addPricingProvider}
          onClose={() => setAddPricingProvider(null)}
          onSuccess={refetch}
        />
      )}
      {assignAgentProvider && (
        <AssignISPToAgentModal
          provider={assignAgentProvider}
          onClose={() => setAssignAgentProvider(null)}
          onSuccess={refetch}
        />
      )}
    </div>
  );
};

export default IndependentServiceProvidersManagement;
