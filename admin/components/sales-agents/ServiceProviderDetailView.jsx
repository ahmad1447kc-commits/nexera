"use client";

import React, { useState } from 'react';
import { useOrders } from '@/lib/hooks/useOrder';
import { ArrowLeft, Mail, Phone, User, Eye, BookOpen } from 'lucide-react';
import ProductRequestsModal from '@/admin/components/special-pricing/ProductRequestsModal';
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

const ServiceProviderDetailView = ({ provider, agent, onBack, onViewOrder }) => {
    const [activeTab, setActiveTab] = useState('behalf'); // 'behalf' or 'my_orders'
    const [behalfPage, setBehalfPage] = useState(1);
    const [myOrdersPage, setMyOrdersPage] = useState(1);
    const [activeFilter, setActiveFilter] = useState('all'); // 'all', 'completed', 'pending', 'processing', 'shipped', 'cancelled'
    const [isCatalogModalOpen, setIsCatalogModalOpen] = useState(false);

    // Build filters for behalf orders
    const behalfFilters = {
        sale_agent_id: agent.id,
        service_provider_id: provider.id,
        behalf: true,
        page: behalfPage,
        page_size: 10,
    };

    // Build filters for my orders
    const myOrdersFilters = {
        service_provider_id: provider.id,
        behalf: false,
        page: myOrdersPage,
        page_size: 10,
    };

    // Add status filter if not 'all'
    if (activeFilter !== 'all') {
        behalfFilters.status = activeFilter;
        myOrdersFilters.status = activeFilter;
    }

    // Fetch behalf orders
    const { data: behalfData, isLoading: behalfLoading, error: behalfError } = useOrders(behalfFilters);

    // Fetch my orders
    const { data: myOrdersData, isLoading: myOrdersLoading, error: myOrdersError } = useOrders(myOrdersFilters);

    // Determine which data to display based on active tab
    const currentData = activeTab === 'behalf' ? behalfData : myOrdersData;
    const isLoading = activeTab === 'behalf' ? behalfLoading : myOrdersLoading;
    const error = activeTab === 'behalf' ? behalfError : myOrdersError;
    const orders = currentData?.data || [];
    const totalPages = currentData?.total_pages || 1;
    const hasNext = currentData?.has_next || false;
    const hasPrevious = currentData?.has_previous || false;
    const totalCount = currentData?.total_count || 0;
    const page = activeTab === 'behalf' ? behalfPage : myOrdersPage;
    const setPage = activeTab === 'behalf' ? setBehalfPage : setMyOrdersPage;

    // Tab configuration
    const tabs = [
        { label: 'Behalf Orders', value: 'behalf', count: behalfData?.total_count || 0 },
        { label: 'My Orders', value: 'my_orders', count: myOrdersData?.total_count || 0 },
    ];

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

    // Filter tabs
    const filterTabs = [
        { label: `All Orders (${totalCount})`, value: 'all', count: totalCount },
        { label: 'Completed', value: 'completed' },
        { label: 'Pending', value: 'pending' },
        { label: 'Processing', value: 'processing' },
        { label: 'Shipped', value: 'shipped' },
        { label: 'Cancelled', value: 'cancelled' },
    ];

    return (
        <div className="space-y-6 animate-fadeIn">
            {/* Back Button */}
            <button
                onClick={onBack}
                className="flex items-center gap-2 text-gray-600 hover:text-gray-900 transition-all duration-200 hover:gap-3"
            >
                <ArrowLeft size={20} />
                <span className="font-medium">Back to Distributor Details</span>
            </button>

            {/* Header */}
            <div>
                <h2 className="text-2xl font-bold text-slate-900">Service Providers Details</h2>
            </div>

            {/* Stats Cards - Total Orders & Catalog Button */}
            <div className="flex flex-col md:flex-row items-stretch justify-between gap-4">
                {/* Total Orders Stat */}
                <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm flex-1 max-w-xs">
                    <h4 className="text-md font-medium text-slate-500">Total Orders</h4>
                    <div className="mt-4">
                        <span className="text-4xl font-bold text-slate-900">{totalCount}</span>
                    </div>
                </div>

                {/* Catalog Button */}
                <div className=" p-6 rounded-2xl  flex-1 max-w-xs flex items-center justify-center">
                    <button
                        onClick={() => setIsCatalogModalOpen(true)}
                        className="flex items-center gap-3 px-6 py-3 bg-[#00152D] text-white rounded-lg font-semibold hover:bg-[#163558] transition-all shadow-sm hover:shadow-md"
                    >
                        <BookOpen size={20} />
                        View Catalog Requests
                    </button>
                </div>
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

                                <div className="flex items-center gap-6 text-sm text-gray-600">
                                    {/* <div className="flex items-center gap-2">
                                        <User size={16} className="text-gray-400" />
                                        <span>User ID: <span className="font-medium text-gray-900">ID-{provider.id}</span></span>
                                    </div> */}
                                    {/* <div className="text-sm text-gray-600">
                                        Latest Transaction: <span className="font-medium text-gray-900">12 December 2022</span>
                                    </div> */}
                                </div>
                            </div>
                        </div>

                        {/* Right side - Status */}
                        <div>
                            <span className="px-4 py-2 bg-green-100 text-green-700 text-sm font-semibold rounded-lg">
                                Active
                            </span>
                        </div>
                    </div>
                </div>
            </div>

            {/* Orders Section */}
            <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
                <div className="p-6">
                    <h3 className="text-lg font-bold text-gray-900 mb-6">
                        {activeTab === 'behalf'
                            ? `Orders placed for "${provider.first_name} ${provider.last_name}":`
                            : `Orders placed by "${provider.first_name} ${provider.last_name}":`}
                    </h3>

                    {/* Tab Navigation */}
                    <div className="mb-6 overflow-x-auto pb-2">
                        <div className="inline-flex p-1 bg-slate-100 rounded-lg border border-slate-200">
                            {tabs.map((tab) => (
                                <button
                                    key={tab.value}
                                    onClick={() => {
                                        setActiveTab(tab.value);
                                        setActiveFilter('all');
                                    }}
                                    className={`px-4 py-2 text-sm font-semibold rounded-md whitespace-nowrap transition-all ${activeTab === tab.value
                                            ? 'bg-white text-slate-900 shadow-sm'
                                            : 'text-slate-500 hover:text-slate-700'
                                        }`}
                                >
                                    {tab.label} ({tab.count})
                                </button>
                            ))}
                        </div>
                    </div>

                    {/* Filter Tabs */}
                    {/* <div className="mb-6 overflow-x-auto pb-2">
                        <div className="inline-flex p-1 bg-slate-100 rounded-lg border border-slate-200">
                            {filterTabs.map((tab) => (
                                <button
                                    key={tab.value}
                                    onClick={() => {
                                        setActiveFilter(tab.value);
                                        setPage(1);
                                    }}
                                    className={`px-4 py-2 text-sm font-semibold rounded-md whitespace-nowrap transition-all ${
                                        activeFilter === tab.value
                                            ? 'bg-white text-slate-900 shadow-sm'
                                            : 'text-slate-500 hover:text-slate-700'
                                    }`}
                                >
                                    {tab.label}
                                </button>
                            ))}
                        </div>
                    </div> */}

                    {/* Search Bar */}
                    <div className="flex items-center justify-between mb-6">
                        <input
                            type="text"
                            placeholder="Search order report"
                            className="flex-1 max-w-md px-4 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/20"
                        />
                        {/* <button className="ml-4 px-4 py-2 border border-gray-300 rounded-lg text-sm font-medium text-gray-700 hover:bg-gray-50">
                            Filter
                        </button> */}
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
                                            <th className="text-left py-3 px-4 text-xs font-semibold text-gray-700 uppercase">Order Id</th>
                                            <th className="text-left py-3 px-4 text-xs font-semibold text-gray-700 uppercase">Transcation ID</th>
                                            <th className="text-left py-3 px-4 text-xs font-semibold text-gray-700 uppercase">Tracking ID</th>
                                            {/* <th className="text-left py-3 px-4 text-xs font-semibold text-gray-700 uppercase">Product Name</th> */}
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
                                                    {order.id}
                                                </td>
                                                 <td className="py-4 px-4 text-sm font-medium text-gray-900">
                                                    {order.auth_transaction_id}
                                                </td>
                                                  <td className="py-4 px-4 text-sm font-medium text-gray-900">
                                                    {order.tracking_id}
                                                </td>
                                                {/* <td className="py-4 px-4 text-sm text-gray-600">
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
                                                </td> */}
                                                <td className="py-4 px-4 text-sm text-gray-600">
                                                    {formatDate(order.created_at)}
                                                </td>
                                                <td className="py-4 px-4 text-sm font-semibold text-gray-900">
                                                    ${calculateTotal(order.product_detail).toFixed(2)}
                                                </td>
                                                <td className="py-4 px-4">
                                                    <StatusBadge status={order.order_status} orderId={order.id} showDropdown={true} isOnBehalf={activeTab === 'behalf'} allowedStatuses={['in_progress']} />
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
                                <svg xmlns="http://www.w3.org/2000/svg" width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="text-gray-400">
                                    <circle cx="9" cy="21" r="1" /><circle cx="20" cy="21" r="1" /><path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6" />
                                </svg>
                            </div>
                            <h3 className="text-xl font-bold text-gray-900 mb-2">No orders found</h3>
                            <p className="text-gray-500">
                                No orders have been placed for this service provider yet.
                            </p>
                        </div>
                    )}
                </div>
            </div>

            {/* Catalog Requests Modal */}
            <ProductRequestsModal
                isOpen={isCatalogModalOpen}
                onClose={() => setIsCatalogModalOpen(false)}
                selectedAgent={{ id: agent.id, name: `${agent.first_name} ${agent.last_name}` }}
                selectedProvider={{ id: provider.id, name: `${provider.first_name} ${provider.last_name}` }}
                hidePending={true}
            />
        </div>
    );
};

export default ServiceProviderDetailView;
