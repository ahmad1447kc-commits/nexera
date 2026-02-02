"use client";

import React, { useState } from 'react';
import { useOrders } from '@/lib/hooks/useOrder';
import { Search, Eye } from 'lucide-react';
import StatusBadge from '@/admin/components/reusable/StatusBadge';

// Loading Spinner Component
const LoadingSpinner = () => (
    <div className="flex items-center justify-center py-20">
        <svg className="animate-spin h-10 w-10 text-blue-900" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
        </svg>
    </div>
);

const SalesAgentOrderHistory = ({ agent, onViewOrder }) => {
    const [page, setPage] = useState(1);
    const [searchQuery, setSearchQuery] = useState('');

    // Fetch orders for this sales agent
    const { data, isLoading, error } = useOrders({
        sale_agent_id: agent.id,
        page,
        page_size: 10,
    });

    const orders = data?.data || [];
    const totalPages = data?.total_pages || 1;
    const hasNext = data?.has_next || false;
    const hasPrevious = data?.has_previous || false;
    const totalCount = data?.total_count || 0;

    // Helper functions
    const formatDate = (dateString) => {
        if (!dateString) return 'N/A';
        return new Date(dateString).toLocaleDateString('en-US', {
            year: 'numeric',
            month: 'short',
            day: 'numeric',
        });
    };

    const calculateTotal = (productDetail) => {
        return productDetail?.reduce((sum, item) => {
            return sum + (parseFloat(item.unit_price) * item.quantity);
        }, 0) || 0;
    };

    // Filter orders by search query
    const filteredOrders = orders.filter(order => {
        if (!searchQuery) return true;
        const query = searchQuery.toLowerCase();
        return (
            order.id?.toString().includes(query) ||
            order.sale_agent_name?.toLowerCase().includes(query) ||
            order.service_provider_name?.toLowerCase().includes(query)
        );
    });

    return (
        <div className="space-y-6 animate-fadeIn">
            {/* Search Bar */}
            <div className="flex items-center justify-between">
                <div className="relative flex-1 max-w-md">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
                    <input
                        type="text"
                        placeholder="Search order report..."
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        className="w-full pl-10 pr-4 py-2 bg-white border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/20"
                    />
                </div>
            </div>

            {/* Error State */}
            {error && (
                <div className="bg-red-50 border border-red-200 text-red-700 px-6 py-4 rounded-lg">
                    <p className="font-medium">Error loading orders</p>
                    <p className="text-sm mt-1">{error?.message || 'Something went wrong'}</p>
                </div>
            )}

            {/* Loading State */}
            {isLoading && <LoadingSpinner />}

            {/* Orders Table */}
            {!isLoading && filteredOrders.length > 0 && (
                <>
                    <div className="overflow-x-auto border border-gray-200 rounded-lg">
                        <table className="w-full border-collapse">
                            <thead>
                                <tr className="bg-gray-50 border-b border-gray-200">
                                    <th className="text-left py-3 px-4 text-xs font-semibold text-gray-700 uppercase">No.</th>
                                    <th className="text-left py-3 px-4 text-xs font-semibold text-gray-700 uppercase">Order Id</th>
                                    <th className="text-left py-3 px-4 text-xs font-semibold text-gray-700 uppercase">Product Name</th>
                                    <th className="text-left py-3 px-4 text-xs font-semibold text-gray-700 uppercase">Date</th>
                                    <th className="text-left py-3 px-4 text-xs font-semibold text-gray-700 uppercase">Amount ($)</th>
                                    <th className="text-left py-3 px-4 text-xs font-semibold text-gray-700 uppercase">Status</th>
                                    <th className="text-center py-3 px-4 text-xs font-semibold text-gray-700 uppercase">Action</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-gray-100">
                                {filteredOrders.map((order, index) => (
                                    <tr key={order.id} className="hover:bg-gray-50 transition-all duration-150">
                                        <td className="py-4 px-4 text-sm text-gray-900">
                                            {(page - 1) * 10 + index + 1}
                                        </td>
                                        <td className="py-4 px-4 text-sm font-medium text-gray-900">
                                            {order.id}
                                        </td>
                                        <td className="py-4 px-4 text-sm text-gray-600">
                                            <div className="flex items-center gap-2">
                                                {order.product_detail?.[0]?.product_image && (
                                                    <img
                                                        src={order.product_detail[0].product_image}
                                                        alt=""
                                                        className="w-8 h-8 rounded object-cover"
                                                    />
                                                )}
                                                <span>
                                                    {order.product_detail?.[0]?.product_name || 'N/A'}
                                                    {order.product_detail?.length > 1 && ` +${order.product_detail.length - 1} more`}
                                                </span>
                                            </div>
                                        </td>
                                        <td className="py-4 px-4 text-sm text-gray-600">
                                            {formatDate(order.created_at)}
                                        </td>
                                        <td className="py-4 px-4 text-sm font-semibold text-gray-900">
                                            ${calculateTotal(order.product_detail).toFixed(2)}
                                        </td>
                                        <td className="py-4 px-4">
                                            <StatusBadge status={order.order_status} orderId={order.id} showDropdown={true} allowedStatuses={['in_progress']} />
                                        </td>
                                        <td className="py-4 px-4 text-center">
                                            <button
                                                onClick={() => onViewOrder(order)}
                                                className="p-1.5 text-gray-400 hover:text-blue-600 transition-all duration-200 hover:scale-110"
                                                title="View Details"
                                            >
                                                <Eye size={18} />
                                            </button>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>

                    {/* Pagination */}
                    {totalPages > 1 && (
                        <div className="flex items-center justify-between">
                            <p className="text-sm text-gray-500">
                                Showing {((page - 1) * 10) + 1} to {Math.min(page * 10, totalCount)} of {totalCount} orders
                            </p>
                            <div className="flex gap-2">
                                <button
                                    onClick={() => setPage(page - 1)}
                                    disabled={!hasPrevious}
                                    className="px-4 py-2 border border-gray-300 rounded-lg text-sm font-medium text-gray-700 hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                                >
                                    Previous
                                </button>
                                <button
                                    onClick={() => setPage(page + 1)}
                                    disabled={!hasNext}
                                    className="px-4 py-2 border border-gray-300 rounded-lg text-sm font-medium text-gray-700 hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                                >
                                    Next
                                </button>
                            </div>
                        </div>
                    )}
                </>
            )}

            {/* Empty State */}
            {!isLoading && filteredOrders.length === 0 && (
                <div className="text-center py-20">
                    <div className="w-24 h-24 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-6">
                        <svg xmlns="http://www.w3.org/2000/svg" width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="text-gray-400">
                            <circle cx="9" cy="21" r="1" /><circle cx="20" cy="21" r="1" /><path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6" />
                        </svg>
                    </div>
                    <h3 className="text-xl font-bold text-gray-900 mb-2">No orders found</h3>
                    <p className="text-gray-500">
                        {searchQuery ? `No orders matching "${searchQuery}"` : 'This distributor has not placed any orders yet.'}
                    </p>
                </div>
            )}
        </div>
    );
};

export default SalesAgentOrderHistory;
