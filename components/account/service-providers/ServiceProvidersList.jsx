import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import { useDispatch } from 'react-redux';
import ServiceProviderCard from './ServiceProviderCard';
import ServiceProviderForm from './ServiceProviderForm';
import ServiceProviderOrderHistory from './ServiceProviderOrderHistory';
import { useServiceProviders, useCreateServiceProvider, useUpdateServiceProvider, useDeleteServiceProvider } from '@/lib/hooks/useServiceProviders';
import { getAuthUser } from '@/lib/utils/auth';
import { setBehalfMode } from '@/store/slices/behalfSlice';
import toast from 'react-hot-toast';

// --- Icons ---
const PlusIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
        <line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/>
    </svg>
);

// Generic Pagination Footer
const PaginationFooter = ({ totalRecords = 0 }) => (
    <div className="mt-8 flex flex-col sm:flex-row items-center justify-between gap-6 border-t border-gray-100 pt-6">
        <div className="flex items-center gap-4">
            <span className="text-sm text-gray-400">Showing</span>
            <div className="relative">
                <select className="appearance-none bg-white border border-gray-200 rounded-lg px-4 py-2 text-sm font-medium text-gray-900 pr-10 focus:outline-none focus:ring-0">
                    <option>10</option>
                    <option>20</option>
                    <option>50</option>
                </select>
                <div className="absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none text-gray-400">
                    <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="m6 9 6 6 6-6"/></svg>
                </div>
            </div>
        </div>

        <div className="text-sm text-gray-400">
            Showing 1 to {Math.min(10, totalRecords)} out of {totalRecords} records
        </div>

        <div className="flex items-center gap-2">
            <button className="w-8 h-8 flex items-center justify-center text-gray-400 hover:text-gray-900"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="m15 18-6-6 6-6"/></svg></button>
            <button className="w-8 h-8 rounded-lg bg-white border border-blue-900 text-blue-900 font-bold text-sm">1</button>
            <button className="w-8 h-8 rounded-lg text-gray-400 font-medium text-sm hover:text-gray-900">2</button>
            <button className="w-8 h-8 rounded-lg text-gray-400 font-medium text-sm hover:text-gray-900">3</button>
            <button className="w-8 h-8 rounded-lg text-gray-400 font-medium text-sm hover:text-gray-900">4</button>
            <button className="w-8 h-8 flex items-center justify-center text-gray-400 hover:text-gray-900"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="m9 18 6-6-6-6"/></svg></button>
        </div>
    </div>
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

// Delete Confirmation Modal Component
const DeleteConfirmationModal = ({ isOpen, onClose, onConfirm, providerName, isDeleting }) => {
    if (!isOpen) return null;

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm">
            <div className="bg-white rounded-2xl shadow-2xl max-w-xl w-full mx-4 overflow-hidden animate-fadeIn">
                {/* Header */}
                <div className="px-6 bg-gray-50 py-4">
                    <h3 className="text-xl font-bold text-gray-900">Confirm Deletion</h3>
                </div>

                {/* Content */}
                <div className="p-6">
                    <div className="flex items-start gap-4">
                        <div className="flex-shrink-0">
                            <div className="w-12 h-12 rounded-full bg-red-100 flex items-center justify-center">
                                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-red-600">
                                    <path d="M3 6h18"/>
                                    <path d="M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6"/>
                                    <path d="M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2"/>
                                    <line x1="10" y1="11" x2="10" y2="17"/>
                                    <line x1="14" y1="11" x2="14" y2="17"/>
                                </svg>
                            </div>
                        </div>
                        <div className="flex-1">
                            <p className="text-gray-900 font-medium mb-2">
                                Are you sure you want to delete <span className="font-bold">{providerName}</span>?
                            </p>
                            <p className="text-gray-500 text-sm">
                                This action cannot be undone. All data associated with this service provider will be permanently removed.
                            </p>
                        </div>
                    </div>
                </div>

                {/* Footer */}
                <div className=" px-6 py-4 flex gap-3 justify-end">
                    <button
                        onClick={onClose}
                        disabled={isDeleting}
                        className="px-5 py-2.5 rounded-lg hover:cursor-pointer border border-gray-300 text-gray-700 font-medium text-sm hover:bg-gray-100 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                        Cancel
                    </button>
                    <button
                        onClick={onConfirm}
                        disabled={isDeleting}
                        className="px-5 py-2.5 rounded-lg hover:cursor-pointer bg-red-600 text-white font-medium text-sm hover:bg-red-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2"
                    >
                        {isDeleting ? (
                            <>
                                <svg className="animate-spin h-4 w-4" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                                </svg>
                                Deleting...
                            </>
                        ) : (
                            'Delete'
                        )}
                    </button>
                </div>
            </div>
        </div>
    );
};

const ServiceProvidersList = () => {
    const [view, setView] = useState('list');
    const [selectedProvider, setSelectedProvider] = useState(null);
    const [deleteModalOpen, setDeleteModalOpen] = useState(false);
    const [providerToDelete, setProviderToDelete] = useState(null);

    const router = useRouter();
    const dispatch = useDispatch();
    const user = getAuthUser();
    const salesAgentId = user?.id || user?.user_id;

    // API Hooks
    const { data, isLoading, error, refetch } = useServiceProviders(salesAgentId);
    const providers = Array.isArray(data) ? data : (data?.data || data?.providers || []);
    const createMutation = useCreateServiceProvider();
    const updateMutation = useUpdateServiceProvider();
    const deleteMutation = useDeleteServiceProvider();

    // Handle View Navigation
    const goToList = () => {
        setView('list');
        setSelectedProvider(null);
    };

    const goToAdd = () => {
        setSelectedProvider(null);
        setView('add');
    };

    const goToEdit = (provider) => {
        setSelectedProvider(provider);
        setView('edit');
    };

    const goToHistory = (provider) => {
        setSelectedProvider(provider);
        setView('history');
    };

    // Handle Create
    const handleCreate = async (formData) => {
        try {
            await createMutation.mutateAsync({
                salesAgentId,
                providerData: formData
            });
            toast.success('Service provider created successfully!');
            goToList();
            refetch();
            return { success: true };
        } catch (error) {
            // Check if error has field-specific validation errors
            if (error && typeof error === 'object') {
                // If error has field keys like {email: [...], phone: [...]}
                const hasFieldErrors = Object.keys(error).some(key =>
                    key !== 'message' && key !== 'error' && Array.isArray(error[key])
                );

                if (hasFieldErrors) {
                    // Return field errors to the form
                    return { success: false, fieldErrors: error };
                }
            }

            // Show generic error toast for non-field errors
            const errorMessage = error?.message || error?.error || 'Failed to create service provider';
            toast.error(errorMessage);
            return { success: false, error: errorMessage };
        }
    };

    // Handle Update
    const handleUpdate = async (formData) => {
        try {
            await updateMutation.mutateAsync({
                salesAgentId,
                providerId: selectedProvider.id || selectedProvider.provider_id,
                updates: formData
            });
            toast.success('Service provider updated successfully!');
            goToList();
            refetch();
            return { success: true };
        } catch (error) {
            // Check if error has field-specific validation errors
            if (error && typeof error === 'object') {
                // If error has field keys like {email: [...], phone: [...]}
                const hasFieldErrors = Object.keys(error).some(key =>
                    key !== 'message' && key !== 'error' && Array.isArray(error[key])
                );

                if (hasFieldErrors) {
                    // Return field errors to the form
                    return { success: false, fieldErrors: error };
                }
            }

            // Show generic error toast for non-field errors
            const errorMessage = error?.message || error?.error || 'Failed to update service provider';
            toast.error(errorMessage);
            return { success: false, error: errorMessage };
        }
    };

    // Handle Delete - Open Modal
    const handleDelete = (provider) => {
        setProviderToDelete(provider);
        setDeleteModalOpen(true);
    };

    // Confirm Delete - Execute deletion
    const confirmDelete = async () => {
        if (!providerToDelete) return;

        try {
            await deleteMutation.mutateAsync({
                salesAgentId,
                providerId: providerToDelete.id || providerToDelete.provider_id
            });
            toast.success('Service provider deleted successfully!');
            setDeleteModalOpen(false);
            setProviderToDelete(null);
            refetch();
        } catch (error) {
            toast.error(error?.message || 'Failed to delete service provider');
        }
    };

    // Close Modal
    const closeDeleteModal = () => {
        if (!deleteMutation.isPending) {
            setDeleteModalOpen(false);
            setProviderToDelete(null);
        }
    };

    // Handle Place Order - Set behalf mode and navigate to shop
    const handlePlaceOrder = (provider) => {
        // Set behalf mode with provider data
        dispatch(setBehalfMode(provider));

        // Show success message
        toast.success(`Placing order for ${provider.first_name} ${provider.last_name}`);

        // Navigate to shop page
        router.push('/shop');
    };

    // Render Logic
    if (view === 'add') {
        return (
            <ServiceProviderForm
                onCancel={goToList}
                onSubmit={handleCreate}
                isLoading={createMutation.isPending}
            />
        );
    }

    if (view === 'edit') {
        return (
            <ServiceProviderForm
                provider={selectedProvider}
                onCancel={goToList}
                onSubmit={handleUpdate}
                isLoading={updateMutation.isPending}
            />
        );
    }

    if (view === 'history') {
        return (
            <ServiceProviderOrderHistory
                provider={selectedProvider}
                onBack={goToList}
            />
        );
    }

    // Main view: Providers List
    return (
        <div className="w-full animate-fadeIn">
            {/* Header Area */}
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-10">
                <div>
                    <h2 className="text-3xl font-bold text-gray-900 mb-2">Service Providers</h2>
                    <p className="text-gray-400 text-sm">Manage your network of service providers.</p>
                </div>
                <button
                    onClick={goToAdd}
                    className="bg-[#0f3460] hover:cursor-pointer  text-white px-6 py-3 rounded-md font-bold text-sm flex items-center gap-2 hover:bg-[#0a2342] transition-colors shadow-md shadow-blue-900/10"
                >
                    <PlusIcon />
                    Add New Service Provider
                </button>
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
                                    No service providers found. Click "Add New Service Provider" to get started.
                                </td>
                            </tr>
                        ) : (
                            providers?.map((provider) => (
                                <ServiceProviderCard
                                    key={provider.user_id}
                                    provider={provider}
                                    onEdit={goToEdit}
                                    onDelete={handleDelete}
                                    onViewHistory={goToHistory}
                                    onPlaceOrder={handlePlaceOrder}
                                />
                            ))
                        )}
                    </tbody>
                </table>
            </div>

            {!isLoading && providers.length > 0 && (
                <PaginationFooter totalRecords={providers.length} />
            )}

            {/* Delete Confirmation Modal */}
            <DeleteConfirmationModal
                isOpen={deleteModalOpen}
                onClose={closeDeleteModal}
                onConfirm={confirmDelete}
                providerName={providerToDelete ? `${providerToDelete.first_name} ${providerToDelete.last_name}` : ''}
                isDeleting={deleteMutation.isPending}
            />
        </div>
    );
};

export default ServiceProvidersList;
