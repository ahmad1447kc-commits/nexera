/**
 * Manufacturer StatusBadge Component
 *
 * Displays status with appropriate color coding and handles status updates.
 * Includes integrated Tracking ID modal for 'Shipped' status.
 */

import React, { useState, useRef, useEffect } from 'react';
import { ChevronDown, ChevronUp, AlertTriangle } from 'lucide-react';
import { useUpdateManufacturerOrderStatus } from '@/lib/hooks/useManufacturerOrders';
import toast from 'react-hot-toast';

/**
 * Status flow configuration - Manufacturer has full access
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
 * Tracking Modal Internal Component
 */
const TrackingIdModal = ({ isOpen, onClose, onSubmit, isProcessing }) => {
    const [trackingId, setTrackingId] = useState('');

    if (!isOpen) return null;

    const handleSubmit = (e) => {
        e.preventDefault();
        onSubmit(trackingId);
    };

    return (
        <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/50 backdrop-blur-sm">
            <div className="bg-white rounded-2xl shadow-2xl max-w-md w-full mx-4 overflow-hidden animate-fadeIn">
                <div className="p-6">
                    <h3 className="text-xl font-bold text-gray-900 mb-2">Enter Tracking ID</h3>
                    <p className="text-sm text-gray-500 mb-6">
                        Please provide the tracking number for this shipment.
                    </p>

                    <form onSubmit={handleSubmit} className="space-y-4">
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">
                                Tracking ID <span className="text-red-500">*</span>
                            </label>
                            <input
                                type="text"
                                value={trackingId}
                                onChange={(e) => setTrackingId(e.target.value)}
                                className="w-full px-4 py-2 bg-gray-50 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all"
                                placeholder="e.g. TRK123456789"
                                required
                                autoFocus
                            />
                        </div>

                        <div className="flex justify-end gap-3 pt-4">
                            <button
                                type="button"
                                onClick={onClose}
                                disabled={isProcessing}
                                className="px-5 py-2.5 rounded-lg border border-gray-300 text-gray-700 font-medium text-sm hover:bg-gray-50 transition-colors disabled:opacity-50"
                            >
                                Cancel
                            </button>
                            <button
                                type="submit"
                                disabled={isProcessing || !trackingId.trim()}
                                className="px-5 py-2.5 rounded-lg bg-[#0f3460] text-white font-medium text-sm hover:bg-[#0f3460]/90 transition-colors disabled:opacity-50 flex items-center gap-2"
                            >
                                {isProcessing ? 'Update Status' : 'Update Status'}
                            </button>
                        </div>
                    </form>
                </div>
            </div>
        </div>
    );
};

/**
 * Confirmation Modal Component
 */
const ConfirmationModal = ({ isOpen, onClose, onConfirm, title, message, isLoading }) => {
    if (!isOpen) return null;

    return (
        <div className="fixed inset-0 z-[100] flex items-center justify-center">
            <div className="absolute inset-0 bg-black/50 backdrop-blur-sm" onClick={onClose} />
            <div className="relative bg-white rounded-2xl shadow-2xl p-6 max-w-md w-full mx-4 animate-fadeIn">
                <div className="w-12 h-12 bg-amber-100 rounded-full flex items-center justify-center mx-auto mb-4">
                    <AlertTriangle size={24} className="text-amber-600" />
                </div>
                <h3 className="text-xl font-bold text-gray-900 text-center mb-2">{title}</h3>
                <p className="text-gray-600 text-center mb-6">{message}</p>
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
                        {isLoading ? 'Processing...' : 'Confirm'}
                    </button>
                </div>
            </div>
        </div>
    );
};

const ManufacturerStatusBadge = ({ status, order, onStatusUpdate }) => {
    const [isOpen, setIsOpen] = useState(false);
    const [showConfirmModal, setShowConfirmModal] = useState(false);
    const [showTrackingModal, setShowTrackingModal] = useState(false);
    const [selectedStatus, setSelectedStatus] = useState(null);

    const dropdownRef = useRef(null);
    const updateStatusMutation = useUpdateManufacturerOrderStatus();

    const normalizedStatus = status?.toLowerCase() || 'pending';
    const styles = STATUS_STYLES[normalizedStatus] || STATUS_STYLES.pending;
    const availableStatuses = STATUS_FLOW[normalizedStatus] || [];
    const showDropdown = availableStatuses.length > 0;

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
        setIsOpen(false);

        if (newStatus === 'shipped') {
            setShowTrackingModal(true);
        } else {
            setShowConfirmModal(true);
        }
    };

    const handleUpdate = async (trackingId = null) => {
        if (!order || !selectedStatus) return;

        try {
            await updateStatusMutation.mutateAsync({
                orderId: order.id,
                status: selectedStatus,
                orderType: order.type, // Essential for manufacturer logic
                tracking_id: trackingId
            });

            toast.success(`Order status updated to ${STATUS_LABELS[selectedStatus]}`);
            setShowConfirmModal(false);
            setShowTrackingModal(false);
            setSelectedStatus(null);

            if (onStatusUpdate) {
                onStatusUpdate(selectedStatus);
            }
        } catch (error) {
            toast.error(error?.message || 'Failed to update status');
        }
    };

    const handleCloseModals = () => {
        if (!updateStatusMutation.isPending) {
            setShowConfirmModal(false);
            setShowTrackingModal(false);
            setSelectedStatus(null);
        }
    };

    const displayStatus = STATUS_LABELS[normalizedStatus] || status;

    return (
        <div className="relative" ref={dropdownRef}>
            {/* Confirmation Modal */}
            <ConfirmationModal
                isOpen={showConfirmModal}
                onClose={handleCloseModals}
                onConfirm={() => handleUpdate()}
                title="Update Order Status"
                message={`Are you sure you want to change the order status from "${displayStatus}" to "${STATUS_LABELS[selectedStatus]}"?`}
                isLoading={updateStatusMutation.isPending}
            />

            {/* Tracking ID Modal */}
            <TrackingIdModal
                isOpen={showTrackingModal}
                onClose={handleCloseModals}
                onSubmit={(id) => handleUpdate(id)}
                isProcessing={updateStatusMutation.isPending}
            />

            <div
                className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border text-sm font-medium capitalize ${styles.bg} ${styles.text} ${styles.border} ${showDropdown ? 'cursor-pointer hover:opacity-80 transition-all' : ''
                    }`}
                onClick={() => showDropdown && setIsOpen(!isOpen)}
            >
                {displayStatus}
                {showDropdown && (
                    isOpen ? <ChevronUp size={14} /> : <ChevronDown size={14} />
                )}
            </div>

            {/* Dropdown Menu */}
            {showDropdown && isOpen && (
                <div className="absolute top-full left-0 mt-1 z-50 bg-white rounded-lg border border-gray-200 shadow-lg py-1 min-w-[140px] animate-fadeIn">
                    {availableStatuses.map((statusOption) => (
                        <button
                            key={statusOption}
                            onClick={() => handleStatusSelect(statusOption)}
                            disabled={updateStatusMutation.isPending}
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

export default ManufacturerStatusBadge;
