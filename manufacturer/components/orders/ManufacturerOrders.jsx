"use client";

import React, { useState } from 'react';
import { useManufacturerOrders, useUpdateManufacturerOrderStatus } from '@/lib/hooks/useManufacturerOrders';
import { Search, Eye, ListFilter, ShoppingCart } from 'lucide-react';
import toast from 'react-hot-toast';
import OrderDetailModal from '@/admin/components/orders/OrderDetailModal';

// Tracking Modal Component
import ManufacturerStatusBadge from '@/manufacturer/components/reusable/ManufacturerStatusBadge';

const ManufacturerOrders = () => {
    const [searchQuery, setSearchQuery] = useState('');
    const [currentPage, setCurrentPage] = useState(1);
    const [selectedOrder, setSelectedOrder] = useState(null);
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [activeStatus, setActiveStatus] = useState('in_progress');

    const pageSize = 10;

    // Status filter tabs
    const statusTabs = [
        { label: 'In Progress', value: 'in_progress' },
        { label: 'Shipped', value: 'shipped' },
        { label: 'Delivered', value: 'delivered' },
    ];

    // Fetch orders with status filter
    const { data: response, isLoading, error, refetch } = useManufacturerOrders({
        page: currentPage,
        pageSize,
        search: searchQuery,
        order_status: activeStatus,
    });

    // Extract data
    const orders = response?.data || [];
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
        });
    };

    // Handle view order and 
    const handleViewOrder = (order) => {
        setSelectedOrder(order);
        setIsModalOpen(true);
    };

    return (
        <div className="space-y-6">
            {/* Header */}
            <div className="flex items-center justify-between">
                <h2 className="text-2xl font-bold text-slate-900">Orders Management</h2>
            </div>

            {/* Total Orders Card */}
            {!isLoading && pagination && (
                <div className="w-full max-w-[280px]">
                    <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
                        <h4 className="text-md font-medium text-slate-500">Total Orders</h4>
                        <span className='text-sm text-slate-500'>Till the day</span>
                        <div className="mt-4 flex justify-between">
                            <span className="text-4xl font-bold text-slate-900">{pagination.total_count || 0}</span>
                            <ShoppingCart className="w-8 h-8 text-slate-900" />
                        </div>
                    </div>
                </div>
            )}

            {/* Status Filter Tabs */}
            <div className="bg-white rounded-xl border border-slate-200 p-2 flex gap-2">
                {statusTabs.map((tab) => (
                    <button
                        key={tab.value}
                        onClick={() => {
                            setActiveStatus(tab.value);
                            setCurrentPage(1);
                        }}
                        className={`flex-1 px-4 py-2.5 rounded-lg text-sm font-semibold transition-colors ${activeStatus === tab.value
                            ? 'bg-[#0f3460] text-white'
                            : 'text-slate-600 hover:bg-slate-50'
                            }`}
                    >
                        {tab.label}
                    </button>
                ))}
            </div>

            {/* Loading State */}
            {isLoading && (
                <div className="bg-white rounded-xl border border-slate-200 p-12 text-center">
                    <p className="text-slate-500">Loading orders...</p>
                </div>
            )}

            {/* Error State */}
            {error && (
                <div className="bg-white rounded-xl border border-slate-200 p-12 text-center">
                    <p className="text-red-500">Failed to load orders. Please try again.</p>
                </div>
            )}

            {/* Orders Table */}
            {!isLoading && !error && (
                <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
                    <div className="p-6 flex flex-col md:flex-row md:items-center justify-between gap-4">
                        <h3 className="text-xl font-bold text-slate-800">Orders Listing</h3>

                        <div className="flex items-center space-x-3">
                            <div className="relative">
                                <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
                                <input
                                    type="text"
                                    placeholder="Search orders"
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
                                    <th className="px-6 py-4 text-[13px] font-semibold text-gray-500 uppercase tracking-wider">Order ID</th>
                                    <th className="px-6 py-4 text-[13px] font-semibold text-gray-500 uppercase tracking-wider">Customer Name</th>
                                                                        <th className="px-6 py-4 text-[13px] font-semibold text-gray-500 uppercase tracking-wider">Practice Name</th>

                                    <th className="px-6 py-4 text-[13px] font-semibold text-gray-500 uppercase tracking-wider">Products</th>

                                    {/* Tracking ID Column - Only show for Shipped/Delivered or if consistent layout desired */}
                                    <th className="px-6 py-4 text-[13px] font-semibold text-gray-500 uppercase tracking-wider">Tracking ID</th>

                                    <th className="px-6 py-4 text-[13px] font-semibold text-gray-500 uppercase tracking-wider">Date</th>
                                    <th className="px-6 py-4 text-[13px] font-semibold text-gray-500 uppercase tracking-wider text-center">Status</th>
                                    <th className="px-6 py-4 text-[13px] font-semibold text-gray-500 uppercase tracking-wider text-right">Action</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-gray-100">
                                {orders.length === 0 ? (
                                    <tr>
                                        <td colSpan="8" className="px-6 py-20 text-center text-gray-400 italic">
                                            {searchQuery ? 'No orders found matching your search.' : 'No orders found.'}
                                        </td>
                                    </tr>
                                ) : (
                                    orders.map((order, index) => (
                                        <tr key={order.id} className="hover:bg-gray-50 transition-all duration-150">
                                            <td className="px-6 py-4 text-sm text-gray-500">
                                                {(currentPage - 1) * pageSize + index + 1}
                                            </td>
                                            <td className="px-6 py-4 text-sm font-medium text-slate-700">
                                                {order.id}
                                            </td>
                                              <td className="px-6 py-4 text-sm font-medium text-slate-700">
                                                {order.name } {order.sur_name }
                                            </td>
                                                <td className="px-6 py-4 text-sm font-medium text-slate-700">
                                                {order.clinic_practice || "--" }                                             </td>
                                            <td className="px-6 py-4 text-sm text-gray-600">
                                                {order.product_detail && order.product_detail.length > 0
                                                    ? order.product_detail.map(p => p.product_name).join(', ')
                                                    : 'N/A'}
                                            </td>

                                            {/* Tracking ID Data */}
                                            <td className="px-6 py-4 text-sm text-gray-600 font-mono">
                                                {order.tracking_id || '-'}
                                            </td>

                                            <td className="px-6 py-4 text-sm text-gray-600">
                                                {formatDate(order.created_at)}
                                            </td>
                                            <td className="px-6 py-4">
                                                <div className="flex justify-center">
                                                    <ManufacturerStatusBadge
                                                        status={order.order_status}
                                                        order={order}
                                                        onStatusUpdate={() => refetch()}
                                                    />
                                                </div>
                                            </td>
                                            <td className="px-6 py-4 text-right">
                                                <button
                                                    onClick={() => handleViewOrder(order)}
                                                    className="p-1 text-gray-400 hover:text-blue-600 transition-colors"
                                                    title="View Details"
                                                >
                                                    <Eye size={18} />
                                                </button>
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
                                Showing {((currentPage - 1) * pageSize) + 1} to {Math.min(currentPage * pageSize, pagination.total_count)} of {pagination.total_count} orders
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

            {/* Order Detail Modal */}
            {isModalOpen && selectedOrder && (
                <OrderDetailModal
                    isOpen={isModalOpen}
                    onClose={() => {
                        setIsModalOpen(false);
                        setSelectedOrder(null);
                    }}
                    order={selectedOrder}
                />
            )}
        </div>
    );
};

export default ManufacturerOrders;
