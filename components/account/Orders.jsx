import React, { useState } from 'react';
import { useOrders, useISPOrders } from '@/lib/hooks/useOrder';
import { getAuthUser } from '@/lib/utils/auth';
import OrderDetails from './OrderDetails';

// Loading Spinner Component
const LoadingSpinner = () => (
    <div className="flex items-center justify-center py-20">
        <svg className="animate-spin h-10 w-10 text-blue-900" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
        </svg>
    </div>
);

// Status Badge Component
const StatusBadge = ({ status }) => {
    const statusColors = {
        pending: 'bg-yellow-100 text-yellow-700',
        processing: 'bg-blue-100 text-blue-700',
        shipped: 'bg-purple-100 text-purple-700',
        delivered: 'bg-green-100 text-green-700',
        cancelled: 'bg-red-100 text-red-700',
    };

    const statusText = status || 'pending';
    const colorClass = statusColors[statusText.toLowerCase()] || statusColors.pending;

    return (
        <span className={`px-3 py-1 ${colorClass} text-xs font-bold rounded-full capitalize`}>
            {statusText}
        </span>
    );
};

// Order Card Component
const OrderCard = ({ order, onClick }) => {
    // Calculate total
    const total = order.product_detail?.reduce((sum, item) => {
        return sum + (parseFloat(item.unit_price) * item.quantity);
    }, 0) || 0;

    // Format date
    const orderDate = order.created_at ? new Date(order.created_at).toLocaleDateString('en-US', {
        year: 'numeric',
        month: 'short',
        day: 'numeric'
    }) : 'N/A';

    return (
        <div className="bg-white rounded-lg border border-gray-100 hover:border-blue-200 transition-all hover:shadow-md ">
            <div className="p-6">
                {/* Header */}
                <div className="flex items-start justify-between mb-4">
                    <div>
                        <p className="text-sm text-gray-500">Order ID</p>
                        <p className="text-lg font-bold text-gray-900">#{order.id}</p>
                    </div>
                    <StatusBadge status={order.order_status} />
                </div>

                {/* Order Info */}
                <div className="space-y-2 mb-4">
                    <div className="flex justify-between text-sm">
                        <span className="text-gray-500">Date:</span>
                        <span className="font-medium text-gray-900">{orderDate}</span>
                    </div>
                    <div className="flex justify-between text-sm">
                        <span className="text-gray-500">Items:</span>
                        <span className="font-medium text-gray-900">{order.product_detail?.length || 0} items</span>
                    </div>
                    <div className="flex justify-between text-sm">
                        <span className="text-gray-500">Total:</span>
                        <span className="font-bold text-blue-900">${total.toFixed(2)}</span>
                    </div>

                    {/* Show behalf info if applicable */}
                    {order.sale_agent_name && (
                        <div className="mt-3 p-3 bg-blue-50 rounded-lg">
                            <p className="text-xs text-gray-600">Placed by distributor</p>
                            <p className="text-sm font-medium text-blue-900">{order.sale_agent_name}</p>
                            {/* <p className="text-xs text-gray-600 mt-1">On behalf of</p>
                            <p className="text-sm font-medium text-blue-900">{order.service_provider_name}</p> */}
                        </div>
                    )}
                    {order.admin_name && (
                        <div className="mt-3 p-3 bg-blue-50 rounded-lg">
                            <p className="text-xs text-gray-600">Placed by admin</p>
                            <p className="text-sm font-medium text-blue-900">{order.admin_name}</p>
                           
                        </div>
                    )}
                </div>

                {/* Action Button */}
                <button
                    onClick={() => onClick(order)}
                    className="w-full bg-gray-50 hover:bg-gray-100 hover:cursor-pointer  text-gray-700 font-medium text-sm py-2.5 rounded-lg transition-colors"
                >
                    View Details
                </button>
            </div>
        </div>
    );
};

// Pagination Component
const Pagination = ({ currentPage, totalPages, hasNext, hasPrevious, onPageChange }) => {
    return (
        <div className="mt-8 flex items-center justify-between">
            <p className="text-sm text-gray-500">
                Page {currentPage} of {totalPages}
            </p>
            <div className="flex gap-2">
                <button
                    onClick={() => onPageChange(currentPage - 1)}
                    disabled={!hasPrevious}
                    className="px-4 py-2 border border-gray-300 rounded-lg text-sm font-medium text-gray-700 hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                >
                    Previous
                </button>
                <button
                    onClick={() => onPageChange(currentPage + 1)}
                    disabled={!hasNext}
                    className="px-4 py-2 border border-gray-300 rounded-lg text-sm font-medium text-gray-700 hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                >
                    Next
                </button>
            </div>
        </div>
    );
};

const Orders = () => {
    const user = getAuthUser();
    const userId = user?.id || user?.user_id;
    const userRole = user?.role;
    const isIndependentServiceProvider = user?.independent_service_provider;

    const [page, setPage] = useState(1);
    const [selectedOrder, setSelectedOrder] = useState(null);
    const [activeTab, setActiveTab] = useState('my-orders'); // 'my-orders' or 'behalf-orders'

    // Build filters based on user role and active tab
    const filters = {
        page,
        page_size: 10
    };

    let useISPQuery = false;

    if (userRole === 'sales_agent') {
        filters.sale_agent_id = userId;
    } else if (userRole === 'service_provider') {
        // Independent service providers
        if (isIndependentServiceProvider) {
            useISPQuery = true;
            filters.isp_id = userId;
            filters.behalf = activeTab === 'behalf-orders';
        } else {
            // Dependent service providers
            filters.service_provider_id = userId;
            if (activeTab === 'my-orders') {
                filters.behalf = false;
            } else if (activeTab === 'behalf-orders') {
                filters.behalf = true;
            }
        }
    }

    // Fetch orders - conditionally use the correct hook
    const regularQuery = useOrders(!useISPQuery ? filters : {});
    const ispQuery = useISPOrders(useISPQuery ? filters : {});

    const { data, isLoading, error } = useISPQuery ? ispQuery : regularQuery;

    const orders = data?.data || [];
    const totalPages = data?.total_pages || 1;
    const hasNext = data?.has_next || false;
    const hasPrevious = data?.has_previous || false;

    // Handle order details view
    const handleViewOrder = (order) => {
        setSelectedOrder(order);
    };

    const handleBackToList = () => {
        setSelectedOrder(null);
    };

    // Handle tab change
    const handleTabChange = (tab) => {
        setActiveTab(tab);
        setPage(1); // Reset to page 1 when switching tabs
    };

    // If viewing order details
    if (selectedOrder) {
        return <OrderDetails order={selectedOrder} onBack={handleBackToList} />;
    }

    return (
        <div className="w-full animate-fadeIn">
            {/* Header */}
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-10">
                <div>
                    <h2 className="text-3xl font-bold text-gray-900 mb-2">My Orders</h2>
                    <p className="text-gray-400 text-sm">
                        {userRole === 'sales_agent'
                            ? 'View all your orders'
                            : 'View all your orders'}
                    </p>
                </div>
            </div>

            {/* Tabs - For Service Providers */}
            {userRole === 'service_provider' && (
                <div className="flex items-center gap-12 border-b border-gray-100 mb-8">
                    <button
                        onClick={() => handleTabChange('my-orders')}
                        className={`pb-4 text-lg font-medium transition-all relative ${activeTab === 'my-orders' ? 'text-gray-900' : 'text-gray-400 hover:text-gray-600'
                            }`}
                    >
                        My Orders
                        {activeTab === 'my-orders' && (
                            <div className="absolute bottom-0 left-0 w-full h-0.5 bg-gray-900" />
                        )}
                    </button>

                    <button
                        onClick={() => handleTabChange('behalf-orders')}
                        className={`pb-4 text-lg font-medium transition-all relative ${activeTab === 'behalf-orders' ? 'text-gray-900' : 'text-gray-400 hover:text-gray-600'
                            }`}
                    >
                        {isIndependentServiceProvider ? 'Placed by Admin' : 'Orders Placed For Me'}
                        {activeTab === 'behalf-orders' && (
                            <div className="absolute bottom-0 left-0 w-full h-0.5 bg-gray-900" />
                        )}
                    </button>
                </div>
            )}

            {/* Error State */}
            {error && (
                <div className="bg-red-50 border border-red-200 text-red-700 px-6 py-4 rounded-lg mb-6">
                    <p className="font-medium">Error loading orders</p>
                    <p className="text-sm mt-1">{error?.message || 'Something went wrong'}</p>
                </div>
            )}

            {/* Loading State */}
            {isLoading && <LoadingSpinner />}

            {/* Orders Grid */}
            {!isLoading && orders.length > 0 && (
                <>
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                        {orders.map((order) => (
                            <OrderCard
                                key={order.id}
                                order={order}
                                onClick={handleViewOrder}
                            />
                        ))}
                    </div>

                    {/* Pagination */}
                    {totalPages > 1 && (
                        <Pagination
                            currentPage={page}
                            totalPages={totalPages}
                            hasNext={hasNext}
                            hasPrevious={hasPrevious}
                            onPageChange={setPage}
                        />
                    )}
                </>
            )}

            {/* Empty State */}
            {!isLoading && orders.length === 0 && (
                <div className="bg-white rounded-lg border border-gray-100 p-16 text-center">
                    <div className="w-24 h-24 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-6">
                        <svg xmlns="http://www.w3.org/2000/svg" width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-gray-400">
                            <circle cx="9" cy="21" r="1" /><circle cx="20" cy="21" r="1" /><path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6" />
                        </svg>
                    </div>
                    <h3 className="text-xl font-bold text-gray-900 mb-2">No orders yet</h3>
                    <p className="text-gray-500 mb-6">
                        You haven't placed any orders yet. Start shopping to see your orders here.
                    </p>
                    <a
                        href="/shop"
                        className="inline-block bg-[#0f3460] text-white px-8 py-3 rounded-lg font-medium text-sm hover:bg-[#0a2342] transition-colors"
                    >
                        Start Shopping
                    </a>
                </div>
            )}
        </div>
    );
};

export default Orders;
