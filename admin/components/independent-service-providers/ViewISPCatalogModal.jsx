'use client';

import React, { useState, useEffect } from 'react';
import { X, Edit2, Trash2 } from 'lucide-react';
import { getISPSpecialPricing, deleteISPSpecialPricing } from '@/lib/api/ispSpecialPricingApi';
import toast from 'react-hot-toast';
import EditISPSpecialPricingModal from './EditISPSpecialPricingModal';
import { useQueryClient } from '@tanstack/react-query';
import { API_BASE_URL } from '@/lib/api/config';

const ViewISPCatalogModal = ({ provider, isOpen, onClose }) => {
    const queryClient = useQueryClient();
    const [catalogProducts, setCatalogProducts] = useState([]);
    const [isLoading, setIsLoading] = useState(false);
    const [currentPage, setCurrentPage] = useState(1);
    const [totalPages, setTotalPages] = useState(1);
    const [deleteConfirm, setDeleteConfirm] = useState(null);
    const [isDeleting, setIsDeleting] = useState(false);
    const [editItem, setEditItem] = useState(null);

    // Fetch catalog products
    const fetchCatalog = async () => {
        if (!provider) return;

        setIsLoading(true);
        try {
            const response = await getISPSpecialPricing(provider.id || provider.user_id, currentPage);
            setCatalogProducts(response.data || response.results || []);
            setTotalPages(response.total_pages || 1);
        } catch (error) {
            console.error('Error fetching catalog:', error);
            toast.error('Failed to fetch special pricing catalog');
        } finally {
            setIsLoading(false);
        }
    };

    // Fetch on mount and page change
    useEffect(() => {
        if (isOpen) {
            fetchCatalog();
        }
    }, [isOpen, currentPage, provider]);

    // Handle delete
    const handleDelete = async (productId) => {
        setIsDeleting(true);
        try {
            await deleteISPSpecialPricing(productId);

            // Invalidate products check to refresh the Add Modal list
            queryClient.invalidateQueries({ queryKey: ['products'] });

            toast.success('Special pricing deleted successfully!');
            setDeleteConfirm(null);
            fetchCatalog(); // Refresh list
        } catch (error) {
            console.error('Error deleting:', error);
            toast.error('Failed to delete special pricing');
        } finally {
            setIsDeleting(false);
        }
    };

    // Handle page change
    const handlePageChange = (page) => {
        setCurrentPage(page);
    };

    // Helper to resolve image URL
    const getImageUrl = (imgObj) => {
        if (!imgObj || !imgObj.image) return null;
        const imgPath = imgObj.image;
        if (imgPath.startsWith('http') || imgPath.startsWith('https')) return imgPath;
        return `${API_BASE_URL}${imgPath}`;
    };

    if (!isOpen) return null;

    return (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
            {/* Backdrop */}
            <div
                className="absolute inset-0 bg-black/50 backdrop-blur-sm"
                onClick={onClose}
            />

            {/* Modal */}
            <div className="relative bg-white rounded-2xl shadow-2xl w-full max-w-6xl max-h-[90vh] overflow-hidden flex flex-col">
                {/* Header */}
                <div className="flex-shrink-0 bg-[#0C3C7C] text-white p-6">
                    <div className="flex items-start justify-between">
                        <div>
                            <h2 className="text-lg font-semibold border py-3 text-center rounded-2xl bg-[#47CED1] border-[#47CED1]">
                                Special Pricing Catalog
                            </h2>
                            <p className="text-blue-100 text-md mt-4">
                                Viewing special pricing for{' '}
                                <span className="font-semibold text-white">{provider?.first_name} {provider?.last_name}</span>
                            </p>
                        </div>
                        <button
                            onClick={onClose}
                            className="p-2 text-white hover:bg-white/20 rounded-lg transition-colors"
                        >
                            <X size={20} />
                        </button>
                    </div>
                </div>

                {/* Content */}
                <div className="flex-1 overflow-y-auto p-6">
                    {isLoading ? (
                        <div className="flex items-center justify-center py-20">
                            <svg className="animate-spin h-10 w-10 text-blue-900" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                            </svg>
                        </div>
                    ) : catalogProducts.length === 0 ? (
                        <div className="text-center py-20">
                            <div className="w-24 h-24 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-6">
                                <svg xmlns="http://www.w3.org/2000/svg" width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="text-gray-400">
                                    <circle cx="12" cy="12" r="10" />
                                    <path d="M12 6v6l4 2" />
                                </svg>
                            </div>
                            <h3 className="text-xl font-bold text-gray-900 mb-2">No Special Pricing Found</h3>
                            <p className="text-gray-500">
                                No special pricing has been set for this provider yet.
                            </p>
                        </div>
                    ) : (
                        <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
                            <table className="w-full text-left border-collapse">
                                <thead className="bg-slate-50 border-b border-slate-100">
                                    <tr>
                                        <th className="px-6 py-4 text-[13px] font-semibold text-slate-600">Product</th>
                                        <th className="px-6 py-4 text-[13px] font-semibold text-slate-600">Strength</th>
                                        <th className="px-6 py-4 text-[13px] font-semibold text-slate-600">Quantity</th>
                                        <th className="px-6 py-4 text-[13px] font-semibold text-slate-600">Standard Price</th>
                                        <th className="px-6 py-4 text-[13px] font-semibold text-slate-600">Special Price</th>
                                        <th className="px-6 py-4 text-[13px] font-semibold text-slate-600 text-center">Status</th>
                                        <th className="px-6 py-4 text-[13px] font-semibold text-slate-600 text-center">Actions</th>
                                    </tr>
                                </thead>
                                <tbody className="divide-y divide-slate-50">
                                    {catalogProducts.map((product) => (
                                        product.approved_product_details && product.approved_product_details.length > 0 ? (
                                            product.approved_product_details.map((detail, index) => (
                                                <tr key={`${product.id}-${index}`} className="hover:bg-slate-50/50 transition-colors">
                                                    <td className="px-6 py-4">
                                                        <div className="flex items-center gap-3">
                                                            <div className="w-10 h-10 bg-gray-100 rounded flex items-center justify-center overflow-hidden">
                                                                {product.images && product.images.length > 0 ? (
                                                                    <img
                                                                        src={`${API_BASE_URL}${product.images[0]?.image}`}
                                                                        alt={product.name}
                                                                        className="w-12 h-12 object-cover rounded"
                                                                    />
                                                                ) : (
                                                                    <div className="text-xs text-gray-400">No Img</div>
                                                                )}
                                                            </div>
                                                            <div>
                                                                <div className="text-sm font-medium text-slate-900">{product.name || 'N/A'}</div>
                                                                <div className="text-xs text-slate-400">SKU: {product.sku || 'N/A'}</div>
                                                            </div>
                                                        </div>
                                                    </td>
                                                    <td className="px-6 py-4 text-sm text-slate-600">
                                                        {detail.strength || 'N/A'}
                                                    </td>
                                                    <td className="px-6 py-4 text-sm text-slate-600">
                                                        {detail.quantity || '0'}
                                                    </td>
                                                    <td className="px-6 py-4 text-sm font-semibold text-slate-900">
                                                        ${parseFloat(detail.price || 0).toFixed(2)}
                                                    </td>
                                                    <td className="px-6 py-4 text-sm font-bold text-green-600">
                                                        ${parseFloat(detail.requested_price || 0).toFixed(2)}
                                                    </td>
                                                    <td className="px-6 py-4 text-center">
                                                        <span className={`px-3 py-1 rounded-lg text-xs font-semibold ${detail.approval_status === 'approved'
                                                            ? 'bg-emerald-100 text-emerald-700'
                                                            : detail.approval_status === 'pending'
                                                                ? 'bg-amber-100 text-amber-700'
                                                                : 'bg-rose-100 text-rose-700'
                                                            }`}>
                                                            {detail.approval_status || 'Pending'}
                                                        </span>
                                                    </td>
                                                    <td className="px-6 py-4">
                                                        <div className="flex items-center justify-center gap-2">
                                                            <button
                                                                onClick={() => setEditItem({ ...detail, product_name: product.name, id: detail.request_id })}
                                                                className="p-1.5 text-gray-400 hover:text-amber-600 transition-colors"
                                                                title="Edit"
                                                            >
                                                                <Edit2 size={16} />
                                                            </button>
                                                            <button
                                                                onClick={() => setDeleteConfirm({ ...detail, product_name: product.name, id: detail.request_id })}
                                                                className="p-1.5 text-gray-400 hover:text-rose-600 transition-colors"
                                                                title="Delete"
                                                            >
                                                                <Trash2 size={16} />
                                                            </button>
                                                        </div>
                                                    </td>
                                                </tr>
                                            ))
                                        ) : null
                                    ))}
                                </tbody>
                            </table>

                            {/* Pagination */}
                            {totalPages > 1 && (
                                <div className="px-6 py-3 border-t border-slate-100 flex items-center justify-between">
                                    <div className="text-sm text-slate-500">
                                        Page {currentPage} of {totalPages}
                                    </div>
                                    <div className="flex items-center gap-2">
                                        <button
                                            onClick={() => handlePageChange(currentPage - 1)}
                                            disabled={currentPage === 1}
                                            className="px-3 py-1.5 border border-slate-200 rounded text-sm font-medium text-slate-600 hover:bg-slate-50 disabled:opacity-50 disabled:cursor-not-allowed"
                                        >
                                            Previous
                                        </button>
                                        <button
                                            onClick={() => handlePageChange(currentPage + 1)}
                                            disabled={currentPage === totalPages}
                                            className="px-3 py-1.5 border border-slate-200 rounded text-sm font-medium text-slate-600 hover:bg-slate-50 disabled:opacity-50 disabled:cursor-not-allowed"
                                        >
                                            Next
                                        </button>
                                    </div>
                                </div>
                            )}
                        </div>
                    )}
                </div>

                {/* Footer */}
                <div className="flex-shrink-0 flex items-center justify-center gap-3 p-6 border-t border-slate-100 bg-slate-50">
                    <button
                        onClick={onClose}
                        className="px-8 py-2.5 bg-slate-700 hover:bg-slate-800 text-white rounded-lg text-sm font-semibold transition-colors"
                    >
                        Close
                    </button>
                </div>
            </div>

            {/* Delete Confirmation Modal */}
            {deleteConfirm && (
                <div className="fixed inset-0 z-[110] flex items-center justify-center p-4">
                    <div className="absolute inset-0 bg-black/50" onClick={() => setDeleteConfirm(null)} />
                    <div className="relative bg-white rounded-lg shadow-xl max-w-md w-full p-6">
                        <h3 className="text-lg font-bold text-gray-900 mb-2">Confirm Delete</h3>
                        <p className="text-sm text-gray-600 mb-6">
                            Are you sure you want to delete this special pricing for <strong>{deleteConfirm.product_name}</strong>?
                        </p>
                        <div className="flex items-center justify-end gap-3">
                            <button
                                onClick={() => setDeleteConfirm(null)}
                                disabled={isDeleting}
                                className="px-4 py-2 border border-gray-300 rounded-lg text-sm font-medium text-gray-700 hover:bg-gray-50 disabled:opacity-50"
                            >
                                Cancel
                            </button>
                            <button
                                onClick={() => handleDelete(deleteConfirm.id)}
                                disabled={isDeleting}
                                className="px-4 py-2 bg-red-600 hover:bg-red-700 text-white rounded-lg text-sm font-semibold disabled:opacity-50 flex items-center gap-2"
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
            )}

            {/* Edit Modal */}
            {editItem && (
                <EditISPSpecialPricingModal
                    specialPricingItem={editItem}
                    isOpen={!!editItem}
                    onClose={() => setEditItem(null)}
                    onSuccess={fetchCatalog}
                />
            )}
        </div>
    );
};

export default ViewISPCatalogModal;
