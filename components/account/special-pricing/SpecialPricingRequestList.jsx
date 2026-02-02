import React, { useState } from 'react';
import { useServiceProviders } from '@/lib/hooks/useServiceProviders';
import { getAuthUser } from '@/lib/utils/auth';
import SpecialPricingRequestModal from './SpecialPricingRequestModal';
import ViewRequestsModal from './ViewRequestsModal';

// --- Icons ---
const EyeIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M2 12s3-7 10-7 10 7 10 7-3 7-10 7-10-7-10-7Z" />
        <circle cx="12" cy="12" r="3" />
    </svg>
);
const MailIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2-2-2z" /><polyline points="22,6 12,13 2,6" />
    </svg>
);

const PhoneIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
    </svg>
);

const DollarSignIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <line x1="12" y1="1" x2="12" y2="23" />
        <path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6" />
    </svg>
);

// Loading Spinner Component
const LoadingSpinner = () => (
    <div className="flex items-center justify-center py-20">
        <svg className="animate-spin h-10 w-10 text-blue-900" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
        </svg>
    </div>
);

// Service Provider Row Component
const ServiceProviderRow = ({ provider, onRequestPricing, onViewHistory }) => {
    const getInitials = (firstName, lastName) => {
        return `${firstName?.[0] || ''}${lastName?.[0] || ''}`.toUpperCase();
    };

    const formatAddress = (provider) => {
        const parts = [provider.street, provider.state, provider.zip_code].filter(Boolean);
        return parts.join(', ') || 'N/A';
    };

    const isRequestDisabled = provider.approval_status === 'pending' || provider.status === 'inactive' || provider.approval_status === 'disapproved';

    return (
        <tr className="hover:bg-gray-50/30 transition-colors">
            {/* Details */}
            <td className="py-6 px-6">
                <div className="flex items-center gap-4">
                    <div className="w-10 h-10 rounded-full bg-blue-50 flex items-center justify-center text-blue-900 font-bold text-xs">
                        {getInitials(provider.first_name, provider.last_name)}
                    </div>
                    <div>
                        <div className="font-bold text-gray-900 text-sm">
                            {provider.first_name} {provider.last_name}
                        </div>
                        <div className="text-[11px] text-gray-400 mt-0.5">{provider.group || 'N/A'}</div>
                    </div>
                </div>
            </td>

            {/* Address */}
            <td className="py-6 px-6">
                <div>
                    <div className="font-bold text-gray-900 text-sm">{provider.group || 'N/A'}</div>
                    <div className="text-[11px] text-gray-400 mt-0.5 max-w-[180px] leading-relaxed">
                        {formatAddress(provider)}
                    </div>
                </div>
            </td>

            {/* Contact */}
            <td className="py-6 px-6">
                <div className="space-y-1.5">
                    <div className="flex items-center gap-2 text-gray-400">
                        <MailIcon />
                        <span className="text-[11px] font-medium">{provider.email || 'N/A'}</span>
                    </div>
                    <div className="flex items-center gap-2 text-gray-400">
                        <PhoneIcon />
                        <span className="text-[11px] font-medium">{provider.phone || 'N/A'}</span>
                    </div>
                </div>
            </td>

            {/* Status */}
            <td className="py-6 px-6">
                <span className={`px-3 py-1 text-[11px] font-bold rounded-full ${provider.status === 'active'
                        ? 'bg-green-50 text-green-600'
                        : 'bg-gray-100 text-gray-600'
                    }`}>
                    {provider.status === 'active' ? 'Active' : 'Inactive'}
                </span>
            </td>

            {/* Actions */}
            <td className="py-6 px-6">
                <div className="flex items-center gap-3">
                    <button
                        onClick={() => onRequestPricing(provider)}
                        disabled={isRequestDisabled}
                        className={`px-4 py-2 rounded-md font-medium text-xs flex items-center gap-2 transition-colors shadow-sm ${isRequestDisabled
                                ? 'bg-gray-100 text-gray-400 cursor-not-allowed'
                                : 'bg-[#0f3460] text-white hover:bg-[#0a2342] hover:cursor-pointer'
                            }`}
                        title={isRequestDisabled ? "Pricing request unavailable for inactive or pending providers" : "Request Special Pricing"}
                    >
                        <DollarSignIcon />
                        Request Pricing
                    </button>
                    <button
                        onClick={() => onViewHistory(provider)}
                        className="p-2 text-slate-400 hover:text-blue-600 hover:bg-blue-50 transition-colors rounded-lg flex items-center justify-center cursor-pointer"
                        title="View Request History"
                    >
                        <EyeIcon />
                    </button>
                </div>
            </td>
        </tr>
    );
};

const SpecialPricingRequestList = () => {
    const [selectedProvider, setSelectedProvider] = useState(null);
    const [modalOpen, setModalOpen] = useState(false);
    const [viewHistoryModalOpen, setViewHistoryModalOpen] = useState(false);

    const user = getAuthUser();
    const salesAgentId = user?.id || user?.user_id;

    // Fetch service providers
    const { data, isLoading, error } = useServiceProviders(salesAgentId);
    const providers = Array.isArray(data) ? data : (data?.data || data?.providers || []);

    // Handle Request Pricing
    const handleRequestPricing = (provider) => {
        setSelectedProvider(provider);
        setModalOpen(true);
    };

    // Handle View History
    const handleViewHistory = (provider) => {
        setSelectedProvider(provider);
        setViewHistoryModalOpen(true);
    };

    // Close Modals
    const handleCloseModal = () => {
        setModalOpen(false);
        setViewHistoryModalOpen(false);
        setSelectedProvider(null);
    };

    return (
        <div className="w-full animate-fadeIn">
            {/* Header Area */}
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-10">
                <div>
                    <h2 className="text-3xl font-bold text-gray-900 mb-2">Request Special Pricing</h2>
                    <p className="text-gray-400 text-sm">Request custom pricing for your service providers.</p>
                </div>
            </div>

            {/* Error State */}
            {error && (
                <div className="bg-red-50 border border-red-200 text-red-700 px-6 py-4 rounded-lg mb-6">
                    <p className="font-medium">Error loading service providers</p>
                    <p className="text-sm mt-1">{error?.message || 'Something went wrong'}</p>
                </div>
            )}

            {/* Table Area */}
            <div className="bg-white rounded-lg overflow-x-auto shadow-sm border border-gray-50">
                <table className="w-full min-w-[1000px] border-collapse">
                    <thead>
                        <tr className="bg-gray-50/50">
                            <th className="text-left py-4 px-6 text-[13px] font-medium text-gray-400">Provider Details</th>
                            <th className="text-left py-4 px-6 text-[13px] font-medium text-gray-400">Address</th>
                            <th className="text-left py-4 px-6 text-[13px] font-medium text-gray-400">Contact Info</th>
                            <th className="text-left py-4 px-6 text-[13px] font-medium text-gray-400">Status</th>
                            <th className="text-left py-4 px-6 text-[13px] font-medium text-gray-400">Actions</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-100">
                        {isLoading ? (
                            <tr>
                                <td colSpan="5">
                                    <LoadingSpinner />
                                </td>
                            </tr>
                        ) : providers.length === 0 ? (
                            <tr>
                                <td colSpan="5" className="py-12 text-center text-gray-400">
                                    No service providers found. Please add service providers first.
                                </td>
                            </tr>
                        ) : (
                            providers?.map((provider) => (
                                <ServiceProviderRow
                                    key={provider.user_id || provider.id}
                                    provider={provider}
                                    onRequestPricing={handleRequestPricing}
                                    onViewHistory={handleViewHistory}
                                />
                            ))
                        )}
                    </tbody>
                </table>
            </div>

            {/* Special Pricing Request Modal */}
            {modalOpen && selectedProvider && (
                <SpecialPricingRequestModal
                    provider={selectedProvider}
                    onClose={handleCloseModal}
                />
            )}

            {/* View Request History Modal */}
            {viewHistoryModalOpen && selectedProvider && (
                <ViewRequestsModal
                    provider={selectedProvider}
                    onClose={handleCloseModal}
                />
            )}
        </div>
    );
};

export default SpecialPricingRequestList;
