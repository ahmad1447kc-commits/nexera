"use client"

import React, { useState, useEffect } from 'react';
import { getProductRequests } from '@/lib/api/specialPricingApi';
import { getAuthUser } from '@/lib/utils/auth';
import toast from 'react-hot-toast';

// --- Icons ---
const XIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M18 6 6 18" />
        <path d="m6 6 12 12" />
    </svg>
);

const CheckCircleIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#10b981" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"></path>
        <polyline points="22 4 12 14.01 9 11.01"></polyline>
    </svg>
);

const XCircleIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#ef4444" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="12" cy="12" r="10"></circle>
        <line x1="15" y1="9" x2="9" y2="15"></line>
        <line x1="9" y1="9" x2="15" y2="15"></line>
    </svg>
);

const ClockIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-amber-500">
        <circle cx="12" cy="12" r="10"></circle>
        <polyline points="12 6 12 12 16 14"></polyline>
    </svg>
);

const LoadingSpinner = () => (
    <div className="flex items-center justify-center py-10">
        <svg className="animate-spin h-8 w-8 text-[#0f3460]" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
        </svg>
    </div>
);

const RequestHistoryRow = ({ req }) => {
    const [isExpanded, setIsExpanded] = useState(false);

    // Check for tiers
    const productObj = req.product_object?.[0] || {};
    const tiers = productObj.tier_prices || [];
    const hasTiers = tiers.length > 0;

    return (
        <>
            <tr className={`hover:bg-gray-50/50 transition-colors ${isExpanded ? 'bg-gray-50' : ''}`}>
                <td className="py-4 font-bold text-sm text-gray-900 pl-2">
                    {req.product_name || `Product #${req.product_id}`}
                </td>
                <td className="py-4 text-sm text-gray-400">
                    {productObj.strength || 'N/A'}
                </td>
                <td className="py-4 text-sm text-gray-400">
                    $ {parseFloat(productObj.price || 0).toFixed(2)}
                </td>
                <td className="py-4">
                    <div className="flex flex-col">
                        <span className="text-sm font-bold text-gray-900">
                            $ {parseFloat(req.requested_price).toFixed(2)}
                        </span>
                        {hasTiers && (
                            <button
                                onClick={() => setIsExpanded(!isExpanded)}
                                className="text-[10px] text-blue-600 cursor-pointer hover:underline mt-0.5 flex items-center gap-1 bg-transparent border-none p-0"
                            >
                                {isExpanded ? 'Hide Tiers' : `+ ${tiers.length} Tiers`}
                            </button>
                        )}
                    </div>
                </td>
                <td className="py-4 text-[11px] text-gray-400 pr-2">
                    {req.created_at ? new Date(req.created_at).toLocaleDateString() : 'N/A'}
                </td>
            </tr>
            {isExpanded && hasTiers && (
                <tr className="bg-gray-50">
                    <td colSpan="5" className="px-4 py-3">
                        <div className="bg-white border border-gray-100 rounded-lg p-3 ml-8">
                            <h5 className="text-[10px] font-bold text-gray-400 uppercase mb-2">Tier Pricing Request Details</h5>
                            <div className="grid grid-cols-3 bg-gray-50 p-2 rounded-t-lg text-[10px] font-semibold text-gray-500">
                                <div>Qty Range</div>
                                <div>Standard Price</div>
                                <div>Requested Price</div>
                            </div>
                            <div className="divide-y divide-gray-50 border border-t-0 border-gray-100 rounded-b-lg">
                                {tiers.map((tier, idx) => (
                                    <div key={idx} className="grid grid-cols-3 p-2 text-xs">
                                        <div className="text-gray-600">
                                            {tier.min_quantity} - {tier.max_quantity || '+'}
                                        </div>
                                        <div className="text-gray-400">
                                            $ {parseFloat(tier.original_price || productObj.price || 0).toFixed(2)}
                                        </div>
                                        <div className="font-bold text-blue-700">
                                            $ {parseFloat(tier.price_per_unit).toFixed(2)}
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </td>
                </tr>
            )}
        </>
    );
};

const ViewRequestsModal = ({ provider, onClose }) => {
    const [activeTab, setActiveTab] = useState('approved');
    const [requests, setRequests] = useState([]);
    const [isLoading, setIsLoading] = useState(false);
    const [currentPage, setCurrentPage] = useState(1);
    const [pagination, setPagination] = useState(null);

    const user = getAuthUser();
    const salesAgentId = user?.id || user?.user_id;
    const providerId = provider?.id || provider?.user_id;

    const fetchRequests = async (status, page) => {
        setIsLoading(true);
        try {
            const response = await getProductRequests({
                saleAgentId: salesAgentId,
                serviceProviderId: providerId,
                status: status,
                page: page,
                pageSize: 5
            });
            setRequests(response.data || []);
            setPagination({
                currentPage: response.current_page,
                totalPages: response.total_pages,
                hasNext: response.has_next,
                hasPrevious: response.has_previous
            });
        } catch (error) {
            console.error('Error fetching requests:', error);
            toast.error('Failed to load request history');
        } finally {
            setIsLoading(false);
        }
    };

    useEffect(() => {
        fetchRequests(activeTab, 1);
    }, [activeTab]);

    const handlePageChange = (newPage) => {
        setCurrentPage(newPage);
        fetchRequests(activeTab, newPage);
    };

    return (
        <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/50 backdrop-blur-sm p-4">
            <div className="bg-white rounded-xl shadow-2xl max-w-3xl w-full max-h-[85vh] overflow-hidden flex flex-col animate-scaleUp">
                {/* Header */}
                <div className="px-6 py-5 border-b border-gray-100 flex items-center justify-between">
                    <div>
                        <h2 className="text-xl font-bold text-gray-900">Request History</h2>
                        <p className="text-sm text-gray-400 mt-0.5">
                            Special pricing history for {provider.first_name} {provider.last_name}
                        </p>
                    </div>
                    <button onClick={onClose} className="p-2 hover:cursor-pointer text-gray-400 hover:text-gray-900 transition-colors">
                        <XIcon />
                    </button>
                </div>

                {/* Tabs */}
                <div className="flex px-6 border-b border-gray-100">
                    <button
                        onClick={() => setActiveTab('pending')}
                        className={`py-4 px-6 text-sm font-bold hover:cursor-pointer transition-all relative ${activeTab === 'pending' ? 'text-amber-500' : 'text-gray-400 hover:text-gray-600'}`}
                    >
                        <div className="flex items-center gap-2 ">
                            <ClockIcon />
                            Pending
                        </div>
                        {activeTab === 'pending' && <div className="absolute bottom-0 left-0 w-full h-0.5 bg-amber-500" />}
                    </button>
                    <button
                        onClick={() => setActiveTab('approved')}
                        className={`py-4 px-6 text-sm font-bold hover:cursor-pointer transition-all relative ${activeTab === 'approved' ? 'text-green-600' : 'text-gray-400 hover:text-gray-600'}`}
                    >
                        <div className="flex items-center gap-2 ">
                            <CheckCircleIcon />
                            Approved
                        </div>
                        {activeTab === 'approved' && <div className="absolute bottom-0 left-0 w-full h-0.5 bg-green-600" />}
                    </button>
                    <button
                        onClick={() => setActiveTab('disapproved')}
                        className={`py-4 px-6 text-sm font-bold transition-all hover:cursor-pointer relative ${activeTab === 'disapproved' ? 'text-red-600' : 'text-gray-400 hover:text-gray-600'}`}
                    >
                        <div className="flex items-center gap-2 ">
                            <XCircleIcon />
                            Disapproved
                        </div>
                        {activeTab === 'disapproved' && <div className="absolute bottom-0 left-0 w-full h-0.5 bg-red-600" />}
                    </button>
                </div>

                {/* Content */}
                <div className="flex-1 overflow-y-auto p-6">
                    {isLoading ? (
                        <LoadingSpinner />
                    ) : requests.length === 0 ? (
                        <div className="text-center py-20">
                            <div className="w-16 h-16 bg-gray-50 rounded-full flex items-center justify-center mx-auto mb-4">
                                {activeTab === 'approved' ? <CheckCircleIcon /> : activeTab === 'disapproved' ? <XCircleIcon /> : <ClockIcon />}
                            </div>
                            <h3 className="text-gray-900 font-bold">No {activeTab} requests</h3>
                            <p className="text-gray-400 text-sm mt-1">There are no requests with this status in history.</p>
                        </div>
                    ) : (
                        <table className="w-full">
                            <thead>
                                <tr className="text-[11px] font-bold text-gray-400 uppercase tracking-wider border-b border-gray-50">
                                    <th className="text-left pb-3">Product</th>
                                    <th className="text-left pb-3">Strength</th>
                                    <th className="text-left pb-3">Original</th>
                                    <th className="text-left pb-3">Requested</th>
                                    <th className="text-left pb-3">Date</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-gray-50">
                                {requests.map((req) => (
                                    <RequestHistoryRow key={req.id} req={req} />
                                ))}
                            </tbody>
                        </table>
                    )}
                </div>

                {/* Pagination */}
                {pagination && pagination.totalPages > 1 && (
                    <div className="px-6 py-4 border-t border-gray-100 flex items-center justify-between">
                        <span className="text-[11px] text-gray-400 font-bold">PAGE {pagination.currentPage} OF {pagination.totalPages}</span>
                        <div className="flex gap-2">
                            <button
                                disabled={!pagination.hasPrevious}
                                onClick={() => handlePageChange(pagination.currentPage - 1)}
                                className="px-3 py-1 border border-gray-200 rounded text-[11px] font-bold disabled:opacity-50"
                            >
                                PREVIOUS
                            </button>
                            <button
                                disabled={!pagination.hasNext}
                                onClick={() => handlePageChange(pagination.currentPage + 1)}
                                className="px-3 py-1 border border-gray-200 rounded text-[11px] font-bold disabled:opacity-50"
                            >
                                NEXT
                            </button>
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
};

export default ViewRequestsModal;
