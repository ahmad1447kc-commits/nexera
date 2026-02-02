/**
 * Pricing Request Table Component
 * Displays product pricing requests in a table format
 */

import React from 'react';
import { Check, X } from 'lucide-react';
import Image from 'next/image';

/**
 * @param {Object} props
 * @param {Array} props.requests - Array of product requests
 * @param {string} props.activeStatus - Current active tab status
 * @param {function} props.onApprove - Approve handler
 * @param {function} props.onDisapprove - Disapprove handler
 * @param {boolean} [props.isLoading] - Loading state
 * @param {number|null} [props.processingRequestId] - Currently processing request ID
 * @param {string|null} [props.processingAction] - Currently processing action ('approve' or 'disapprove')
 */
const PricingRequestTable = ({ requests, activeStatus, onApprove, onDisapprove, isLoading = false, processingRequestId = null, processingAction = null }) => {
  const isPending = activeStatus === 'pending';
  const isProcessing = processingRequestId !== null;

  if (isLoading) {
    return (
      <div className="flex items-center justify-center py-12">
        <div className="text-slate-500">Loading requests...</div>
      </div>
    );
  }

  if (!requests || requests.length === 0) {
    return (
      <div className="flex items-center justify-center py-12">
        <div className="text-slate-500">No requests found</div>
      </div>
    );
  }

  return (
    <div className="overflow-x-auto">
      <table className="w-full text-left">
        <thead>
          <tr className="bg-slate-50 border-b border-slate-100">
            <th className="px-6 py-4 text-[13px] font-semibold text-slate-600">Product Name</th>
            <th className="px-6 py-4 text-[13px] font-semibold text-slate-600">MG-ML</th>
            <th className="px-6 py-4 text-[13px] font-semibold text-slate-600">Standard Price</th>

            <th className="px-6 py-4 text-[13px] font-semibold text-slate-600">Requested</th>
            {isPending && (
              <th className="px-6 py-4 text-[13px] font-semibold text-slate-600 text-center">Action</th>
            )}
            {/* Empty header for expand arrow */}
            <th className="px-6 py-4"></th>
          </tr>
        </thead>
        <tbody className="divide-y divide-slate-50">
          {requests.map((request) => {
            return <RequestRow
              key={request.id}
              request={request}
              isPending={isPending}
              isProcessing={isProcessing}
              processingRequestId={processingRequestId}
              processingAction={processingAction}
              onApprove={onApprove}
              onDisapprove={onDisapprove}
            />
          })}
        </tbody>
      </table>
    </div>
  );
};

const RequestRow = ({ request, isPending, isProcessing, processingRequestId, processingAction, onApprove, onDisapprove }) => {
  const [isExpanded, setIsExpanded] = React.useState(false);

  const productVariant = request.product_object?.[0] || {};
  const standardPrice = productVariant.price || '0.00';
  const minFloor = productVariant.price || '0.00'; // Note: Variable naming in original was 'minFloor' but used 'price'. Assuming logic similar to original.
  const requestedPrice = request.requested_price || '0.00';
  const strength = productVariant.strength || 'N/A';

  // Tier Requests
  const tierPrices = productVariant.tier_prices || [];
  const hasTiers = tierPrices.length > 0;

  // Determine if price is below floor
  const isBelowFloor = parseFloat(requestedPrice) < parseFloat(minFloor);

  return (
    <>
      <tr className={`hover:bg-slate-50/50 transition-colors ${isExpanded ? 'bg-slate-50' : ''}`}>
        <td className="px-6 py-4 border-b border-gray-50">
          <div className="flex items-center gap-3">
            <div>
              <p className="text-sm font-bold text-slate-900">{request.product_name}</p>
            </div>
          </div>
        </td>
        <td className="px-6 py-4 text-sm text-slate-600 border-b border-gray-50">{strength}</td>
        <td className="px-6 py-4 text-sm font-semibold text-slate-900 border-b border-gray-50">$ {standardPrice}</td>
        <td className="px-6 py-4 border-b border-gray-50">
          <div className="flex flex-col">
            <span
              className={`text-sm font-bold ${isBelowFloor ? 'text-red-600' : 'text-blue-600'
                }`}
            >
              $ {requestedPrice}
            </span>
            {hasTiers && (
              <span className="text-[10px] text-gray-500 mt-0.5">
                + {tierPrices.length} Tier Overrides
              </span>
            )}
          </div>
        </td>
        {isPending && (
          <td className="px-6 py-4 border-b border-gray-50">
            <div className="flex items-center justify-center gap-2">
              <button
                onClick={() => onApprove(request.id)}
                disabled={isProcessing}
                className={`w-8 h-8 flex items-center justify-center rounded-lg transition-colors ${isProcessing
                    ? 'bg-gray-100 text-gray-400 cursor-not-allowed'
                    : 'bg-green-50 hover:bg-green-100 text-green-600'
                  }`}
                title={isProcessing ? 'Processing...' : 'Approve'}
              >
                {processingRequestId === request.id && processingAction === 'approve' ? (
                  <svg className="animate-spin h-4 w-4" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                  </svg>
                ) : (
                  <Check size={18} />
                )}
              </button>
              <button
                onClick={() => onDisapprove(request.id)}
                disabled={isProcessing}
                className={`w-8 h-8 flex items-center justify-center rounded-lg transition-colors ${isProcessing
                    ? 'bg-gray-100 text-gray-400 cursor-not-allowed'
                    : 'bg-red-50 hover:bg-red-100 text-red-600'
                  }`}
                title={isProcessing ? 'Processing...' : 'Disapprove'}
              >
                {processingRequestId === request.id && processingAction === 'disapprove' ? (
                  <svg className="animate-spin h-4 w-4" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                  </svg>
                ) : (
                  <X size={18} />
                )}
              </button>
            </div>
          </td>
        )}
        {/* Expand Toggle */}
        <td className="px-6 py-4 border-b border-gray-50 text-right">
          {hasTiers && (
            <button
              onClick={() => setIsExpanded(!isExpanded)}
              className="text-gray-400 hover:text-gray-600 transition-colors"
            >
              {isExpanded ? (
                <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="18 15 12 9 6 15"></polyline></svg>
              ) : (
                <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="6 9 12 15 18 9"></polyline></svg>
              )}
            </button>
          )}
        </td>
      </tr>
      {isExpanded && hasTiers && (
        <tr className="bg-slate-50">
          <td colSpan={isPending ? 6 : 5} className="px-6 py-4">
            <div className="bg-white border rounded-lg p-4 ml-8">
              <h4 className="text-xs font-bold text-gray-500 uppercase mb-3">Tier Pricing Details</h4>
              <table className="w-full text-xs">
                <thead>
                  <tr className="border-b border-gray-100 text-gray-400">
                    <th className="pb-2 text-left">Quantity Range</th>
                    {/* <th className="pb-2 text-left">Original Price</th> */}
                    <th className="pb-2 text-left">Requested Tier Price</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-50">
                  {tierPrices.map((tier, idx) => (
                    <tr key={idx}>
                      <td className="py-2 text-gray-600 font-medium">
                        {tier.min_quantity} - {tier.max_quantity || '+'}
                      </td>
                      {/* <td className="py-2 text-gray-400">
                                                ${parseFloat(tier.original_price || 0).toFixed(2)}
                                            </td> */}
                      <td className="py-2 font-bold text-blue-600">
                        ${parseFloat(tier.price_per_unit).toFixed(2)}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </td>
        </tr>
      )}
    </>
  );
}

export default PricingRequestTable;
