"use client";

import React, { useState } from 'react';
import { useServiceProviders, useDeleteServiceProvider } from '@/lib/hooks/useServiceProviders';
import { Search, Eye, Edit2, Trash2, Filter, CheckCircle2, XCircle } from 'lucide-react';
import { approveServiceProvider, disapproveServiceProvider, updateServiceProviderStatus } from '@/lib/api/serviceProviderApi';
import toast from 'react-hot-toast';
import ServiceProviderDetailModal from './ServiceProviderDetailModal';
import EditServiceProviderModal from './EditServiceProviderModal';

// Loading Spinner Component
const LoadingSpinner = () => (
    <div className="flex items-center justify-center py-20">
        <svg className="animate-spin h-10 w-10 text-blue-900" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
        </svg>
    </div>
);

// Confirmation Modal for Approval Actions
const ConfirmApprovalModal = ({ isOpen, onClose, onConfirm, providerName, actionType, isProcessing }) => {
    if (!isOpen) return null;

    const isApprove = actionType === 'approve';

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm">
            <div className="bg-white rounded-2xl shadow-2xl max-w-md w-full mx-4 overflow-hidden">
                <div className="px-6 bg-gray-50 py-4">
                    <h3 className="text-xl font-bold text-gray-900">
                        {isApprove ? 'Approve' : 'Disapprove'} Service Provider
                    </h3>
                </div>

                <div className="p-6">
                    <div className="flex items-start gap-4">
                        <div className="flex-shrink-0">
                            <div className={`w-12 h-12 rounded-full flex items-center justify-center ${isApprove ? 'bg-green-100' : 'bg-red-100'}`}>
                                {isApprove ? (
                                    <CheckCircle2 className="text-green-600" size={24} />
                                ) : (
                                    <XCircle className="text-red-600" size={24} />
                                )}
                            </div>
                        </div>
                        <div className="flex-1">
                            <p className="text-gray-900 font-medium mb-2">
                                Are you sure you want to {isApprove ? 'approve' : 'disapprove'} <span className="font-bold">{providerName}</span>?
                            </p>
                            <p className="text-gray-500 text-sm">
                                {isApprove
                                    ? 'This will activate the service provider and allow them to access the system.'
                                    : 'This will set the service provider status to pending and restrict their access.'}
                            </p>
                        </div>
                    </div>
                </div>

                <div className="px-6 py-4 flex gap-3 justify-end">
                    <button
                        onClick={onClose}
                        disabled={isProcessing}
                        className="px-5 py-2.5 rounded-lg border border-gray-300 text-gray-700 font-medium text-sm hover:bg-gray-100 transition-colors disabled:opacity-50"
                    >
                        Cancel
                    </button>
                    <button
                        onClick={onConfirm}
                        disabled={isProcessing}
                        className={`px-5 py-2.5 rounded-lg text-white font-medium text-sm transition-colors disabled:opacity-50 flex items-center gap-2 ${isApprove ? 'bg-green-600 hover:bg-green-700' : 'bg-red-600 hover:bg-red-700'
                            }`}
                    >
                        {isProcessing ? 'Processing...' : (isApprove ? 'Approve' : 'Disapprove')}
                    </button>
                </div>
            </div>
        </div>
    );
};

// Delete Confirmation Modal
const DeleteConfirmationModal = ({ isOpen, onClose, onConfirm, providerName, isDeleting }) => {
    if (!isOpen) return null;

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm">
            <div className="bg-white rounded-2xl shadow-2xl max-w-xl w-full mx-4 overflow-hidden">
                <div className="px-6 bg-gray-50 py-4">
                    <h3 className="text-xl font-bold text-gray-900">Confirm Deletion</h3>
                </div>

                <div className="p-6">
                    <div className="flex items-start gap-4">
                        <div className="flex-shrink-0">
                            <div className="w-12 h-12 rounded-full bg-red-100 flex items-center justify-center">
                                <Trash2 className="text-red-600" size={24} />
                            </div>
                        </div>
                        <div className="flex-1">
                            <p className="text-gray-900 font-medium mb-2">
                                Are you sure you want to delete <span className="font-bold">{providerName}</span>?
                            </p>
                            <p className="text-gray-500 text-sm">
                                This action cannot be undone. All data associated with this service provider will be permanently removed.
                            </p>
                        </div>
                    </div>
                </div>

                <div className="px-6 py-4 flex gap-3 justify-end">
                    <button
                        onClick={onClose}
                        disabled={isDeleting}
                        className="px-5 py-2.5 rounded-lg border border-gray-300 text-gray-700 font-medium text-sm hover:bg-gray-100 transition-colors disabled:opacity-50"
                    >
                        Cancel
                    </button>
                    <button
                        onClick={onConfirm}
                        disabled={isDeleting}
                        className="px-5 py-2.5 rounded-lg bg-red-600 text-white font-medium text-sm hover:bg-red-700 transition-colors disabled:opacity-50 flex items-center gap-2"
                    >
                        {isDeleting ? 'Deleting...' : 'Delete'}
                    </button>
                </div>
            </div>
        </div>
    );
};

const SalesAgentServiceProviders = ({ agent, onViewProvider }) => {
    const [searchQuery, setSearchQuery] = useState('');
    const [deleteModal, setDeleteModal] = useState({ isOpen: false, provider: null });
    const [confirmApproval, setConfirmApproval] = useState(null); // { provider, type: 'approve' | 'disapprove' }
    const [isProcessingApproval, setIsProcessingApproval] = useState(false);
    const [detailModal, setDetailModal] = useState({ isOpen: false, provider: null });
    const [editModal, setEditModal] = useState({ isOpen: false, provider: null });

    // Fetch service providers for this sales agent
    const { data, isLoading, error, refetch } = useServiceProviders(agent.id);
    const providers = Array.isArray(data) ? data : (data?.data || data?.providers || []);

    const deleteMutation = useDeleteServiceProvider();

    // Filter providers by search query
    const filteredProviders = providers.filter(provider => {
        if (!searchQuery) return true;
        const query = searchQuery.toLowerCase();
        return (
            provider.first_name?.toLowerCase().includes(query) ||
            provider.last_name?.toLowerCase().includes(query) ||
            provider.email?.toLowerCase().includes(query) ||
            provider.phone?.toLowerCase().includes(query)
        );
    });

    // Format date
    const formatDate = (dateString) => {
        if (!dateString) return 'N/A';
        return new Date(dateString).toLocaleDateString('en-US', {
            year: 'numeric',
            month: 'short',
            day: 'numeric',
            hour: '2-digit',
            minute: '2-digit'
        });
    };

    // Get approval status badge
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

    // Handle approval confirmation
    const handleApprovalConfirm = async () => {
        if (!confirmApproval) return;

        setIsProcessingApproval(true);
        try {
            const isApprove = confirmApproval.type === 'approve';
            if (isApprove) {
                await approveServiceProvider(agent.id, confirmApproval.provider.id);
            } else {
                await disapproveServiceProvider(agent.id, confirmApproval.provider.id);
            }
            toast.success(`Service provider ${isApprove ? 'approved' : 'disapproved'} successfully!`);
            setConfirmApproval(null);
            refetch();
        } catch (error) {
            toast.error(error?.message || `Failed to ${confirmApproval.type} service provider`);
        } finally {
            setIsProcessingApproval(false);
        }
    };

    // Handle status change (active/inactive)
    const handleStatusChange = async (provider, newStatus) => {
        try {
            await updateServiceProviderStatus(agent.id, provider.id, newStatus);
            toast.success(`Status updated to ${newStatus}!`);
            refetch();
        } catch (error) {
            toast.error(error?.message || 'Failed to update status');
        }
    };

    // Render status column
    const renderStatusColumn = (provider) => {
        if (provider.approval_status === 'approved') {
            return (
                <select
                    value={provider.status || 'active'}
                    onChange={(e) => handleStatusChange(provider, e.target.value)}
                    onClick={(e) => e.stopPropagation()}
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

    // Render action buttons based on approval status
    const renderActionButtons = (provider) => {
        if (provider.approval_status === 'pending') {
            return (
                <div className="flex items-center justify-center gap-2">
                    <button
                        onClick={(e) => {
                            e.stopPropagation();
                            setDetailModal({ isOpen: true, provider });
                        }}
                        className="p-1.5 text-gray-400 hover:text-blue-600 transition-all duration-200 hover:scale-110"
                        title="View Details"
                    >
                        <Eye size={18} />
                    </button>
                    <button
                        onClick={(e) => {
                            e.stopPropagation();
                            setConfirmApproval({ provider, type: 'approve' });
                        }}
                        className="p-1.5 hover:bg-emerald-50 text-emerald-600 rounded transition-colors"
                        title="Approve"
                    >
                        <CheckCircle2 size={18} />
                    </button>
                    <button
                        onClick={(e) => {
                            e.stopPropagation();
                            setConfirmApproval({ provider, type: 'disapprove' });
                        }}
                        className="p-1.5 hover:bg-red-50 text-red-600 rounded transition-colors"
                        title="Disapprove"
                    >
                        <XCircle size={18} />
                    </button>
                </div>
            );
        } else if (provider.approval_status === 'approved') {
            return (
                <div className="flex items-center justify-center gap-2">
                    <button
                        onClick={(e) => {
                            e.stopPropagation();
                            // For approved providers, show order history
                            onViewProvider(provider);
                        }}
                        className="p-1.5 text-gray-400 hover:text-blue-600 transition-all duration-200 hover:scale-110"
                        title="View Order History"
                    >
                        <Eye size={18} />
                    </button>
                    <button
                        onClick={(e) => {
                            e.stopPropagation();
                            setEditModal({ isOpen: true, provider });
                        }}
                        className="p-1.5 text-gray-400 hover:text-amber-600 transition-all duration-200 hover:scale-110"
                        title="Edit"
                    >
                        <Edit2 size={18} />
                    </button>
                    <button
                        onClick={(e) => {
                            e.stopPropagation();
                            setDeleteModal({ isOpen: true, provider });
                        }}
                        className="p-1.5 text-gray-400 hover:text-red-600 transition-all duration-200 hover:scale-110"
                        title="Delete"
                    >
                        <Trash2 size={18} />
                    </button>
                </div>
            );
        } else if (provider.approval_status === 'disapproved') {
            return (
                <div className="flex items-center justify-center gap-2">
                    <button
                        onClick={(e) => {
                            e.stopPropagation();
                            setDetailModal({ isOpen: true, provider });
                        }}
                        className="p-1.5 text-gray-400 hover:text-blue-600 transition-all duration-200 hover:scale-110"
                        title="View Details"
                    >
                        <Eye size={18} />
                    </button>
                    <button
                        onClick={(e) => {
                            e.stopPropagation();
                            setConfirmApproval({ provider, type: 'approve' });
                        }}
                        className="p-1.5 text-gray-400 hover:text-amber-600 transition-all duration-200 hover:scale-110"
                        title="Re-approve"
                    >
                        <Edit2 size={18} />
                    </button>
                </div>
            );
        }
    };

    // Handle delete
    const confirmDelete = async () => {
        if (!deleteModal.provider) return;

        try {
            await deleteMutation.mutateAsync({
                salesAgentId: agent.id,
                providerId: deleteModal.provider.id
            });
            toast.success('Service provider deleted successfully!');
            setDeleteModal({ isOpen: false, provider: null });
            refetch();
        } catch (error) {
            toast.error(error?.message || 'Failed to delete service provider');
        }
    };

    return (
        <div className="space-y-6 animate-fadeIn">
            {/* Search and Filter */}
            <div className="flex items-center justify-between gap-4">
                <div className="relative flex-1 max-w-md">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
                    <input
                        type="text"
                        placeholder="Search"
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        className="w-full pl-10 pr-4 py-2 bg-white border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/20"
                    />
                </div>
                <button className="px-4 py-2 border border-gray-300 rounded-lg text-sm font-medium text-gray-700 hover:bg-gray-50 flex items-center gap-2">
                    <Filter size={16} />
                    Filter
                </button>
            </div>

            {/* Error State */}
            {error && (
                <div className="bg-red-50 border border-red-200 text-red-700 px-6 py-4 rounded-lg">
                    <p className="font-medium">Error loading service providers</p>
                    <p className="text-sm mt-1">{error?.message || 'Something went wrong'}</p>
                </div>
            )}

            {/* Loading State */}
            {isLoading && <LoadingSpinner />}

            {/* Service Providers Table */}
            {!isLoading && filteredProviders.length > 0 && (
                <div className="overflow-x-auto border border-gray-200 rounded-lg">
                    <table className="w-full border-collapse">
                        <thead>
                            <tr className="bg-gray-50 border-b border-gray-200">
                                <th className="text-left py-3 px-4 text-xs font-semibold text-gray-700 uppercase">No.</th>
                                <th className="text-left py-3 px-4 text-xs font-semibold text-gray-700 uppercase">Provider Name</th>
                                <th className="text-left py-3 px-4 text-xs font-semibold text-gray-700 uppercase">Phone Number</th>
                                <th className="text-left py-3 px-4 text-xs font-semibold text-gray-700 uppercase">Created on</th>
                                <th className="text-center py-3 px-4 text-xs font-semibold text-gray-700 uppercase">Admin Approval</th>
                                <th className="text-center py-3 px-4 text-xs font-semibold text-gray-700 uppercase">Status</th>
                                <th className="text-center py-3 px-4 text-xs font-semibold text-gray-700 uppercase">Action</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-gray-100">
                            {filteredProviders.map((provider, index) => (
                                <tr key={provider.id} className="hover:bg-gray-50 transition-all duration-150">
                                    <td className="py-4 px-4 text-sm text-gray-900">{index + 1}</td>
                                    <td className="py-4 px-4">
                                        <div>
                                            <div className="text-sm font-medium text-gray-900">
                                                {provider.first_name} {provider.last_name}
                                            </div>
                                            <div className="text-xs text-gray-500">{provider.email}</div>
                                        </div>
                                    </td>
                                    <td className="py-4 px-4 text-sm text-gray-600">{provider.phone}</td>
                                    <td className="py-4 px-4 text-sm text-gray-600">
                                        {formatDate(provider.created_at)}
                                    </td>
                                    <td className="py-4 px-4">
                                        <div className="flex justify-center">
                                            {getApprovalBadge(provider.approval_status)}
                                        </div>
                                    </td>
                                    <td className="py-4 px-4">
                                        <div className="flex justify-center">
                                            {renderStatusColumn(provider)}
                                        </div>
                                    </td>
                                    <td className="py-4 px-4">
                                        {renderActionButtons(provider)}
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            )}

            {/* Empty State */}
            {!isLoading && filteredProviders.length === 0 && (
                <div className="text-center py-20">
                    <div className="w-24 h-24 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-6">
                        <svg xmlns="http://www.w3.org/2000/svg" width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="text-gray-400">
                            <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
                            <circle cx="9" cy="7" r="4" />
                            <path d="M23 21v-2a4 4 0 0 0-3-3.87" />
                            <path d="M16 3.13a4 4 0 0 1 0 7.75" />
                        </svg>
                    </div>
                    <h3 className="text-xl font-bold text-gray-900 mb-2">No service providers found</h3>
                    <p className="text-gray-500">
                        {searchQuery ? `No providers matching "${searchQuery}"` : 'This distributor has not added any service providers yet.'}
                    </p>
                </div>
            )}

            {/* Delete Confirmation Modal */}
            <DeleteConfirmationModal
                isOpen={deleteModal.isOpen}
                onClose={() => setDeleteModal({ isOpen: false, provider: null })}
                onConfirm={confirmDelete}
                providerName={deleteModal.provider ? `${deleteModal.provider.first_name} ${deleteModal.provider.last_name}` : ''}
                isDeleting={deleteMutation.isPending}
            />

            {/* Approval Confirmation Modal */}
            {confirmApproval && (
                <ConfirmApprovalModal
                    isOpen={!!confirmApproval}
                    onClose={() => setConfirmApproval(null)}
                    onConfirm={handleApprovalConfirm}
                    providerName={`${confirmApproval.provider.first_name} ${confirmApproval.provider.last_name}`}
                    actionType={confirmApproval.type}
                    isProcessing={isProcessingApproval}
                />
            )}

            {/* Service Provider Detail Modal */}
            <ServiceProviderDetailModal
                isOpen={detailModal.isOpen}
                onClose={() => setDetailModal({ isOpen: false, provider: null })}
                provider={detailModal.provider}
            />

            {/* Edit Service Provider Modal */}
            <EditServiceProviderModal
                isOpen={editModal.isOpen}
                onClose={() => setEditModal({ isOpen: false, provider: null })}
                provider={editModal.provider}
                salesAgentId={agent.id}
                onSuccess={refetch}
            />
        </div>
    );
};

export default SalesAgentServiceProviders;
