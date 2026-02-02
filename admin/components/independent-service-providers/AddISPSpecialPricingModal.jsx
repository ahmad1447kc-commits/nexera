import React, { useState, useEffect } from 'react';
import { useProducts } from '@/lib/hooks/useProducts';
import { useDebounce } from '@/lib/hooks/useDebounce';
import { submitISPSpecialPricing } from '@/lib/api/ispSpecialPricingApi';
import { useQueryClient } from '@tanstack/react-query';
import toast from 'react-hot-toast';
import ProductRowISP from './ProductRowISP';

// --- Icons ---
const XIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M18 6 6 18" />
        <path d="m6 6 12 12" />
    </svg>
);

const InfoIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-blue-500 flex-shrink-0">
        <circle cx="12" cy="12" r="10" />
        <line x1="12" y1="16" x2="12" y2="12" />
        <line x1="12" y1="8" x2="12.01" y2="8" />
    </svg>
);

const SearchIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-gray-400">
        <circle cx="11" cy="11" r="8"></circle>
        <path d="m21 21-4.3-4.3"></path>
    </svg>
);

const AddISPSpecialPricingModal = ({ provider, onClose, onSuccess }) => {
    const queryClient = useQueryClient();
    const [currentPage, setCurrentPage] = useState(1);
    const [specialPrices, setSpecialPrices] = useState({});
    const [searchQuery, setSearchQuery] = useState('');
    const [isSubmitting, setIsSubmitting] = useState(false);
    const ITEMS_PER_PAGE = 10;

    // Get admin info from localStorage
    const adminUserData = localStorage.getItem('admin_user');
    const adminUser = adminUserData ? JSON.parse(adminUserData) : null;
    const adminId = adminUser?.id || adminUser?.user_id;

    console.log('Admin User:', adminUser);
    console.log('Admin ID extracted:', adminId);

    // Debounce search query
    const debouncedSearch = useDebounce(searchQuery, 500);

    // Reset to page 1 when search changes
    useEffect(() => {
        setCurrentPage(1);
    }, [debouncedSearch]);

    // Fetch products with pagination and search
    const { data: productsData, isLoading } = useProducts({
        page: currentPage,
        pageSize: ITEMS_PER_PAGE,
        search: debouncedSearch,
        ignoreBehalf: true,
        overrideId: provider.id || provider.user_id,
        overrideRole: 'independent_service_provider'
    });

    const products = productsData?.products || [];
    const pagination = productsData?.pagination || null;

    // Handle variant changes (price or tiers)
    const handleVariantChange = (key, updates, productId, variant) => {
        setSpecialPrices(prev => ({
            ...prev,
            [key]: {
                ...prev[key],
                productId: productId,
                strength: variant.strength,
                child_sku: variant.child_sku,
                quantity: variant.quantity,
                floorPrice: variant.floor_price || variant.floorPrice || 0,
                // Existing values
                price: parseFloat(variant.price || variant.unit_price || 0).toFixed(2),
                // Merge updates
                ...updates
            }
        }));
    };

    // Handle Submit
    const handleSubmit = async () => {
        // VALIDATION STEP: Check for Missing Special Prices where Tiers exist
        const invalidSpecialPrices = Object.entries(specialPrices).filter(([key, variantData]) => {
            const hasTiers = variantData.tier_prices && variantData.tier_prices.length > 0;
            const hasSpecialPrice = variantData.requestedPrice && parseFloat(variantData.requestedPrice) > 0;

            // Invalid if it has tiers BUT no special price
            return hasTiers && !hasSpecialPrice;
        });

        if (invalidSpecialPrices.length > 0) {
            toast.error('Special Price is required when Tier Pricing is added.');
            return;
        }

        // Filter out empty prices and transform to API format
        const products_payload = Object.entries(specialPrices)
            .filter(([key, variantData]) => {
                // Must have either a requested price OR tier prices defined
                const hasPrice = variantData.requestedPrice && parseFloat(variantData.requestedPrice) > 0;
                const hasTiers = variantData.tier_prices && variantData.tier_prices.length > 0;
                return hasPrice || hasTiers;
            })
            .map(([key, variantData]) => {
                const productObj = {
                    strength: variantData.strength,
                    quantity: (variantData.quantity || 0).toString(),
                    floor_price: parseFloat(variantData.floorPrice || 0).toFixed(2),
                    // User requested to keep this as the ACTUAL (Standard) price, not the special price
                    price: parseFloat(variantData.price).toFixed(2),
                    child_sku: variantData.child_sku || ""
                };

                if (variantData.tier_prices && variantData.tier_prices.length > 0) {
                    productObj.tier_prices = variantData.tier_prices.map(t => ({
                        min_quantity: parseInt(t.min_quantity),
                        max_quantity: parseInt(t.max_quantity),
                        // Use special price if set, otherwise fallback to original price
                        price_per_unit: parseFloat(t.price_per_unit || t.original_price || 0).toFixed(2)
                    }));
                }

                return {
                    productId: variantData.productId,
                    product_object: [productObj],
                    requested_price: parseFloat(variantData.requestedPrice || 0).toFixed(2) // Kept for backward compatibility if backend still needs it at root level
                };
            });

        if (products_payload.length === 0) {
            toast.error('Please enter at least one special price or tier pricing');
            return;
        }

        setIsSubmitting(true);

        try {
            const ispId = provider.id || provider.user_id;

            // Submit all products in a single request
            await submitISPSpecialPricing(adminId, ispId, products_payload);

            // Invalidate products cache to refresh the list
            queryClient.invalidateQueries({ queryKey: ['products'] });

            toast.success('Special pricing added successfully!');
            onSuccess?.();
            onClose();
        } catch (error) {
            console.error('ISP special pricing error:', error);
            toast.error(error?.response?.data?.message || error?.message || 'Failed to add special pricing');
        } finally {
            setIsSubmitting(false);
        }
    };

    // Handle page change
    const handlePageChange = (page) => {
        setCurrentPage(page);
    };

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm p-4">
            <div className="bg-white rounded-md shadow-2xl max-w-4xl w-full max-h-[90vh] overflow-hidden flex flex-col">
                {/* Header */}
                <div className="px-6 py-4 border-b border-gray-100 flex items-center justify-between flex-shrink-0">
                    <div>
                        <h2 className="text-2xl font-bold text-gray-900">Add Special Pricing</h2>
                        <p className="text-sm text-gray-500 mt-1">
                            Set special rates for {provider.first_name} {provider.last_name}
                        </p>
                    </div>
                    <button
                        onClick={onClose}
                        className="p-2 hover:cursor-pointer text-gray-400 hover:text-gray-900 rounded-full hover:bg-gray-100 transition-colors"
                    >
                        <XIcon />
                    </button>
                </div>

                {/* Info Box */}
                <div className="px-6 py-4 bg-blue-50 border-b border-blue-100 flex-shrink-0">
                    <div className="flex items-start gap-3">
                        <InfoIcon />
                        <p className="text-sm text-gray-700 leading-relaxed">
                            Enter your desired prices in the "Special Price" column. You can set any price for independent service providers.
                            All prices will be automatically approved.
                        </p>
                    </div>
                </div>

                {/* Search Bar */}
                <div className="px-6 py-4 border-b border-gray-100 flex-shrink-0">
                    <div className="relative">
                        <div className="absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none">
                            <SearchIcon />
                        </div>
                        <input
                            type="text"
                            placeholder="Search products by name, SKU, or category..."
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                            className="w-full pl-10 pr-4 py-2.5 bg-white border border-gray-400 rounded-lg text-sm text-black placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all"
                        />
                    </div>
                </div>

                {/* Products Table - Scrollable */}
                <div className="flex-1 overflow-y-auto">
                    {isLoading ? (
                        <div className="flex items-center justify-center py-20">
                            <svg className="animate-spin h-10 w-10 text-blue-900" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                            </svg>
                        </div>
                    ) : (
                        <table className="w-full border-collapse">
                            <thead className="bg-gray-50 sticky top-0 z-10">
                                <tr>
                                    <th className="text-left py-3 px-4 text-sm font-semibold text-gray-700">Product Name</th>
                                    <th className="text-left py-3 px-4 text-sm font-semibold text-gray-700">MG-ML</th>
                                    <th className="text-left py-3 px-4 text-sm font-semibold text-gray-700">Standard Price</th>
                                    <th className="text-left py-3 px-4 text-sm font-semibold text-gray-700">Special Price</th>
                                </tr>
                            </thead>
                            <tbody>
                                {products.length === 0 ? (
                                    <tr>
                                        <td colSpan="4" className="py-12 text-center text-gray-400">
                                            {searchQuery ? `No products found matching "${searchQuery}"` : 'No products found.'}
                                        </td>
                                    </tr>
                                ) : (
                                    products.map((product) => (
                                        <ProductRowISP
                                            key={product.id}
                                            product={product}
                                            specialPrices={specialPrices}
                                            onVariantUpdate={handleVariantChange}
                                        />
                                    ))
                                )}
                            </tbody>
                        </table>
                    )}
                </div>

                {/* Pagination */}
                {pagination && pagination.totalPages > 1 && (
                    <div className="px-6 py-3 border-t border-gray-100 flex items-center justify-between flex-shrink-0">
                        <div className="text-sm text-gray-500">
                            Page {pagination.currentPage} of {pagination.totalPages}
                        </div>
                        <div className="flex items-center gap-2">
                            <button
                                onClick={() => handlePageChange(currentPage - 1)}
                                disabled={!pagination.hasPrevious}
                                className="px-3 py-1.5 border border-gray-200 rounded text-sm font-medium text-gray-600 hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed"
                            >
                                Previous
                            </button>
                            <button
                                onClick={() => handlePageChange(currentPage + 1)}
                                disabled={!pagination.hasNext}
                                className="px-3 py-1.5 border border-gray-200 rounded text-sm font-medium text-gray-600 hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed"
                            >
                                Next
                            </button>
                        </div>
                    </div>
                )}

                {/* Footer Actions */}
                <div className="px-6 py-4 border-t border-gray-100 flex items-center justify-end gap-3 flex-shrink-0">
                    <button
                        onClick={onClose}
                        disabled={isSubmitting}
                        className="px-6 py-2.5 rounded-lg border hover:cursor-pointer border-gray-300 text-gray-700 font-medium text-sm hover:bg-gray-50 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                        Cancel
                    </button>
                    <button
                        onClick={handleSubmit}
                        disabled={isSubmitting}
                        className="px-6 py-2.5 rounded-lg hover:cursor-pointer bg-[#0f3460] text-white font-semibold text-sm hover:bg-[#0a2342] transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2"
                    >
                        {isSubmitting ? (
                            <>
                                <svg className="animate-spin h-4 w-4" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                                </svg>
                                Submitting...
                            </>
                        ) : (
                            'Add Special Pricing'
                        )}
                    </button>
                </div>
            </div>
        </div>
    );
};

export default AddISPSpecialPricingModal;
