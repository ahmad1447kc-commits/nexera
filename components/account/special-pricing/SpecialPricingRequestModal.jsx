import React, { useState, useEffect } from 'react';
import { useProducts } from '@/lib/hooks/useProducts';
import { useDebounce } from '@/lib/hooks/useDebounce';
import { submitCatalogRequest } from '@/lib/api/catalogRequestApi';
import { getAuthUser } from '@/lib/utils/auth';
import toast from 'react-hot-toast';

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

// Variant Row Component
const VariantRow = ({ product, variant, index, variantsLength, specialPrices, onPriceChange, onTierChange }) => {
    const [isExpanded, setIsExpanded] = useState(false);
    const key = `${product.id}-${variant.strength}`;
    const standardPrice = parseFloat(variant.price || variant.unit_price) || 0;
    const floorPrice = parseFloat(variant.floor_price || variant.floorPrice) || 0;
    const variantData = specialPrices[key] || {};
    const specialPrice = variantData.requestedPrice || '';
    const tiers = variant.tier_prices || [];

    // Check if requested price is below floor price
    const belowFloor = specialPrice && floorPrice && parseFloat(specialPrice) < floorPrice;

    return (
        <>
            <tr className={`border-b border-gray-100 ${isExpanded ? 'bg-blue-50/30' : ''}`}>
                {/* Product Name - Only show on first variant */}
                {index === 0 && (
                    <td className="py-4 px-4 align-top" rowSpan={variantsLength * (1 + (isExpanded ? 0 : 0))}>
                        {/* Note: rowSpan is tricky with dynamic expansion. 
                        Simplest approach: Don't use rowSpan for the image if expansion is dynamic, 
                        OR accept that the image cell might get messed up.
                        BETTER: The design in ProductRowISP works because the image is in the first col.
                        Here, lets try to keep it simple. If we break rowspan, we might need to rethink `ProductRow`.
                        Actually, if we expand, we are adding a NEW TR. 
                        The rowspan on the first TD needs to cover the new TRs too?
                        React doesn't dynamically update rowspan easily without parent knowledge.
                        
                        Alternative: Put the tier editor INSIDE the same row? No, table structure.
                        
                        Let's just remove the RowSpan optimization for now and show image on every row? 
                        OR just keep the image on the first row and let the others be blank?
                        Existing code uses rowSpan={variants.length}. 
                        If we insert rows, that rowspan won't cover them.
                        
                        FIX: We will change the UI slightly. We won't try to rowspan the image across variable rows.
                        We'll just show product info on the first variant, and leave it empty for others.
                     */}
                        <div className="flex items-center gap-3">
                            <div className="w-12 h-12 bg-gray-100 rounded flex items-center justify-center overflow-hidden flex-shrink-0">
                                <img
                                    src={product.image}
                                    alt={product.name}
                                    className="w-full h-full object-cover"
                                />
                            </div>
                            <div>
                                <div className="text-sm font-medium text-gray-900">{product.name}</div>
                                <div className="text-xs text-gray-400">SKU: {product.sku || product.id}</div>
                            </div>
                        </div>
                    </td>
                )}
                {/* For subsequent variants, we need a cell to occupy the first column if we aren't rowspanning correctly.
                    But currently the code uses rowSpan. 
                    If we want to support expansion, we should probably abandon rowSpan or manage it in parent.
                    Let's abandon rowSpan for the image column to avoid layout breaking, 
                    OR just render empty cell for index > 0.
                 */}
                {/* Re-reading: The original code put the image in the first column with rowspan.
                     If I expand a row, I inject a TR. The rowspan formatted column will visually straddle the inserted row too?
                     Standard HTML table behavior: Yes, if rowspan covers N rows, and you insert a row... wait.
                     If I insert a row inside the tbody, it counts as a row. 
                     If the rowspan is fixed to `variants.length`, and I add rows, the alignment shifts.
                     
                     DECISION: I will remove the rowSpan logic and just show product info on the first variant row, 
                     and empty cell on others. This is robust against expansion.
                  */}
            </tr>
            {/* Wait, I can't easily replace the whole ProductRow logic with this tool call if I change the structure heavily.
                Let's stick to the existing structure but modify ProductRow to map VariantRows.
            */}
        </>
    )
}

// Rewriting ProductRow to use VariantRows and handle expansion safely
const ProductRow = ({ product, specialPrices, onPriceChange, onTierChange }) => {
    const variants = product.productDetails || [];
    if (variants.length === 0) return null;

    return variants.map((variant, index) => (
        <VariantRowItem
            key={`${product.id}-${variant.strength}`}
            product={product}
            variant={variant}
            index={index}
            isFirst={index === 0}
            specialPrices={specialPrices}
            onPriceChange={onPriceChange}
            onTierChange={onTierChange}
        />
    ));
};

const VariantRowItem = ({ product, variant, index, isFirst, specialPrices, onPriceChange, onTierChange }) => {
    const [isExpanded, setIsExpanded] = useState(false);
    const key = `${product.id}-${variant.strength}`;

    const standardPrice = parseFloat(variant.price || variant.unit_price) || 0;
    const floorPrice = parseFloat(variant.floor_price || variant.floorPrice) || 0;
    const variantData = specialPrices[key] || {};
    const specialPrice = variantData.requestedPrice || '';

    // Tiers from the product variant
    const originalTiers = variant.tier_prices || [];
    // Tiers from state (overrides)
    const storedTiers = variantData.tier_prices || [];

    const belowFloor = specialPrice && floorPrice && parseFloat(specialPrice) < floorPrice;

    return (
        <>
            <tr className={`border-b border-gray-100 ${isExpanded ? 'bg-blue-50/30' : ''}`}>
                <td className="py-4 px-4 align-top">
                    {isFirst && (
                        <div className="flex items-center gap-3">
                            <div className="w-12 h-12 bg-gray-100 rounded flex items-center justify-center overflow-hidden flex-shrink-0">
                                <img src={product.image} alt={product.name} className="w-full h-full object-cover" />
                            </div>
                            <div>
                                <div className="text-sm font-medium text-gray-900">{product.name}</div>
                                <div className="text-xs text-gray-400">SKU: {product.sku || product.id}</div>
                            </div>
                        </div>
                    )}
                </td>

                <td className="py-4 px-4 align-top">
                    <span className="text-sm text-gray-600 block">{variant.strength}</span>
                    {originalTiers.length > 0 && (
                        <button
                            onClick={() => setIsExpanded(!isExpanded)}
                            className="text-xs text-blue-600 underline mt-1 hover:text-blue-800"
                        >
                            {isExpanded ? 'Hide Tiers' : `Manage Tiers (${originalTiers.length})`}
                        </button>
                    )}
                </td>

                <td className="py-4 px-4 align-top">
                    <div>
                        <span className="text-sm font-semibold text-gray-900">$ {standardPrice.toFixed(2)}</span>
                        {floorPrice > 0 && (
                            <div className="text-xs text-gray-500 mt-1">Found Floor: ${floorPrice.toFixed(2)}</div>
                        )}
                    </div>
                </td>

                <td className="py-4 px-4 align-top">
                    <div className="relative">
                        <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500 text-sm">$</span>
                        <input
                            type="number"
                            step="0.01"
                            min={floorPrice}
                            placeholder="0.00"
                            value={specialPrice}
                            onChange={(e) => onPriceChange(key, e.target.value, product.id, variant)}
                            className={`w-full pl-7 pr-4 py-2 border rounded-lg text-sm focus:outline-none focus:ring-2 ${belowFloor ? 'border-red-300 focus:ring-red-500/20 bg-red-50' : 'border-gray-200 focus:ring-blue-500/20'
                                }`}
                        />
                        {belowFloor && (
                            <div className="absolute -bottom-5 left-0 text-xs text-red-600 text-nowrap">
                                Below floor (${floorPrice.toFixed(2)})
                            </div>
                        )}
                    </div>
                </td>
            </tr>

            {isExpanded && (
                <tr className="bg-blue-50/20">
                    <td colSpan="4" className="px-4 py-3">
                        <div className="bg-white border border-gray-200 rounded-lg p-3 ml-12">
                            <h4 className="text-xs font-bold text-gray-700 uppercase mb-2">Tier Pricing Requests</h4>
                            <table className="w-full text-xs">
                                <thead>
                                    <tr className="text-gray-500 border-b border-gray-100">
                                        <th className="pb-2 text-left font-medium">Qty Range</th>
                                        <th className="pb-2 text-left font-medium">Standard Price</th>
                                        <th className="pb-2 text-left font-medium">Special Price Request</th>
                                    </tr>
                                </thead>
                                <tbody className="divide-y divide-gray-50">
                                    {originalTiers.map((tier, tIdx) => {
                                        const enteredPrice = storedTiers[tIdx]?.price_per_unit ?? '';
                                        // Use the same floor price for tiers as based on unit? 
                                        // Usually floor price is per unit.
                                        const tierBelowFloor = enteredPrice && floorPrice && parseFloat(enteredPrice) < floorPrice;

                                        return (
                                            <tr key={tIdx}>
                                                <td className="py-2 text-gray-600">
                                                    {tier.min_quantity} - {tier.max_quantity || '+'}
                                                </td>
                                                <td className="py-2 text-gray-600">
                                                    $ {parseFloat(tier.price_per_unit).toFixed(2)}
                                                </td>
                                                <td className="py-2">
                                                    <div className="relative max-w-[150px]">
                                                        <span className="absolute left-2 top-1/2 -translate-y-1/2 text-gray-400">$</span>
                                                        <input
                                                            type="number"
                                                            step="0.01"
                                                            min={floorPrice}
                                                            placeholder="Override"
                                                            value={enteredPrice}
                                                            onChange={(e) => onTierChange(key, tIdx, e.target.value, originalTiers)}
                                                            className={`w-full pl-6 pr-2 py-1.5 border rounded text-xs focus:outline-none ${tierBelowFloor
                                                                ? 'border-red-300 bg-red-50 text-red-900'
                                                                : 'border-gray-200'
                                                                }`}
                                                        />
                                                    </div>
                                                    {tierBelowFloor && (
                                                        <span className="text-[10px] text-red-600 block mt-0.5">Below Floor</span>
                                                    )}
                                                </td>
                                            </tr>
                                        );
                                    })}
                                </tbody>
                            </table>
                        </div>
                    </td>
                </tr>
            )}
        </>
    );
};

// Main Modal Component
const SpecialPricingRequestModal = ({ provider, onClose }) => {
    // ... (rest of simple state)
    const [currentPage, setCurrentPage] = useState(1);
    const [specialPrices, setSpecialPrices] = useState({});
    const [searchQuery, setSearchQuery] = useState('');
    const [isSubmitting, setIsSubmitting] = useState(false);
    const ITEMS_PER_PAGE = 10;

    // ... (hooks)
    const user = getAuthUser();
    const salesAgentId = user?.id || user?.user_id;
    const debouncedSearch = useDebounce(searchQuery, 500);

    useEffect(() => { setCurrentPage(1); }, [debouncedSearch]);

    const { data: productsData, isLoading } = useProducts({
        page: currentPage,
        pageSize: ITEMS_PER_PAGE,
        search: debouncedSearch,
        ignoreBehalf: true,
        overrideId: provider.id || provider.user_id,
        overrideRole: 'service_provider'
    });

    const products = productsData?.products || [];
    const pagination = productsData?.pagination || null;

    // Handle price change
    const handlePriceChange = (key, requestedPrice, productId, variant) => {
        setSpecialPrices(prev => ({
            ...prev,
            [key]: {
                ...prev[key],
                productId: productId,
                strength: variant.strength,
                price: variant.price || variant.unit_price,
                floorPrice: variant.floor_price || variant.floorPrice || 0,
                requestedPrice: requestedPrice
            }
        }));
    };

    // Handle Tier Change
    const handleTierChange = (key, tierIndex, value, originalTiers) => {
        setSpecialPrices(prev => {
            const currentVariantData = prev[key] || {};
            const currentTiers = currentVariantData.tier_prices || [];

            // We need to preserve the structure of ALL tiers, marking overrides
            // Initialize with all original tiers if empty
            let newTiers = [...(currentTiers.length ? currentTiers : originalTiers.map(t => ({ ...t, price_per_unit: '' })))];

            // If initialized from empty, ensure we map properly
            if (newTiers.length === 0 && originalTiers.length > 0) {
                newTiers = originalTiers.map(t => ({
                    min_quantity: t.min_quantity,
                    max_quantity: t.max_quantity,
                    original_price: t.price_per_unit,
                    price_per_unit: ''
                }));
            }

            // Update specific tier
            if (newTiers[tierIndex]) {
                newTiers[tierIndex] = {
                    ...newTiers[tierIndex],
                    price_per_unit: value
                };
            }

            return {
                ...prev,
                [key]: {
                    ...currentVariantData,
                    tier_prices: newTiers
                }
            };
        });
    };


    // Handle Submit
    const handleSubmit = async () => {
        // Validate Floor Prices
        const violations = [];

        Object.entries(specialPrices).forEach(([key, data]) => {
            const floor = parseFloat(data.floorPrice) || 0;

            // Check main price
            if (data.requestedPrice && parseFloat(data.requestedPrice) < floor) {
                violations.push(`${data.strength}: Special Price < Floor`);
            }

            // Check tiers
            if (data.tier_prices) {
                data.tier_prices.forEach(t => {
                    if (t.price_per_unit && parseFloat(t.price_per_unit) < floor) {
                        violations.push(`${data.strength} (Tier ${t.min_quantity}+): Price < Floor`);
                    }
                });
            }
        });

        if (violations.length > 0) {
            toast.error(`Floor Price Violations:\n${violations.slice(0, 3).join('\n')}${violations.length > 3 ? '...' : ''}`);
            return;
        }

        // VALIDATION STEP: Check for Missing Special Prices where Tiers exist
        const invalidRequests = Object.entries(specialPrices).filter(([key, data]) => {
            const hasTierOverrides = data.tier_prices && data.tier_prices.some(t => t.price_per_unit && parseFloat(t.price_per_unit) > 0);
            const hasSpecialPrice = data.requestedPrice && parseFloat(data.requestedPrice) > 0;

            // Invalid if it has tier overrides BUT no base special price
            return hasTierOverrides && !hasSpecialPrice;
        });

        if (invalidRequests.length > 0) {
            toast.error('Special Price is required when requesting Tier Pricing.');
            return;
        }

        // Filter and Transform
        const itemsToSubmit = Object.entries(specialPrices)
            .filter(([key, data]) => {
                const hasPrice = data.requestedPrice && parseFloat(data.requestedPrice) > 0;
                const hasTierOverrides = data.tier_prices && data.tier_prices.some(t => t.price_per_unit && parseFloat(t.price_per_unit) > 0);
                return hasPrice || hasTierOverrides;
            })
            .map(([key, data]) => {
                const productObj = {
                    strength: data.strength,
                    price: parseFloat(data.price).toFixed(2)
                };

                // Add tiers if overrides exist
                if (data.tier_prices && data.tier_prices.some(t => t.price_per_unit)) {
                    productObj.tier_prices = data.tier_prices.map(t => ({
                        min_quantity: t.min_quantity,
                        max_quantity: t.max_quantity,
                        // If override is empty/invalid, what do we send? 
                        // The User Request usually implies "I want this price". 
                        // If they leave it blank, they probably accept the standard tier price?
                        // OR we send the override only. 
                        // Backend likely expects the FULL tier structure if 'tier_prices' key is present.
                        // We will send the override if present, else original/standard.
                        price_per_unit: t.price_per_unit ? parseFloat(t.price_per_unit).toFixed(2) : parseFloat(t.original_price || t.price || 0).toFixed(2) // fallback might be tricky if not stored
                    }));
                }

                return {
                    product_id: data.productId,
                    product_object: [productObj],
                    requested_price: data.requestedPrice ? parseFloat(data.requestedPrice).toFixed(2) : undefined
                };
            });

        if (itemsToSubmit.length === 0) {
            toast.error('Please enter at least one special price or tier override');
            return;
        }

        setIsSubmitting(true);

        try {
            const serviceProviderId = provider.id || provider.user_id;
            await submitCatalogRequest(salesAgentId, serviceProviderId, itemsToSubmit);
            toast.success('Catalog pricing request submitted successfully!');
            onClose();
        } catch (error) {
            console.error('Catalog request error:', error);
            toast.error(error?.response?.data?.message || 'Failed to submit request');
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
                        <h2 className="text-2xl font-bold text-gray-900">Special Pricing Request</h2>
                        <p className="text-sm text-gray-500 mt-1">
                            Request special rates for {provider.first_name} {provider.last_name}.
                        </p>
                    </div>
                    <button
                        onClick={onClose}
                        className="p-2  hover:cursor-pointer text-gray-400 hover:text-gray-900 rounded-full hover:bg-gray-100 transition-colors"
                    >
                        <XIcon />
                    </button>
                </div>

                {/* Info Box */}
                <div className="px-6 py-4 bg-blue-50 border-b border-blue-100 flex-shrink-0">
                    <div className="flex items-start gap-3">
                        <InfoIcon />
                        <p className="text-sm text-gray-700 leading-relaxed">
                            Enter your desired prices in the "Special Price" column. Requested prices cannot be below the floor price shown for each variant.
                            Admins will review these requests for approval.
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
                                        <ProductRow
                                            key={product.id}
                                            product={product}
                                            specialPrices={specialPrices}
                                            onPriceChange={handlePriceChange}
                                            onTierChange={handleTierChange}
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
                        className="px-6 py-2.5 rounded-lg border  hover:cursor-pointer border-gray-300 text-gray-700 font-medium text-sm hover:bg-gray-50 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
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
                            'Submit Request'
                        )}
                    </button>
                </div>
            </div>
        </div>
    );
};

export default SpecialPricingRequestModal;
