/**
 * Product Requests Modal Component
 * Modal displaying pricing requests for a specific agent and service provider
 */

'use client';

import React, { useState, useEffect } from 'react';
import { X } from 'lucide-react';
import toast from 'react-hot-toast';
import TabGroup from '../reusable/TabGroup';
import Pagination from '../reusable/Pagination';
import PricingRequestTable from './PricingRequestTable';
import RequestStatsCard from './RequestStatsCard';
import {
  getProductRequests,
  approveProductRequest,
  disapproveProductRequest,
} from '@/lib/api/specialPricingApi';

/**
 * @param {Object} props
 * @param {boolean} props.isOpen - Modal open state
 * @param {function} props.onClose - Close handler
 * @param {Object} props.selectedAgent - Selected sales agent data
 * @param {Object} props.selectedProvider - Selected service provider data
 * @param {boolean} [props.hidePending] - Hide pending tab (default: false)
 */
const ProductRequestsModal = ({ isOpen, onClose, selectedAgent, selectedProvider, hidePending = false }) => {
  const [activeTab, setActiveTab] = useState(hidePending ? 'approved' : 'pending');
  const [requests, setRequests] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [processingRequestId, setProcessingRequestId] = useState(null);
  const [processingAction, setProcessingAction] = useState(null); // 'approve' or 'disapprove'
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [counts, setCounts] = useState({
    pending: 0,
    approved: 0,
    disapproved: 0,
  });

  // Build tabs based on hidePending prop
  const tabs = hidePending
    ? [
      { id: 'approved', label: `Approved (${counts.approved})` },
      { id: 'disapproved', label: `Disapproved (${counts.disapproved})` },
    ]
    : [
      { id: 'pending', label: `Pending (${counts.pending})` },
      { id: 'approved', label: `Approved (${counts.approved})` },
      { id: 'disapproved', label: `Disapproved (${counts.disapproved})` },
    ];

  // Fetch product requests
  const fetchRequests = async () => {
    if (!selectedAgent || !selectedProvider) return;

    setIsLoading(true);
    try {
      const response = await getProductRequests({
        saleAgentId: selectedAgent.id,
        serviceProviderId: selectedProvider.id,
        status: activeTab,
        page: currentPage,
        pageSize: 10,
      });

      setRequests(response.data || []);
      setTotalPages(response.total_pages || 1);
      setCounts({
        pending: response.pending_count || 0,
        approved: response.approved_count || 0,
        disapproved: response.disapproved_count || 0,
      });
    } catch (error) {
      console.error('Error fetching product requests:', error);
      toast.error('Failed to fetch product requests');
    } finally {
      setIsLoading(false);
    }
  };

  // Fetch requests when modal opens or filters change
  useEffect(() => {
    if (isOpen && selectedAgent && selectedProvider) {
      fetchRequests();
    }
  }, [isOpen, selectedAgent, selectedProvider, activeTab, currentPage]);

  // Reset state when modal closes
  useEffect(() => {
    if (!isOpen) {
      setActiveTab(hidePending ? 'approved' : 'pending');
      setCurrentPage(1);
      setRequests([]);
    }
  }, [isOpen, hidePending]);

  // Handle approve
  const handleApprove = async (requestId) => {
    // VALIDATION: Check if request has tiers but missing/invalid base special price
    const request = requests.find(r => r.id === requestId);
    if (request) {
      const productVariant = request.product_object?.[0] || {};
      const hasTiers = productVariant.tier_prices && productVariant.tier_prices.length > 0;
      const requestedPrice = parseFloat(request.requested_price || 0);

      if (hasTiers && requestedPrice <= 0) {
        toast.error('Cannot approve: Special Price is required when Tier Pricing is set.');
        return;
      }
    }

    setProcessingRequestId(requestId);
    setProcessingAction('approve');
    try {
      await approveProductRequest(requestId);
      toast.success('Request approved successfully');
      fetchRequests();
    } catch (error) {
      console.error('Error approving request:', error);
      toast.error('Failed to approve request');
    } finally {
      setProcessingRequestId(null);
      setProcessingAction(null);
    }
  };

  // Handle disapprove
  const handleDisapprove = async (requestId) => {
    setProcessingRequestId(requestId);
    setProcessingAction('disapprove');
    try {
      await disapproveProductRequest(requestId);
      toast.success('Request disapproved successfully');
      fetchRequests();
    } catch (error) {
      console.error('Error disapproving request:', error);
      toast.error('Failed to disapprove request');
    } finally {
      setProcessingRequestId(null);
      setProcessingAction(null);
    }
  };

  // Handle tab change
  const handleTabChange = (tabId) => {
    setActiveTab(tabId);
    setCurrentPage(1);
  };

  // Handle page change
  const handlePageChange = (page) => {
    setCurrentPage(page);
  };

  // Prevent body scroll when modal is open
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [isOpen]);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 ">
      {/* Backdrop */}
      <div
        className="absolute inset-0 bg-black/50 backdrop-blur-sm animate-fadeIn"
        onClick={onClose}
      />

      {/* Modal */}
      <div className="relative bg-white rounded-2xl shadow-2xl w-full max-w-6xl animate-scaleIn max-h-[90vh] overflow-hidden flex flex-col">
        {/* Header */}
        <div className="flex-shrink-0 bg-[#0C3C7C] text-white p-6">
          <div className="flex items-start justify-between mb-4">
            <div>
              <h2 className="text-lg font-semibold border py-3 text-center rounded-2xl bg-[#47CED1] border-[#47CED1] ">
                Special Price Request #{selectedAgent?.id}
              </h2>
              <p className="text-blue-100 text-md mt-4">
                <span className="font-semibold text-white ">{selectedAgent?.name}</span> requesting for{' '}
                <span className="font-semibold text-white">{selectedProvider?.name}</span>
              </p>
            </div>

            <button
              onClick={onClose}
              className="p-2 text-white hover:bg-white/20 rounded-lg transition-colors"
            >
              <X size={20} />
            </button>
          </div>

          {/* Stats Card */}
          {/* <RequestStatsCard totalItems={requests.length} /> */}
        </div>

        {/* Content */}
        <div className="flex-1 overflow-y-auto p-6">
          <div className="mb-6">
            <h3 className="text-lg font-bold text-slate-900 mb-4">Batch Inventory List</h3>
            <TabGroup tabs={tabs} activeTab={activeTab} onChange={handleTabChange} />
          </div>

          {/* Table */}
          <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
            <PricingRequestTable
              requests={requests}
              activeStatus={activeTab}
              onApprove={handleApprove}
              onDisapprove={handleDisapprove}
              isLoading={isLoading}
              processingRequestId={processingRequestId}
              processingAction={processingAction}
            />

            {/* Pagination */}
            {totalPages > 1 && (
              <Pagination
                currentPage={currentPage}
                totalPages={totalPages}
                onPageChange={handlePageChange}
              />
            )}
          </div>
        </div>

        {/* Footer */}
        <div className={`flex-shrink-0 flex items-center gap-3 p-6 border-t border-slate-100 bg-slate-50 ${hidePending ? 'justify-center' : 'justify-between'}`}>
          {!hidePending && (
            // <button
            //   onClick={onClose}
            //   className="px-6 py-2.5 border border-slate-300 rounded-lg text-sm font-medium text-slate-700 hover:bg-slate-100 transition-colors"
            // >
            //   Cancel
            // </button>
            <div></div>

          )}
          {hidePending ? (
            <button
              onClick={onClose}
              className="px-8 py-2.5 bg-slate-700 hover:bg-slate-800 text-white rounded-lg text-sm font-semibold transition-colors"
            >
              Close
            </button>
          ) : (
            <div className="flex items-center gap-3">
              {/* <button
                onClick={onClose}
                className="px-6 py-2.5 bg-gradient-to-r from-green-500 to-green-600 text-white rounded-lg text-sm font-semibold hover:from-green-600 hover:to-green-700 transition-all shadow-sm"
              >
                Approve Price
              </button>
              <button
                onClick={onClose}
                className="px-6 py-2.5 bg-gradient-to-r from-red-500 to-red-600 text-white rounded-lg text-sm font-semibold hover:from-red-600 hover:to-red-700 transition-all shadow-sm"
              >
                Decline Request
              </button> */}
              <button
                onClick={onClose}
                className="px-8 py-2.5 bg-slate-700 hover:bg-slate-800 text-white rounded-lg text-sm font-semibold transition-colors"
              >
                Close
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default ProductRequestsModal;
