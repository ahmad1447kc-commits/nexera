"use client";

import React, { useState } from 'react';
import { useISPOrders } from '@/lib/hooks/useOrder';
import { ArrowLeft, Mail, Phone, User, Eye, FileText, ShoppingBag, ShieldCheck } from 'lucide-react';
import StatusBadge from '@/admin/components/reusable/StatusBadge';
import ViewISPCatalogModal from './ViewISPCatalogModal';

// Loading Spinner Component
const LoadingSpinner = () => (
    <div className="flex items-center justify-center py-20">
        <svg className="animate-spin h-10 w-10 text-blue-900" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
        </svg>
    </div>
);

const IndependentServiceProviderOrderHistory = ({ provider, onBack, onViewOrder }) => {
    const [page, setPage] = useState(1);
    const [activeTab, setActiveTab] = useState('orders'); // 'orders' (behalf=false) or 'admin_orders' (behalf=true)
    const [showCatalogModal, setShowCatalogModal] = useState(false);

    // Build filters for orders
    const filters = {
        isp_id: provider.id,
        behalf: activeTab === 'admin_orders', // true for admin orders, false for direct orders
        page,
        page_size: 10,
    };

    // Fetch orders for this independent service provider using the ISP-specific hook
    const { data, isLoading, error } = useISPOrders(filters);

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
            hour: '2-digit',
            minute: '2-digit'
        });
    };

    const calculateTotal = (productDetail) => {
        return productDetail?.reduce((sum, item) => {
            return sum + (parseFloat(item.unit_price) * item.quantity);
        }, 0) || 0;
    };

    return (
        <div className="space-y-6 animate-fadeIn">
            {/* Back Button and View Catalog */}
            <div className="flex items-center justify-between">
                <button
                    onClick={onBack}
                    className="flex items-center gap-2 text-gray-600 hover:text-gray-900 transition-all duration-200 hover:gap-3"
                >
                    <ArrowLeft size={20} />
                    <span className="font-medium">Back to Independent Service Providers</span>
                </button>
                <button
                    onClick={() => setShowCatalogModal(true)}
                    className="flex items-center gap-2 px-4 py-2 bg-[#0f3460] text-white rounded-lg text-sm font-semibold hover:bg-[#0a2342] transition-colors"
                >
                    <FileText size={18} />
                    <span>View Catalog</span>
                </button>
            </div>

            {/* Header */}
            <div>
                <h2 className="text-2xl font-bold text-slate-900">Independent Service Provider Details</h2>
            </div>

            {/* Provider Info Card */}
            <div className="bg-white rounded-2xl border-2 border-blue-500 shadow-sm overflow-hidden">
                <div className="p-6">
                    <div className="flex items-start justify-between">
                        {/* Left side - Provider Details */}
                        <div className="flex items-center gap-4">
                            {/* Avatar */}
                            <div className="w-20 h-20 rounded-full bg-blue-100 flex items-center justify-center">
                                <span className="text-2xl font-bold text-blue-900">
                                    {provider.first_name?.[0]}{provider.last_name?.[0]}
                                </span>
                            </div>

                            {/* Info */}
                            <div className="space-y-3">
                                <div>
                                    <h3 className="text-2xl font-bold text-gray-900">
                                        {provider.first_name} {provider.last_name}
                                    </h3>
                                </div>

                                <div className="flex items-center gap-6 text-sm text-gray-600">
                                    <div className="flex items-center gap-2">
                                        <Phone size={16} className="text-gray-400" />
                                        <span>{provider.phone}</span>
                                    </div>
                                    <div className="flex items-center gap-2">
                                        <Mail size={16} className="text-gray-400" />
                                        <span>{provider.email}</span>
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Right side - Status */}
                        <div>
                            <span className={`px-4 py-2 text-sm font-semibold rounded-lg ${provider.status === 'active'
                                ? 'bg-green-100 text-green-700'
                                : 'bg-gray-100 text-gray-700'
                                }`}>
                                {provider.status === 'active' ? 'Active' : 'Inactive'}
                            </span>
                        </div>
                    </div>
                </div>
            </div>

            {/* Tabs for Orders */}
            <div className="flex space-x-4 border-b border-gray-200">
                <button
                    className={`pb-3 px-4 text-sm font-medium transition-colors border-b-2 ${activeTab === 'orders'
                            ? 'border-blue-600 text-blue-600'
                            : 'border-transparent text-gray-500 hover:text-gray-700'
                        }`}
                    onClick={() => { setActiveTab('orders'); setPage(1); }}
                >
                    <div className="flex items-center gap-2">
                        <ShoppingBag size={18} />
                        Standard Orders
                    </div>
                </button>
                <button
                    className={`pb-3 px-4 text-sm font-medium transition-colors border-b-2 ${activeTab === 'admin_orders'
                            ? 'border-blue-600 text-blue-600'
                            : 'border-transparent text-gray-500 hover:text-gray-700'
                        }`}
                    onClick={() => { setActiveTab('admin_orders'); setPage(1); }}
                >
                    <div className="flex items-center gap-2">
                        <ShieldCheck size={18} />
                        Orders by Admin
                    </div>
                </button>
            </div>


            {/* Orders Section */}
            <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
                <div className="p-6">
                    <div className="flex items-center justify-between mb-6">
                        <h3 className="text-lg font-bold text-gray-900">
                            {activeTab === 'orders' ? `Orders placed by ${provider.first_name}` : `Orders placed for ${provider.first_name} by Admin`}
                            {data && <span className="ml-2 text-sm font-normal text-gray-500">({totalCount} total)</span>}
                        </h3>
                    </div>

                    {/* Error State */}
                    {error && (
                        <div className="bg-red-50 border border-red-200 text-red-700 px-6 py-4 rounded-lg mb-6">
                            <p className="font-medium">Error loading orders</p>
                            <p className="text-sm mt-1">{error?.message || 'Something went wrong'}</p>
                        </div>
                    )}

                    {/* Loading State */}
                    {isLoading && <LoadingSpinner />}

                    {/* Orders Table */}
                    {!isLoading && orders.length > 0 && (
                        <>
                            <div className="overflow-x-auto border border-gray-200 rounded-lg">
                                <table className="w-full border-collapse">
                                    <thead>
                                        <tr className="bg-gray-50 border-b border-gray-200">
                                            <th className="text-left py-3 px-4 text-xs font-semibold text-gray-700 uppercase">No.</th>
                                            <th className="text-left py-3 px-4 text-xs font-semibold text-gray-700 uppercase">Order ID</th>
                                            {/* Conditionally show Transaction/Tracking if they exist, or just show them and default to N/A */}
                                            <th className="text-left py-3 px-4 text-xs font-semibold text-gray-700 uppercase">Transaction ID</th>
                                            <th className="text-left py-3 px-4 text-xs font-semibold text-gray-700 uppercase">Tracking ID</th>
                                            <th className="text-left py-3 px-4 text-xs font-semibold text-gray-700 uppercase">Date</th>
                                            <th className="text-left py-3 px-4 text-xs font-semibold text-gray-700 uppercase">Amount ($)</th>
                                            <th className="text-left py-3 px-4 text-xs font-semibold text-gray-700 uppercase">Status</th>
                                            <th className="text-center py-3 px-4 text-xs font-semibold text-gray-700 uppercase">Action</th>
                                        </tr>
                                    </thead>
                                    <tbody className="divide-y divide-gray-100">
                                        {orders.map((order, index) => (
                                            <tr key={order.id} className="hover:bg-gray-50 transition-all duration-150">
                                                <td className="py-4 px-4 text-sm text-gray-900">
                                                    {(page - 1) * 10 + index + 1}
                                                </td>
                                                <td className="py-4 px-4 text-sm font-medium text-gray-900">
                                                    #{order.id}
                                                </td>
                                                <td className="py-4 px-4 text-sm text-gray-600">
                                                    {order.auth_transaction_id ? (
                                                        <span className="font-mono bg-gray-100 px-2 py-1 rounded text-xs">{order.auth_transaction_id}</span>
                                                    ) : (
                                                        <span className="text-gray-400 italic">N/A</span>
                                                    )}
                                                </td>
                                                <td className="py-4 px-4 text-sm text-gray-600">
                                                    {order.tracking_id ? (
                                                        <span className="font-mono bg-gray-100 px-2 py-1 rounded text-xs">{order.tracking_id}</span>
                                                    ) : (
                                                        <span className="text-gray-400 italic">N/A</span>
                                                    )}
                                                </td>
                                                <td className="py-4 px-4 text-sm text-gray-600">
                                                    {formatDate(order.created_at)}
                                                </td>
                                                <td className="py-4 px-4 text-sm font-semibold text-gray-900">
                                                    ${calculateTotal(order.product_detail).toFixed(2)}
                                                </td>
                                                <td className="py-4 px-4">
                                                    <StatusBadge
                                                        status={order.order_status}
                                                        orderId={order.id}
                                                        showDropdown={true}
                                                        isOnBehalf={activeTab === 'admin_orders'} // Pass corect flag for status updates
                                                        allowedStatuses={['in_progress', 'shipped', 'delivered', 'cancelled']} // Assuming standard statuses
                                                    />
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
                                <div className="mt-6 flex items-center justify-between">
                                    <p className="text-sm text-gray-500">
                                        Page {page} of {totalPages}
                                    </p>
                                    <div className="flex gap-2">
                                        <button
                                            onClick={() => setPage(page - 1)}
                                            disabled={!hasPrevious}
                                            className="px-4 py-2 border border-gray-300 rounded-lg text-sm font-medium text-gray-700 hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed"
                                        >
                                            Previous
                                        </button>
                                        <button
                                            onClick={() => setPage(page + 1)}
                                            disabled={!hasNext}
                                            className="px-4 py-2 border border-gray-300 rounded-lg text-sm font-medium text-gray-700 hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed"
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
                        <div className="text-center py-20">
                            <div className="w-24 h-24 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-6">
                                <ShoppingBag size={40} className="text-gray-400" />
                            </div>
                            <h3 className="text-xl font-bold text-gray-900 mb-2">No orders found</h3>
                            <p className="text-gray-500">
                                {activeTab === 'orders'
                                    ? 'No orders have been placed by this provider yet.'
                                    : 'No orders have been placed for this provider by admins yet.'}
                            </p>
                        </div>
                    )}
                </div>
            </div>

            {/* View Catalog Modal */}
            <ViewISPCatalogModal
                provider={provider}
                isOpen={showCatalogModal}
                onClose={() => setShowCatalogModal(false)}
            />
        </div>
    );
};

export default IndependentServiceProviderOrderHistory;
