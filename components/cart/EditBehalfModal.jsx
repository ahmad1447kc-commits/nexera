"use client"
import React, { useState } from 'react';
import { useDispatch } from 'react-redux';
import { setBehalfMode, clearBehalfMode } from '@/store/slices/behalfSlice';
import { useServiceProviders } from '@/lib/hooks/useServiceProviders';
import { getAuthUser } from '@/lib/utils/auth';
import toast from 'react-hot-toast';

const EditBehalfModal = ({ isOpen, onClose, currentProvider, forceSelection = false }) => {
    const dispatch = useDispatch();
    const [selectedProviderId, setSelectedProviderId] = useState(currentProvider?.id || currentProvider?.provider_id || currentProvider?.user_id || '');
    const [showDeleteConfirmation, setShowDeleteConfirmation] = useState(false);

    const user = getAuthUser();
    const isSalesAgent = user?.role === 'sales_agent';
    const salesAgentId = user?.id || user?.user_id;

    // Fetch all service providers ONLY for sales agents
    // Service providers should never call this API endpoint
    const { data, isLoading } = useServiceProviders(isSalesAgent ? salesAgentId : null);
    const providers = Array.isArray(data) ? data : (data?.data || data?.providers || []);

    // Update selected provider ID when currentProvider changes
    React.useEffect(() => {
        if (currentProvider) {
            setSelectedProviderId(currentProvider.id || currentProvider.provider_id || currentProvider.user_id || '');
        }
    }, [currentProvider]);

    if (!isOpen) return null;

    const handleUpdate = () => {
        if (!selectedProviderId) {
            toast.error('Please select a service provider');
            return;
        }

        const selectedProvider = providers.find(
            p => (p.id || p.provider_id || p.user_id) === parseInt(selectedProviderId)
        );

        if (!selectedProvider) {
            toast.error('Selected provider not found');
            return;
        }

        // Update behalf mode with new provider
        dispatch(setBehalfMode(selectedProvider));
        toast.success(`Updated to ${selectedProvider.first_name} ${selectedProvider.last_name}`);
        onClose();
    };

    const handleDeleteClick = () => {
        setShowDeleteConfirmation(true);
    };

    const handleDeleteConfirm = () => {
        // Clear behalf mode
        dispatch(clearBehalfMode());
        toast.success('Behalf mode removed');
        setShowDeleteConfirmation(false);
        onClose();
    };

    const handleDeleteCancel = () => {
        setShowDeleteConfirmation(false);
    };

    const handleBackdropClick = (e) => {
        if (e.target === e.currentTarget && !showDeleteConfirmation && !forceSelection) {
            onClose();
        }
    };

    return (
        <div
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm"
            onClick={handleBackdropClick}
        >
            {!showDeleteConfirmation ? (
                <div className="bg-white rounded-2xl shadow-2xl max-w-lg w-full mx-4 overflow-hidden animate-fadeIn">
                    {/* Header */}
                    <div className="px-6 bg-gray-50 py-4 flex items-center justify-between">
                        <h3 className="text-xl font-bold text-gray-900">
                            {forceSelection ? 'select Service Provider' : 'select Service Provider'}
                        </h3>
                        {!forceSelection && (
                            <button
                                onClick={onClose}
                                className="text-gray-400 hover:text-gray-600 transition-colors"
                            >
                                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                    <line x1="18" y1="6" x2="6" y2="18" /><line x1="6" y1="6" x2="18" y2="18" />
                                </svg>
                            </button>
                        )}
                    </div>

                    {/* Content */}
                    <div className="p-6">
                        <p className="text-gray-600 text-sm mb-6">
                            {forceSelection
                                ? "You must select a service provider to place an order on their behalf."
                                : "You must select a service provider to place an order on their behalf."
                            }
                        </p>

                        {/* Service Provider Dropdown */}
                        <div className="mb-6">
                            <label className="block text-sm font-medium text-gray-900 mb-2">
                                Service Provider
                            </label>
                            {isLoading ? (
                                <div className="flex items-center justify-center py-8">
                                    <svg className="animate-spin h-6 w-6 text-blue-900" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                                    </svg>
                                </div>
                            ) : (
                                <div className="relative">
                                    <select
                                        value={selectedProviderId}
                                        onChange={(e) => setSelectedProviderId(e.target.value)}
                                        className="w-full bg-[#f9f9f9] border border-gray-200 rounded-lg px-4 py-3 text-sm focus:outline-none focus:border-blue-500 appearance-none"
                                    >
                                        <option value="">Select a service provider</option>
                                        {providers
                                            .filter(provider =>
                                                provider.approval_status !== 'pending' &&
                                                provider.approval_status !== 'disapproved' &&
                                                provider.status !== 'inactive'
                                            )
                                            .map((provider) => (
                                                <option
                                                    key={provider.id || provider.provider_id || provider.user_id}
                                                    value={provider.id || provider.provider_id || provider.user_id}
                                                >
                                                    {provider.first_name} {provider.last_name} - {provider.email}
                                                </option>
                                            ))}
                                    </select>
                                    <div className="absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none text-gray-400">
                                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                            <path d="m6 9 6 6 6-6" />
                                        </svg>
                                    </div>
                                </div>
                            )}
                        </div>
                    </div>

                    {/* Footer */}
                    <div className="px-6 py-4 bg-gray-50 flex gap-3 justify-end">
                        {!forceSelection && !isSalesAgent && (
                            <button
                                onClick={handleDeleteClick}
                                className="px-5 py-2.5 rounded-lg border border-red-300 text-red-600 font-medium text-sm hover:bg-red-50 transition-colors"
                            >
                                Remove Behalf Mode
                            </button>
                        )}
                        {!forceSelection && isSalesAgent && (
                            <button
                                onClick={onClose}
                                className="px-5 py-2.5 rounded-lg border border-gray-300 text-gray-700 font-medium text-sm hover:bg-gray-100 transition-colors"
                            >
                                Cancel
                            </button>
                        )}
                        <button
                            onClick={handleUpdate}
                            disabled={isLoading || !selectedProviderId}
                            className="px-5 py-2.5 rounded-lg bg-[#0f3460] text-white font-medium text-sm hover:bg-[#0a2342] transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                        >
                            {forceSelection ? 'Proceed to Shop' : 'Add'}
                        </button>
                    </div>
                </div>
            ) : (
                // Delete Confirmation Modal
                <div className="bg-white rounded-2xl shadow-2xl max-w-md w-full mx-4 overflow-hidden animate-fadeIn">
                    {/* Header */}
                    <div className="px-6 bg-gray-50 py-4">
                        <h3 className="text-xl font-bold text-gray-900">Confirm Removal</h3>
                    </div>

                    {/* Content */}
                    <div className="p-6">
                        <div className="flex items-start gap-4">
                            <div className="flex-shrink-0">
                                <div className="w-12 h-12 rounded-full bg-yellow-100 flex items-center justify-center">
                                    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-yellow-600">
                                        <path d="m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3Z" />
                                        <line x1="12" y1="9" x2="12" y2="13" />
                                        <line x1="12" y1="17" x2="12.01" y2="17" />
                                    </svg>
                                </div>
                            </div>
                            <div className="flex-1">
                                <p className="text-gray-900 font-medium mb-2">
                                    Are you sure you want to remove behalf mode?
                                </p>
                                <p className="text-gray-500 text-sm">
                                    This will remove the service provider selection and you'll place the order for yourself.
                                </p>
                            </div>
                        </div>
                    </div>

                    {/* Footer */}
                    <div className="px-6 py-4 flex gap-3 justify-end">
                        <button
                            onClick={handleDeleteCancel}
                            className="px-5 py-2.5 rounded-lg border border-gray-300 text-gray-700 font-medium text-sm hover:bg-gray-100 transition-colors"
                        >
                            Cancel
                        </button>
                        <button
                            onClick={handleDeleteConfirm}
                            className="px-5 py-2.5 rounded-lg bg-red-600 text-white font-medium text-sm hover:bg-red-700 transition-colors"
                        >
                            Yes, Remove
                        </button>
                    </div>
                </div>
            )}
        </div>
    );
};

export default EditBehalfModal;
