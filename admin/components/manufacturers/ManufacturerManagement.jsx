"use client";

import React, { useState } from 'react';
import { useManufacturers, useUpdateManufacturerStatus } from '@/lib/hooks/useManufacturers';
import { Search, Eye, Plus, Factory, ListFilter } from 'lucide-react';
import toast from 'react-hot-toast';
import AddManufacturerModal from './AddManufacturerModal';
import ViewManufacturerModal from './ViewManufacturerModal';
import EditManufacturerModal from './EditManufacturerModal';

const ManufacturerManagement = () => {
    const [searchQuery, setSearchQuery] = useState('');
    const [currentPage, setCurrentPage] = useState(1);
    const [addModal, setAddModal] = useState(false);
    const [viewModal, setViewModal] = useState({ isOpen: false, manufacturer: null });
    const [editModal, setEditModal] = useState({ isOpen: false, manufacturer: null });

    const pageSize = 10;

    // Fetch manufacturers
    const { data: response, isLoading, error, refetch } = useManufacturers({
        page: currentPage,
        pageSize,
        search: searchQuery,
    });

    const updateStatusMutation = useUpdateManufacturerStatus();

    // Extract data from response
    const manufacturers = response?.data || [];
    const pagination = response?.pagination || {
        total_count: 0,
        total_pages: 0,
        has_next: false,
        has_previous: false,
    };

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

    // Handle status change
    const handleStatusChange = async (manufacturer, newStatus) => {
        try {
            await updateStatusMutation.mutateAsync({
                id: manufacturer.id,
                is_active: newStatus === 'active'
            });
            toast.success(`Status updated to ${newStatus}!`);
        } catch (error) {
            toast.error(error?.message || 'Failed to update status');
        }
    };

    return (
        <div className="space-y-6">
            {/* Header */}
            <div className="flex items-center justify-between">
                <h2 className="text-2xl font-bold text-slate-900">Manufacturer Management</h2>
                <button
                    onClick={() => setAddModal(true)}
                    className="flex items-center space-x-2 px-6 py-2.5 bg-[#0f3460] text-white rounded-lg text-sm font-semibold hover:bg-[#0a2342] transition-colors"
                >
                    <Plus size={20} />
                    <span>Add New Manufacturer</span>
                </button>
            </div>

            {/* Total Manufacturers Card */}
            {!isLoading && pagination && (
                <div className="w-full max-w-[280px]">
                    <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
                        <h4 className="text-md font-medium text-slate-500">Total Manufacturers</h4>
                        <span className='text-sm text-slate-500'>Till the day</span>
                        <div className="mt-4 flex justify-between">
                            <span className="text-4xl font-bold text-slate-900">{pagination.total_count || 0}</span>
                            <Factory className="w-8 h-8 text-slate-900" />
                        </div>
                    </div>
                </div>
            )}

            {/* Loading State */}
            {isLoading && (
                <div className="bg-white rounded-xl border border-slate-200 p-12 text-center">
                    <p className="text-slate-500">Loading manufacturers...</p>
                </div>
            )}

            {/* Error State */}
            {error && (
                <div className="bg-white rounded-xl border border-slate-200 p-12 text-center">
                    <p className="text-red-500">Failed to load manufacturers. Please try again.</p>
                </div>
            )}

            {/* Manufacturers Table */}
            {!isLoading && !error && (
                <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
                    <div className="p-6 flex flex-col md:flex-row md:items-center justify-between gap-4">
                        <h3 className="text-xl font-bold text-slate-800">Manufacturers Listing</h3>

                        <div className="flex items-center space-x-3">
                            <div className="relative">
                                <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
                                <input
                                    type="text"
                                    placeholder="Search manufacturer"
                                    className="pl-10 pr-4 py-2 bg-gray-50 border border-gray-100 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-slate-200 w-full md:w-64"
                                    value={searchQuery}
                                    onChange={(e) => {
                                        setSearchQuery(e.target.value);
                                        setCurrentPage(1);
                                    }}
                                />
                            </div>
                            <button className="p-2 border border-gray-100 rounded-lg bg-gray-50 text-gray-500 hover:bg-gray-100 transition-colors">
                                <ListFilter size={18} />
                            </button>
                        </div>
                    </div>

                    <div className="overflow-x-auto">
                        <table className="w-full text-left border-collapse">
                            <thead>
                                <tr className="bg-slate-50/50 border-y border-gray-50">
                                    <th className="px-6 py-4 text-[13px] font-semibold text-gray-500 uppercase tracking-wider">No.</th>
                                    <th className="px-6 py-4 text-[13px] font-semibold text-gray-500 uppercase tracking-wider">Manufacturer Name</th>
                                    <th className="px-6 py-4 text-[13px] font-semibold text-gray-500 uppercase tracking-wider">Phone Number</th>
                                    <th className="px-6 py-4 text-[13px] font-semibold text-gray-500 uppercase tracking-wider">Date Joined</th>
                                    <th className="px-6 py-4 text-[13px] font-semibold text-gray-500 uppercase tracking-wider text-center">Status</th>
                                    <th className="px-6 py-4 text-[13px] font-semibold text-gray-500 uppercase tracking-wider text-right">Action</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-gray-100">
                                {manufacturers.length === 0 ? (
                                    <tr>
                                        <td colSpan="6" className="px-6 py-20 text-center text-gray-400 italic">
                                            {searchQuery ? 'No manufacturers found matching your search.' : 'No manufacturers found.'}
                                        </td>
                                    </tr>
                                ) : (
                                    manufacturers.map((manufacturer, index) => (
                                        <tr key={manufacturer.id} className="hover:bg-gray-50 transition-all duration-150">
                                            <td className="px-6 py-4 text-sm text-gray-500">
                                                {(currentPage - 1) * pageSize + index + 1}
                                            </td>
                                            <td className="px-6 py-4">
                                                <div>
                                                    <div className="text-sm font-medium text-slate-700">
                                                        {manufacturer.first_name} {manufacturer.last_name}
                                                    </div>
                                                    <div className="text-xs text-gray-500">{manufacturer.email}</div>
                                                </div>
                                            </td>
                                            <td className="px-6 py-4 text-sm text-gray-500">
                                                {manufacturer.phone_number || 'N/A'}
                                            </td>
                                            <td className="px-6 py-4 text-sm text-gray-500">
                                                {formatDate(manufacturer.date_joined)}
                                            </td>
                                            <td className="px-6 py-4">
                                                <div className="flex justify-center">
                                                    <select
                                                        value={manufacturer.is_active ? 'active' : 'inactive'}
                                                        onChange={(e) => handleStatusChange(manufacturer, e.target.value)}
                                                        disabled={updateStatusMutation.isPending}
                                                        className="px-3 py-1 border border-slate-200 rounded-lg text-xs font-semibold text-gray-900 focus:outline-none focus:ring-2 focus:ring-slate-200 cursor-pointer disabled:opacity-50"
                                                    >
                                                        <option value="active">Active</option>
                                                        <option value="inactive">Inactive</option>
                                                    </select>
                                                </div>
                                            </td>
                                            <td className="px-6 py-4 text-right">
                                                <div className="flex items-center justify-end space-x-2 text-gray-400">
                                                    <button
                                                        type="button"
                                                        onClick={() => setViewModal({ isOpen: true, manufacturer })}
                                                        className="p-1 hover:text-blue-600 transition-colors"
                                                        title="View Details"
                                                    >
                                                        <Eye size={18} />
                                                    </button>
                                                    <button
                                                        type="button"
                                                        onClick={() => setEditModal({ isOpen: true, manufacturer })}
                                                        className="p-1 hover:text-green-600 transition-colors"
                                                        title="Edit Manufacturer"
                                                    >
                                                        <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-pencil"><path d="M17 3a2.85 2.83 0 1 1 4 4L7.5 20.5 2 22l1.5-5.5Z" /><path d="m15 5 4 4" /></svg>
                                                    </button>
                                                </div>
                                            </td>
                                        </tr>
                                    ))
                                )}
                            </tbody>
                        </table>
                    </div>

                    {/* Pagination */}
                    {pagination && pagination.total_pages > 1 && (
                        <div className="border-t border-slate-200 px-6 py-4 flex items-center justify-between">
                            <div className="text-sm text-slate-600">
                                Showing {((currentPage - 1) * pageSize) + 1} to {Math.min(currentPage * pageSize, pagination.total_count)} of {pagination.total_count} manufacturers
                            </div>
                            <div className="flex items-center gap-2">
                                <button
                                    onClick={() => setCurrentPage(currentPage - 1)}
                                    disabled={!pagination.has_previous}
                                    className="px-3 py-1.5 border border-slate-200 rounded text-sm font-medium text-slate-600 hover:bg-slate-50 disabled:opacity-50 disabled:cursor-not-allowed"
                                >
                                    Previous
                                </button>
                                <span className="px-3 py-1.5 text-sm text-slate-600">
                                    Page {currentPage} of {pagination.total_pages}
                                </span>
                                <button
                                    onClick={() => setCurrentPage(currentPage + 1)}
                                    disabled={!pagination.has_next}
                                    className="px-3 py-1.5 border border-slate-200 rounded text-sm font-medium text-slate-600 hover:bg-slate-50 disabled:opacity-50 disabled:cursor-not-allowed"
                                >
                                    Next
                                </button>
                            </div>
                        </div>
                    )}
                </div>
            )}

            {/* Add Manufacturer Modal */}
            <AddManufacturerModal
                isOpen={addModal}
                onClose={() => setAddModal(false)}
                onSuccess={() => {
                    refetch();
                    setAddModal(false);
                }}
            />

            {/* View Manufacturer Modal */}
            <ViewManufacturerModal
                isOpen={viewModal.isOpen}
                onClose={() => setViewModal({ isOpen: false, manufacturer: null })}
                manufacturer={viewModal.manufacturer}
            />

            {/* Edit Manufacturer Modal */}
            <EditManufacturerModal
                isOpen={editModal.isOpen}
                onClose={() => setEditModal({ isOpen: false, manufacturer: null })}
                manufacturer={editModal.manufacturer}
                onSuccess={() => {
                    refetch();
                    setEditModal({ isOpen: false, manufacturer: null });
                }}
            />
        </div>
    );
};

export default ManufacturerManagement;
