"use client";

import React, { useState } from 'react';
import { useOrders } from '@/lib/hooks/useOrder';
import { ArrowLeft, Mail, Phone, User, ShoppingCart } from 'lucide-react';
import { updateSalesAgent } from '@/lib/api/salesAgentApi';
import toast from 'react-hot-toast';
import SalesAgentOrderHistory from './SalesAgentOrderHistory';
import SalesAgentServiceProviders from './SalesAgentServiceProviders';
import ServiceProviderDetailView from './ServiceProviderDetailView';
import OrderDetails from '@/components/account/OrderDetails';

// Loading Spinner Component
const LoadingSpinner = () => (
    <div className="flex items-center justify-center py-8">
        <svg className="animate-spin h-8 w-8 text-blue-900" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
        </svg>
    </div>
);

const SalesAgentDetailView = ({ agent, onBack }) => {
    const [activeTab, setActiveTab] = useState('service-providers'); // 'order-history' or 'service-providers'
    const [agentStatus, setAgentStatus] = useState(agent.status);
    const [currentView, setCurrentView] = useState('main'); // 'main' | 'provider-detail' | 'order-detail'
    const [selectedProvider, setSelectedProvider] = useState(null);
    const [selectedOrder, setSelectedOrder] = useState(null);

    // Fetch total orders count for this sales agent
    const { data: ordersData, isLoading: isLoadingOrders } = useOrders({
        sale_agent_id: agent.id,
        page: 1,
        page_size: 1, // We only need the count, not the actual data
    });

    const totalOrders = ordersData?.total_count || 0;
    const totalServiceProviders = agent.service_providers_count || 0;

    // Handle status change
    const handleStatusChange = async (newStatus) => {
        try {
            await updateSalesAgent(agent.id, { status: newStatus });
            setAgentStatus(newStatus);
            toast.success(`Status updated to ${newStatus}!`);
        } catch (error) {
            toast.error(error.message || 'Failed to update status');
        }
    };

    // Navigation handlers
    const handleViewProvider = (provider) => {
        setSelectedProvider(provider);
        setCurrentView('provider-detail');
    };

    const handleViewOrder = (order) => {
        setSelectedOrder(order);
        setCurrentView('order-detail');
    };

    const handleBackToMain = () => {
        setCurrentView('main');
        setSelectedProvider(null);
        setSelectedOrder(null);
    };

    // If viewing provider details
    if (currentView === 'provider-detail' && selectedProvider) {
        return (
            <ServiceProviderDetailView
                provider={selectedProvider}
                agent={agent}
                onBack={handleBackToMain}
                onViewOrder={handleViewOrder}
            />
        );
    }

    // If viewing order details
    if (currentView === 'order-detail' && selectedOrder) {
        return <OrderDetails order={selectedOrder} onBack={handleBackToMain} />;
    }

    return (
        <div className="space-y-6 animate-fadeIn">
            {/* Back Button */}
            <button
                onClick={onBack}
                className="flex items-center gap-2 text-gray-600 hover:text-gray-900 transition-all duration-200 hover:gap-3"
            >
                <ArrowLeft size={20} />
                <span className="font-medium">Back to Distributors List</span>
            </button>

            {/* Header */}
            <div>
                <h2 className="text-2xl font-bold text-slate-900">Distributor Details</h2>
            </div>

            {/* Stats Cards */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            
                {/* <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
                    <h4 className="text-md font-medium text-slate-500">Total Orders</h4>
                    <div className="mt-4">
                        {isLoadingOrders ? (
                            <LoadingSpinner />
                        ) : (
                            <span className="text-4xl font-bold text-slate-900">{totalOrders}</span>
                        )}
                    </div>
                </div> */}

                {/* Total Service Providers */}
                <div className="bg-white p-6 rounded-2xl border border-slate-200 max-w-lg shadow-sm">
                    <h4 className="text-md font-medium text-slate-500">Total Service Providers</h4>
                    <div className="mt-4 flex items-center justify-between">
                        <span className="text-4xl font-bold text-slate-900">{totalServiceProviders}</span>
                    </div>
                </div>
            </div>

            {/* Agent Info Card */}
            <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
                <div className="p-6">
                    <div className="flex items-start justify-between">
                        {/* Left side - Agent Details */}
                        <div className="flex items-center gap-4">
                            {/* Avatar */}
                            <div className="w-20 h-20 rounded-full bg-blue-100 flex items-center justify-center">
                                <span className="text-2xl font-bold text-blue-900">
                                    {agent.first_name?.[0]}{agent.last_name?.[0]}
                                </span>
                            </div>

                            {/* Info */}
                            <div className="space-y-3">
                                <div>
                                    <h3 className="text-2xl font-bold text-gray-900">
                                        {agent.first_name} {agent.last_name}
                                    </h3>
                                </div>

                                <div className="flex items-center gap-6 text-sm text-gray-600">
                                    <div className="flex items-center gap-2">
                                        <Phone size={16} className="text-gray-400" />
                                        <span>{agent.phone}</span>
                                    </div>
                                    <div className="flex items-center gap-2">
                                        <Mail size={16} className="text-gray-400" />
                                        <span>{agent.email}</span>
                                    </div>
                                </div>

                                {/* <div className="flex items-center gap-2 text-sm text-gray-600">
                                    <User size={16} className="text-gray-400" />
                                    <span>User ID: <span className="font-medium text-gray-900">ID-{agent.id}</span></span>
                                </div> */}
                            </div>
                        </div>

                        {/* Right side - Status Dropdown */}
                        <div>
                            <select
                                value={agentStatus}
                                onChange={(e) => handleStatusChange(e.target.value)}
                                className="px-4 py-2 border border-slate-200 rounded-lg text-sm font-semibold text-gray-900 focus:outline-none focus:ring-2 focus:ring-slate-200 cursor-pointer bg-white"
                            >
                                <option value="active">Active</option>
                                <option value="inactive">Inactive</option>
                            </select>
                        </div>
                    </div>
                </div>
            </div>

            {/* Tabs */}
            <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden p-6">
                {/* Tab Headers */}
                <div className="mb-6">
                    <div className="inline-flex p-1 bg-slate-100 rounded-lg border border-slate-200">
                        {/* <button
                            onClick={() => setActiveTab('order-history')}
                            className={`px-6 py-2 text-sm font-semibold rounded-md transition-all ${
                                activeTab === 'order-history'
                                ? 'bg-white text-slate-900 shadow-sm'
                                : 'text-slate-500 hover:text-slate-700'
                            }`}
                        >
                            Order History
                        </button> */}
                        <button
                            // onClick={() => setActiveTab('service-providers')}
                            className={`px-6 py-2 text-sm font-semibold rounded-md transition-all ${
                                activeTab === 'service-providers'
                                ? 'bg-white text-slate-900 shadow-sm'
                                : 'text-slate-500 hover:text-slate-700'
                            }`}
                        >
                            Service Providers
                        </button>
                    </div>
                </div>

                {/* Tab Content */}
                <div>
                    {activeTab === 'order-history' && (
                        <SalesAgentOrderHistory
                            agent={agent}
                            onViewOrder={handleViewOrder}
                        />
                    )}
                    {activeTab === 'service-providers' && (
                        <SalesAgentServiceProviders
                            agent={agent}
                            onViewProvider={handleViewProvider}
                        />
                    )}
                </div>
            </div>
        </div>
    );
};

export default SalesAgentDetailView;
