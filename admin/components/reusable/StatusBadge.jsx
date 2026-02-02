/**
 * Reusable StatusBadge Component
 *
 * Displays status with appropriate color coding
 * Supports dropdown for status updates with confirmation modal
 */

import React, { useState, useRef, useEffect } from 'react';
import { ChevronDown, ChevronUp, Check, X, AlertTriangle } from 'lucide-react';
import { useUpdateOrderStatus, useUpdateOnBehalfOrderStatus } from '@/lib/hooks/useOrder';
import toast from 'react-hot-toast';

/**
 * Status flow configuration - defines available next statuses
 * Status flow: pending -> in_progress/cancelled -> shipped -> delivered
 */
const STATUS_FLOW = {
    pending: ['in_progress', 'cancelled'],
    in_progress: ['shipped'],
    shipped: ['delivered'],
    cancelled: [],
    delivered: [],
};

const STATUS_LABELS = {
    pending: 'Pending',
    in_progress: 'In Progress',
    shipped: 'Shipped',
    delivered: 'Delivered',
    cancelled: 'Cancelled',
    completed: 'Completed',
};

const STATUS_STYLES = {
    pending: { bg: 'bg-amber-50', text: 'text-amber-600', border: 'border-amber-100' },
    in_progress: { bg: 'bg-blue-50', text: 'text-blue-600', border: 'border-blue-100' },
    shipped: { bg: 'bg-purple-50', text: 'text-purple-600', border: 'border-purple-100' },
    delivered: { bg: 'bg-green-50', text: 'text-green-600', border: 'border-green-100' },
    cancelled: { bg: 'bg-red-50', text: 'text-red-600', border: 'border-red-100' },
    completed: { bg: 'bg-green-50', text: 'text-green-600', border: 'border-green-100' },
};

/**
 * Confirmation Modal Component
 */
const ConfirmationModal = ({ isOpen, onClose, onConfirm, title, message, isLoading }) => {
    if (!isOpen) return null;

    return (
        <div className="fixed inset-0 z-[100] flex items-center justify-center">
            {/* Backdrop */}
            <div
                className="absolute inset-0 bg-black/50 backdrop-blur-sm"
                onClick={onClose}
            />

            {/* Modal Content */}
            <div className="relative bg-white rounded-2xl shadow-2xl p-6 max-w-md w-full mx-4 animate-fadeIn">
                {/* Warning Icon */}
                <div className="w-12 h-12 bg-amber-100 rounded-full flex items-center justify-center mx-auto mb-4">
                    <AlertTriangle size={24} className="text-amber-600" />
                </div>

                {/* Title */}
                <h3 className="text-xl font-bold text-gray-900 text-center mb-2">
                    {title}
                </h3>

                {/* Message */}
                <p className="text-gray-600 text-center mb-6">
                    {message}
                </p>

                {/* Actions */}
                <div className="flex gap-3">
                    <button
                        onClick={onClose}
                        disabled={isLoading}
                        className="flex-1 px-4 py-2.5 border border-gray-300 rounded-lg text-sm font-medium text-gray-700 hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                    >
                        Cancel
                    </button>
                    <button
                        onClick={onConfirm}
                        disabled={isLoading}
                        className="flex-1 px-4 py-2.5 bg-[#0f3460] text-white rounded-lg text-sm font-medium hover:bg-[#0a2342] disabled:opacity-50 disabled:cursor-not-allowed transition-colors flex items-center justify-center gap-2"
                    >
                        {isLoading ? (
                            <>
                                <svg className="animate-spin h-4 w-4" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                                </svg>
                                Processing...
                            </>
                        ) : (
                            'Confirm'
                        )}
                    </button>
                </div>
            </div>
        </div>
    );
};

/**
 * @param {Object} props
 * @param {string} props.status - Status text (e.g., 'pending', 'in_progress', 'shipped', 'delivered')
 * @param {boolean} [props.showDropdown] - Show dropdown icon and enable status update
 * @param {function} [props.onStatusUpdate] - Callback when status is updated
 * @param {number} [props.orderId] - Order ID for the API call
 * @param {boolean} [props.isOnBehalf] - Use on-behalf order status endpoint
 * @param {string[]} [props.allowedStatuses] - List of allowed statuses to transition to (e.g. ['in_progress'])
 */
const StatusBadge = ({ status, showDropdown = false, onStatusUpdate, orderId, isOnBehalf = false, allowedStatuses = [] }) => {
    const [isOpen, setIsOpen] = useState(false);
    const [showConfirmModal, setShowConfirmModal] = useState(false);
    const [selectedStatus, setSelectedStatus] = useState(null);
    const dropdownRef = useRef(null);
    const updateStatusMutation = useUpdateOrderStatus();
    const updateOnBehalfStatusMutation = useUpdateOnBehalfOrderStatus();

    // Choose the appropriate mutation based on isOnBehalf prop
    const mutation = isOnBehalf ? updateOnBehalfStatusMutation : updateStatusMutation;

    const normalizedStatus = status?.toLowerCase() || 'pending';
    const styles = STATUS_STYLES[normalizedStatus] || STATUS_STYLES.pending;

    // Get natural flow
    let availableStatuses = STATUS_FLOW[normalizedStatus] || [];

    // Filter by allowedStatuses if provided
    if (allowedStatuses && allowedStatuses.length > 0) {
        availableStatuses = availableStatuses.filter(s => allowedStatuses.includes(s));
    }

    // Close dropdown when clicking outside
    useEffect(() => {
        const handleClickOutside = (event) => {
            if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
                setIsOpen(false);
            }
        };

        document.addEventListener('mousedown', handleClickOutside);
        return () => document.removeEventListener('mousedown', handleClickOutside);
    }, []);

    const handleStatusSelect = (newStatus) => {
        setSelectedStatus(newStatus);
        setShowConfirmModal(true);
        setIsOpen(false);
    };

    const handleConfirmUpdate = async () => {
        if (!orderId || !selectedStatus) return;

        try {
            await mutation.mutateAsync({ orderId, status: selectedStatus });
            toast.success(`Order status updated to ${STATUS_LABELS[selectedStatus]}`);
            setShowConfirmModal(false);
            setSelectedStatus(null);

            if (onStatusUpdate) {
                onStatusUpdate(selectedStatus);
            }
        } catch (error) {
            // Keep modal open on error
            toast.error(error?.message || 'Failed to update status');
        }
    };

    const handleCloseModal = () => {
        if (!mutation.isPending) {
            setShowConfirmModal(false);
            setSelectedStatus(null);
        }
    };

    const displayStatus = STATUS_LABELS[normalizedStatus] || status;

    return (
        <div className="relative" ref={dropdownRef}>
            {/* Confirmation Modal */}
            <ConfirmationModal
                isOpen={showConfirmModal}
                onClose={handleCloseModal}
                onConfirm={handleConfirmUpdate}
                title="Update Order Status"
                message={`Are you sure you want to change the order status from "${displayStatus}" to "${STATUS_LABELS[selectedStatus]}"?`}
                isLoading={mutation.isPending}
            />

            <div
                className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border text-sm font-medium capitalize ${styles.bg} ${styles.text} ${styles.border} ${showDropdown && availableStatuses.length > 0 ? 'cursor-pointer hover:opacity-80 transition-all' : ''
                    }`}
                onClick={() => showDropdown && availableStatuses.length > 0 && setIsOpen(!isOpen)}
            >
                {displayStatus}
                {showDropdown && availableStatuses.length > 0 && (
                    isOpen ? <ChevronUp size={14} /> : <ChevronDown size={14} />
                )}
            </div>

            {/* Dropdown Menu */}
            {showDropdown && availableStatuses.length > 0 && isOpen && (
                <div className="absolute top-full left-0 mt-1 z-50 bg-white rounded-lg border border-gray-200 shadow-lg py-1 min-w-[140px] animate-fadeIn">
                    {availableStatuses.map((statusOption) => (
                        <button
                            key={statusOption}
                            onClick={() => handleStatusSelect(statusOption)}
                            disabled={mutation.isPending}
                            className="w-full px-4 py-2 text-left text-sm text-gray-700 hover:bg-gray-50 flex items-center gap-2 transition-colors disabled:opacity-50"
                        >
                            {STATUS_LABELS[statusOption]}
                        </button>
                    ))}
                </div>
            )}
        </div>
    );
};

export default StatusBadge;
