"use client"

/**
 * Order Management Component
 *
 * Complete order management interface with stats, filters, and data table
 */

import React, { useState } from 'react';
import { MoreVertical, Eye } from 'lucide-react';
import StatsCard from '../dashboard/StatsCard';
import OrderFilters from '../reusable/OrderFilters';
import StatusBadge from '../reusable/StatusBadge';
import SearchBar from '../reusable/SearchBar';
import { Filter } from 'lucide-react';
import { useAdminOrders } from '@/lib/hooks/useOrder';
import OrderDetailModalAdmin from './OrderDetailModalAdmin';

// Order type tabs configuration
const ORDER_TABS = [
  { label: 'All Orders', value: '', icon: 'all' },
  // { label: 'Distributor', value: 'sale_agents', icon: 'distributor' },
  { label: 'Individual Service Provider', value: 'independent_service_provider', icon: 'independent' },
  { label: 'Service Provider(by distributor)', value: 'dependent_service_provider', icon: 'dependent' },
  { label: 'Service Provider( by admin )', value: 'placed_for_providers', icon: 'admin' },
];

const OrderManagement = () => {
  const [activeFilter, setActiveFilter] = useState('all');
  const [activeTab, setActiveTab] = useState(''); // Order type filter tab
  const [searchQuery, setSearchQuery] = useState('');
  const [currentPage, setCurrentPage] = useState(1);
  const [selectedOrder, setSelectedOrder] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [adminId, setAdminId] = useState(null);

  React.useEffect(() => {
    const adminUserData = localStorage.getItem('admin_user');
    if (adminUserData) {
      const adminUser = JSON.parse(adminUserData);
      setAdminId(adminUser?.id || adminUser?.user_id);
    }
  }, []);

  const itemsPerPage = 10;

  // Fetch orders using React Query hook
  const { data: response, isLoading: loading, error: queryError } = useAdminOrders({
    page: currentPage,
    pageSize: itemsPerPage,
    status: activeFilter === 'all' ? '' : activeFilter,
    search: searchQuery,
    orderFilter: activeTab,
    adminId: adminId,
  });

  // Extract orders data from response
  const ordersResponse = response?.orders || {};
  const orders = ordersResponse.data || [];
  const pagination = {
    total_count: ordersResponse.total_count || 0,
    total_pages: ordersResponse.total_pages || 0,
    current_page: ordersResponse.current_page || 1,
    page_size: ordersResponse.page_size || 10,
    has_next: ordersResponse.has_next || false,
    has_previous: ordersResponse.has_previous || false,
  };

  // Transform API data to table format
  const ordersData = orders.map((order) => ({
    id: order.id,
    orderId: order.id,
    distributorName: activeTab === 'placed_for_providers'
      ? (order.admin_name || 'Admin')
      : (order.sale_agent_name || "---"),
    serviceProviderName: order.sale_agent_name,
    transactionId: order.auth_transaction_id,
    trackingId: order.tracking_id,
    clinic_practice: order.clinic_practice,
    productName: order.product_detail && order.product_detail.length > 0
      ? order.product_detail.map(p => `${p.product_name}`).join(', ')
      : 'N/A',
    productSku: order.product_detail && order.product_detail.length > 0
      ? `${order.product_detail.length} item(s)`
      : 'N/A',
    date: new Date(order.created_at).toLocaleDateString('en-US', {
      year: 'numeric',
      month: '2-digit',
      day: '2-digit'
    }),
    serviceProvider: `${order.name} ${order.sur_name}` || 'N/A',
    amount: `$${parseFloat(order.payment_amount).toFixed(2)}`,
    provider: order.service_provider_name,
    status: order.order_status,
    behalf: order.behalf || false,
  }));

  const error = queryError?.message || null;

  // Stats data from API
  const statsData = [
    {
      title: 'Total Orders',
      value: pagination.total_count.toString(),
      trend: '',
      trendValue: '',
      isPositive: true,
      subValue: 'All time'
    }
  ];

  const filters = [
    { label: 'All order', value: 'all', count: pagination.total_count },
    { label: 'Completed', value: 'completed' },
    { label: 'Pending', value: 'pending' },
    { label: 'Processing', value: 'in_progress' },
    { label: 'Shipped', value: 'shipped' },
    { label: 'Cancelled', value: 'cancelled' }
  ];

  // Use API pagination data
  const totalPages = pagination.total_pages;
  const startIndex = (pagination.current_page - 1) * pagination.page_size;

  const generatePageNumbers = () => {
    const pages = [];
    const maxVisible = 5;

    if (totalPages <= maxVisible + 2) {
      for (let i = 1; i <= totalPages; i++) {
        pages.push(i);
      }
    } else {
      pages.push(1);
      if (currentPage > 3) pages.push('...');

      const start = Math.max(2, currentPage - 1);
      const end = Math.min(totalPages - 1, currentPage + 1);

      for (let i = start; i <= end; i++) {
        pages.push(i);
      }

      if (currentPage < totalPages - 2) pages.push('...');
      pages.push(totalPages);
    }

    return pages;
  };

  // Handle order row click
  const handleOrderClick = (orderId) => {
    const order = orders.find(o => o.id === orderId);
    if (order) {
      setSelectedOrder(order);
      setIsModalOpen(true);
    }
  };

  return (
    <div className="p-6 bg-slate-50 min-h-screen">
      <div className="flex items-center justify-between">
        <h2 className="text-2xl pb-3 font-bold text-slate-900">Orders Management</h2>

      </div>
      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-6">
        {statsData.map((stat, index) => (
          <div key={index} className="relative">
            <StatsCard {...stat} />
            {/* <button className="absolute top-4 right-4 p-1 text-slate-400 hover:text-slate-600 transition-colors">
              <MoreVertical size={18} />
            </button> */}
          </div>
        ))}
      </div>

      {/* Orders Table Container */}
      <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
        {/* Search Bar & Tabs Row */}
        <div className="p-4 border-b border-slate-100 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-4">
          {/* Order Type Tabs - Button Style */}
          <div className="flex items-center gap-1 p-1 bg-slate-100 rounded-xl overflow-x-auto w-full lg:w-auto">
            {ORDER_TABS.map((tab) => (
              <button
                key={tab.value}
                onClick={() => {
                  setActiveTab(tab.value);
                  setCurrentPage(1);
                }}
                className={`flex items-center gap-2 px-4 py-2.5 text-sm font-medium whitespace-nowrap rounded-lg transition-all ${activeTab === tab.value
                  ? 'bg-white text-slate-900 shadow-sm'
                  : 'text-slate-500 hover:text-slate-700 hover:bg-slate-50'
                  }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          {/* Search Bar */}
          <div className="flex items-center gap-3 w-full lg:w-auto lg:max-w-md">
            <SearchBar
              placeholder="Search order report"
              value={searchQuery}
              onChange={(value) => {
                setSearchQuery(value);
                setCurrentPage(1);
              }}
            />
            {/* <button className="p-2 border border-slate-200 rounded-lg text-slate-500 hover:bg-slate-50">
              <Filter size={18} />
            </button> */}
          </div>
        </div>



        {/* Loading State */}
        {loading && (
          <div className="p-12 text-center">
            <div className="inline-block animate-spin rounded-full h-8 w-8 border-b-2 border-slate-900"></div>
            <p className="mt-4 text-slate-600">Loading orders...</p>
          </div>
        )}

        {/* Error State */}
        {error && !loading && (
          <div className="p-12 text-center">
            <p className="text-red-600 mb-4">{error}</p>
            <button
              onClick={() => window.location.reload()}
              className="px-4 py-2 bg-slate-900 text-white rounded-lg hover:bg-slate-800"
            >
              Retry
            </button>
          </div>
        )}

        {/* Table */}
        {!loading && !error && (
          <>
            <div className="overflow-x-auto">
              <table className="w-full text-left mb-20">
                <thead>
                  <tr className="bg-slate-50 border-b  border-slate-100">
                    <th className="px-6 py-4 text-[13px] font-semibold text-slate-600">No.</th>
                    <th className="px-6 py-4 text-[13px] font-semibold text-slate-600">Order Id</th>
                    <th className="px-6 py-4 text-[13px] font-semibold text-slate-600">Distributor Name</th>
                    <th className="px-6 py-4 text-[13px] font-semibold text-slate-600">Service Provider</th>
                    <th className="px-6 py-4 text-[13px] font-semibold text-slate-600">Clinic/Practice Name</th>
                    <th className="px-6 py-4 text-[13px] font-semibold text-slate-600">Product Name</th>

                    <th className="px-6 py-4 text-[13px] font-semibold text-slate-600">Transaction Id</th>
                    <th className="px-6 py-4 text-[13px] font-semibold text-slate-600">Tracking Id</th>
                    <th className="px-6 py-4 text-[13px] font-semibold text-slate-600">Date</th>
                    <th className="px-6 py-4 text-[13px] font-semibold text-slate-600">Amount ($)</th>
                    {/* {activeTab === 'sale_agents' && (
                      <th className="px-6 py-4 text-[13px] font-semibold text-slate-600">Service Provider</th>
                    )} */}
                    <th className="px-6 py-4 text-[13px] font-semibold text-slate-600">Status</th>
                    <th className="px-6 py-4 text-[13px] font-semibold text-slate-600">Action</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-50">
                  {ordersData.length === 0 ? (
                    <tr>
                      <td colSpan={activeTab === 'sale_agents' ? "10" : "9"} className="px-6 py-12 text-center text-slate-400">
                        No orders found
                      </td>
                    </tr>
                  ) : (
                    ordersData.map((order, index) => (
                      <tr
                        key={order.id}
                        className="hover:bg-slate-50/50 transition-colors"
                      >


                        <td className="px-6 py-4 text-sm text-slate-600">
                          {startIndex + index + 1}
                        </td>
                        <td className="px-6 py-4 text-sm font-medium text-slate-700">
                          {order.orderId}
                        </td>
                        <td className="px-6 py-4 text-sm font-medium text-slate-700">
                          {order.distributorName}
                        </td>
                        <td className="px-6 py-4 text-sm text-slate-600">
                          {order.provider || order.serviceProvider || "N/A"}
                        </td>
                        <td className="px-6 py-4 text-sm font-medium text-slate-700">
                          {order.clinic_practice}
                        </td>
                        <td className="px-6 py-4">
                          <div className="flex items-center gap-3">
                            {/* <div className="w-10 h-10 rounded-lg bg-slate-100 flex items-center justify-center">
                              <div className="w-6 h-6 bg-slate-200 rounded"></div>
                            </div> */}
                            <div>
                              <p className="text-sm font-medium text-slate-700">{order.productName}</p>
                              <p className="text-xs text-slate-400">{order.productSku}</p>
                            </div>
                          </div>
                        </td>
                        <td className="px-6 py-4 text-sm text-slate-600">{order.transactionId}</td>
                        <td className="px-6 py-4 text-sm text-slate-600">{order.trackingId}</td>
                        <td className="px-6 py-4 text-sm text-slate-600">{order.date}</td>
                        <td className="px-6 py-4 text-sm font-semibold text-slate-700">{order.amount}</td>
                        {activeTab === 'sale_agents' && (
                          <td className="px-6 py-4 text-sm text-slate-600">
                            {order.provider || '--'}
                          </td>
                        )}
                        <td className="px-6 py-4">
                          <StatusBadge status={order.status} orderId={order.id} showDropdown={true} isOnBehalf={order.behalf} allowedStatuses={['in_progress']} />
                        </td>
                        <td className="px-6 py-4">
                          <button
                            onClick={(e) => {
                              e.stopPropagation();
                              handleOrderClick(order.id);
                            }}
                            className="p-2 text-slate-600 hover:text-slate-900 hover:bg-slate-100 rounded-lg transition-colors"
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
            {totalPages > 1 && (
              <div className="p-4 border-t border-slate-100 flex items-center justify-between">
                <button
                  onClick={() => setCurrentPage(currentPage - 1)}
                  disabled={!pagination.has_previous}
                  className="flex items-center gap-2 px-4 py-2 text-sm font-medium text-slate-600 hover:text-slate-900 disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  ← Previous
                </button>

                <div className="flex items-center gap-1">
                  {generatePageNumbers().map((page, i) => {
                    if (page === '...') {
                      return (
                        <span key={i} className="w-8 h-8 flex items-center justify-center text-slate-400">
                          ...
                        </span>
                      );
                    }

                    return (
                      <button
                        key={i}
                        onClick={() => setCurrentPage(page)}
                        className={`w-8 h-8 flex items-center justify-center rounded-lg text-sm font-medium transition-colors ${currentPage === page
                          ? 'bg-slate-900 text-white'
                          : 'text-slate-500 hover:bg-slate-50'
                          }`}
                      >
                        {page}
                      </button>
                    );
                  })}
                </div>

                <button
                  onClick={() => setCurrentPage(currentPage + 1)}
                  disabled={!pagination.has_next}
                  className="flex items-center gap-2 px-4 py-2 text-sm font-medium text-slate-600 hover:text-slate-900 disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  Next →
                </button>
              </div>
            )}
          </>
        )}
      </div>

      {/* Order Detail Modal */}
      <OrderDetailModalAdmin
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        order={selectedOrder}
      />
    </div>
  );
};

export default OrderManagement;
