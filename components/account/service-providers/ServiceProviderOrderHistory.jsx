import React, { useState } from 'react';
import { useOrders } from '@/lib/hooks/useOrder';
import { getAuthUser } from '@/lib/utils/auth';
import OrderDetails from '../OrderDetails';

// --- Icons ---
const CheckCircleIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><polyline points="22 4 12 14.01 9 11.01"/>
    </svg>
);

const ChevronRightIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="m9 18 6-6-6-6"/>
    </svg>
);

const ArrowLeftIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <line x1="19" y1="12" x2="5" y2="12"/>
        <polyline points="12 19 5 12 12 5"/>
    </svg>
);

// Generic Pagination Footer
const PaginationFooter = ({ totalRecords = 60 }) => (
    <div className="mt-8 flex flex-col sm:flex-row items-center justify-between gap-6 border-t border-gray-100 pt-6">
        <div className="flex items-center gap-4">
            <span className="text-sm text-gray-400">Showing</span>
            <div className="relative">
                <select className="appearance-none bg-white border border-gray-200 rounded-lg px-4 py-2 text-sm font-medium text-gray-900 pr-10 focus:outline-none focus:ring-0">
                    <option>10</option>
                    <option>20</option>
                    <option>50</option>
                </select>
                <div className="absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none text-gray-400">
                    <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="m6 9 6 6 6-6"/></svg>
                </div>
            </div>
        </div>

        <div className="text-sm text-gray-400">
            Showing 1 to 10 out of {totalRecords} records
        </div>

        <div className="flex items-center gap-2">
            <button className="w-8 h-8 flex items-center justify-center text-gray-400 hover:text-gray-900"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="m15 18-6-6 6-6"/></svg></button>
            <button className="w-8 h-8 rounded-lg bg-white border border-blue-900 text-blue-900 font-bold text-sm">1</button>
            <button className="w-8 h-8 rounded-lg text-gray-400 font-medium text-sm hover:text-gray-900">2</button>
            <button className="w-8 h-8 rounded-lg text-gray-400 font-medium text-sm hover:text-gray-900">3</button>
            <button className="w-8 h-8 rounded-lg text-gray-400 font-medium text-sm hover:text-gray-900">4</button>
            <button className="w-8 h-8 flex items-center justify-center text-gray-400 hover:text-gray-900"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="m9 18 6-6-6-6"/></svg></button>
        </div>
    </div>
);

const ServiceProviderOrderHistory = ({ provider, onBack }) => {
    const user = getAuthUser();
    const salesAgentId = user?.id || user?.user_id;
    const providerId = provider?.id || provider?.provider_id || provider?.user_id;

    const [page, setPage] = useState(1);
    const [selectedOrder, setSelectedOrder] = useState(null);

    // Fetch orders for this specific service provider
    const filters = {
        sale_agent_id: salesAgentId,
        service_provider_id: providerId,
        behalf: true,
        page,
        page_size: 10
    };

    const { data, isLoading, error } = useOrders(filters);

    const orders = data?.data || [];
    const totalPages = data?.total_pages || 1;
    const hasNext = data?.has_next || false;
    const hasPrevious = data?.has_previous || false;

    // Helper functions
    const formatDate = (dateString) => {
        if (!dateString) return 'N/A';
        return new Date(dateString).toLocaleDateString('en-US', {
            year: 'numeric',
            month: 'short',
            day: 'numeric'
        });
    };

    const calculateTotal = (productDetail) => {
        return productDetail?.reduce((sum, item) => {
            return sum + (parseFloat(item.unit_price) * item.quantity);
        }, 0) || 0;
    };

    const getStatusColor = (status) => {
        const colors = {
            pending: 'text-yellow-600',
            processing: 'text-blue-600',
            shipped: 'text-purple-600',
            delivered: 'text-green-600',
            cancelled: 'text-red-600',
        };
        return colors[status?.toLowerCase()] || 'text-gray-600';
    };

    // Handle order details view
    const handleViewOrder = (order) => {
        setSelectedOrder(order);
    };

    const handleBackToList = () => {
        setSelectedOrder(null);
    };

    // If viewing order details
    if (selectedOrder) {
        return <OrderDetails order={selectedOrder} onBack={handleBackToList} />;
    }

    return (
        <div className="w-full animate-fadeIn">
            <div className="mb-10">
                <button
                    onClick={onBack}
                    className="flex items-center gap-2 text-gray-500 hover:text-gray-900 transition-colors mb-4 group"
                >
                    <ArrowLeftIcon />
                    <span className="text-sm font-medium">Back to Service Providers</span>
                </button>
                <h2 className="text-3xl font-bold text-gray-900">
                    Order History: {provider?.first_name} {provider?.last_name}
                </h2>
                <p className="text-gray-400 text-sm mt-2">
                    Orders placed on behalf of this service provider
                </p>
            </div>

            {/* Error State */}
            {error && (
                <div className="bg-red-50 border border-red-200 text-red-700 px-6 py-4 rounded-lg mb-6">
                    <p className="font-medium">Error loading orders</p>
                    <p className="text-sm mt-1">{error?.message || 'Something went wrong'}</p>
                </div>
            )}

            {/* Loading State */}
            {isLoading && (
                <div className="flex items-center justify-center py-20">
                    <svg className="animate-spin h-10 w-10 text-blue-900" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                    </svg>
                </div>
            )}

            {/* Orders Table */}
            {!isLoading && orders.length > 0 && (
                <>
                    <div className="bg-white rounded-lg overflow-x-auto shadow-sm border border-gray-100">
                        <table className="w-full min-w-[1000px] border-collapse">
                            <thead>
                                <tr className="bg-gray-50/50">
                                    <th className="text-left py-4 px-6 text-[11px] font-bold text-gray-400 uppercase tracking-wider">Order ID</th>
                                    <th className="text-left py-4 px-6 text-[11px] font-bold text-gray-400 uppercase tracking-wider">Date</th>
                                    <th className="text-left py-4 px-6 text-[11px] font-bold text-gray-400 uppercase tracking-wider">Items</th>
                                    <th className="text-left py-4 px-6 text-[11px] font-bold text-gray-400 uppercase tracking-wider">Status</th>
                                    <th className="text-left py-4 px-6 text-[11px] font-bold text-gray-400 uppercase tracking-wider">Total</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-gray-50">
                                {orders.map((order) => (
                                    <tr
                                        key={order.id}
                                        onClick={() => handleViewOrder(order)}
                                        className="hover:bg-gray-50/20 group cursor-pointer transition-colors"
                                    >
                                        <td className="py-5 px-6 font-bold text-[13px] text-gray-900">#{order.id}</td>
                                        <td className="py-5 px-6 text-[13px] text-gray-400 font-medium">
                                            {formatDate(order.created_at)}
                                        </td>
                                        <td className="py-5 px-6 text-[13px] text-gray-900 font-medium">
                                            {order.product_detail?.length || 0} items
                                        </td>
                                        <td className="py-5 px-6">
                                            <div className={`flex items-center gap-2 font-medium text-[13px] capitalize ${getStatusColor(order.order_status)}`}>
                                                <CheckCircleIcon />
                                                {order.order_status || 'Pending'}
                                            </div>
                                        </td>
                                        <td className="py-5 px-6">
                                            <div className="flex items-center justify-between w-full">
                                                <span className="font-bold text-[13px] text-gray-900">
                                                    ${calculateTotal(order.product_detail).toFixed(2)}
                                                </span>
                                                <div className="text-gray-300 group-hover:text-gray-900 transition-colors">
                                                    <ChevronRightIcon />
                                                </div>
                                            </div>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>

                    {/* Pagination */}
                    {totalPages > 1 && (
                        <div className="mt-8 flex items-center justify-between">
                            <p className="text-sm text-gray-500">
                                Page {page} of {totalPages}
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
            {!isLoading && orders.length === 0 && (
                <div className="bg-white rounded-lg border border-gray-100 p-16 text-center">
                    <div className="w-24 h-24 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-6">
                        <svg xmlns="http://www.w3.org/2000/svg" width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-gray-400">
                            <circle cx="9" cy="21" r="1"/><circle cx="20" cy="21" r="1"/><path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"/>
                        </svg>
                    </div>
                    <h3 className="text-xl font-bold text-gray-900 mb-2">No orders yet</h3>
                    <p className="text-gray-500">
                        No orders have been placed on behalf of {provider?.first_name} {provider?.last_name} yet.
                    </p>
                </div>
            )}
        </div>
    );
};

export default ServiceProviderOrderHistory;
