import React, { useState } from 'react';
import { API_BASE_URL } from '@/lib/api/config';


/**
 * Product Row Component for ISP Special Pricing
 * Displays a product with its variants in a table row format
 * Allows expanding to manage Tier Pricing
 */
const ProductRowISP = ({ product, specialPrices, onVariantUpdate }) => {
    // Each product can have multiple variants (product_detail)
    // Handle both snake_case (API) and camelCase (Hook normalization)
    const variants = product.product_detail || product.productDetails || [];

    // State to track which variants are expanded
    // using an object or array to track expansion by index
    const [expandedStates, setExpandedStates] = useState({});

    if (variants.length === 0) {
        return null;
    }

    const toggleExpand = (index) => {
        setExpandedStates(prev => ({
            ...prev,
            [index]: !prev[index]
        }));
    };

    // Calculate total rowspan:
    // Base rows = variants.length
    // Sub rows = number of expanded variants
    const totalRowSpan = variants.length + Object.values(expandedStates).filter(Boolean).length;

    return (
        <>
            {variants.map((variant, index) => (
                <VariantRow
                    key={`${product.id}-${variant.strength}-${index}`}
                    product={product}
                    variant={variant}
                    index={index}
                    totalRowSpan={totalRowSpan}
                    isExpanded={!!expandedStates[index]}
                    onToggle={() => toggleExpand(index)}
                    specialPrices={specialPrices}
                    onVariantUpdate={onVariantUpdate}
                />
            ))}
        </>
    );
};

const VariantRow = ({ product, variant, index, totalRowSpan, isExpanded, onToggle, specialPrices, onVariantUpdate }) => {
    const key = `${product.id}-${variant.strength}`;

    // Get current state
    const state = specialPrices[key] || {};

    const requestedPrice = state.requestedPrice !== undefined ? state.requestedPrice : '';

    // Original tiers come from the variant
    const originalTiers = variant.tier_prices || [];

    // Stored tiers (special prices) from state
    const storedTiers = state.tier_prices || [];

    const handleSpecialPriceChange = (val) => {
        onVariantUpdate(key, { requestedPrice: val }, product.id, variant);
    };

    const handleTierPriceChange = (tierIndex, val) => {
        // When a price changes, we need to construct the full tier_prices array
        // We use the original tiers structure (min/max) and overlay the new prices
        // Since tiers are fixed, we map over originalTiers
        const newTiers = originalTiers.map((tier, idx) => {
            // Check if we have a stored override for this index
            const storedPrice = idx === tierIndex ? val : (storedTiers[idx]?.price_per_unit ?? '');

            // Use original values for min/max
            return {
                min_quantity: tier.min_quantity,
                max_quantity: tier.max_quantity,
                // price_per_unit is the only thing changing
                // We store the 'val' (string). 
                // Note: If val is empty string, we store empty string to track "no special price entered"
                price_per_unit: storedPrice,
                // Store original price to fallback on submission
                original_price: tier.price_per_unit
            };
        });

        onVariantUpdate(key, { tier_prices: newTiers }, product.id, variant);
    };

    // Helper to resolve image URL
    const getImageUrl = (imgObj) => {
        if (!imgObj || !imgObj.image) return null;
        const imgPath = imgObj.image;
        if (imgPath.startsWith('http') || imgPath.startsWith('https')) return imgPath;
        return `${API_BASE_URL}${imgPath}`;
    };

    return (
        <>
            <tr className={`border-b border-gray-100 ${isExpanded ? 'bg-blue-50/30' : ''}`}>
                {/* Product Name - Only show on first variant */}
                {index === 0 && (
                    <td className="py-4 px-4 align-top" rowSpan={totalRowSpan}>
                        <div className="flex items-center gap-3">
                            <div className="w-12 h-12 bg-gray-100 rounded flex items-center justify-center overflow-hidden flex-shrink-0">
                               {product.images && product.images.length > 0 && product.images[0]?.url ? (
    <img
        src={product.images[0].url}
        alt={product.name}
        className="w-12 h-12 object-cover rounded"
    />
) : (
    <span className="text-gray-400 text-xs">No Img</span>
)}
                            </div>
                            <div>
                                <div className="text-sm font-medium text-gray-900">{product.name}</div>
                                <div className="text-xs text-gray-400">SKU: {product.sku || product.id}</div>
                            </div>
                        </div>
                    </td>
                )}

                {/* MG-ML (Strength) */}
                <td className="py-4 px-4 align-top">
                    <span className="text-sm text-gray-600 block">{variant.strength}</span>
                    <button
                        onClick={onToggle}
                        className="text-xs text-blue-600 underline mt-1 hover:text-blue-800"
                    >
                        {isExpanded ? 'Hide Tiers' : `Manage Tiers (${originalTiers.length})`}
                    </button>
                </td>

                {/* Standard Price */}
                <td className="py-4 px-4 align-top">
                    <div>
                        <span className="text-sm font-semibold text-gray-900">$ {parseFloat(variant.price || variant.unit_price || 0).toFixed(2)}</span>
                    </div>
                </td>

                {/* Special Price Input */}
                <td className="py-4 px-4 align-top">
                    <div className="relative">
                        <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500 text-sm">$</span>
                        <input
                            type="number"
                            step="0.01"
                            min="0"
                            placeholder="0.00"
                            value={requestedPrice}
                            onChange={(e) => handleSpecialPriceChange(e.target.value)}
                            className="w-full pl-7 pr-4 py-2 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/20"
                        />
                    </div>
                </td>
            </tr>

            {/* Expanded Tier Pricing Section */}
            {isExpanded && (
                <tr className="bg-blue-50/20">
                    <td colSpan="3" className="px-4 py-4">
                        <div className="bg-white border border-gray-200 rounded-lg p-3">
                            <div className="flex justify-between items-center mb-2">
                                <h4 className="text-xs font-bold text-gray-700 uppercase">Tier Pricing</h4>
                                {/* Add Tier Button Removed as requested */}
                            </div>

                            {originalTiers.length === 0 ? (
                                <p className="text-xs text-gray-500 italic text-center py-2">No existing tiers for this product variant.</p>
                            ) : (
                                <table className="w-full text-xs">
                                    <thead>
                                        <tr className="text-gray-500 border-b border-gray-100">
                                            <th className="pb-1 text-left font-medium">Min Qty</th>
                                            <th className="pb-1 text-left font-medium">Max Qty</th>
                                            <th className="pb-1 text-left font-medium">Original Price</th>
                                            <th className="pb-1 text-left font-medium">Special Price</th>
                                        </tr>
                                    </thead>
                                    <tbody className="divide-y divide-gray-50">
                                        {originalTiers.map((tier, idx) => {
                                            // Find the special price entered for this tier, if any
                                            const enteredPrice = storedTiers[idx]?.price_per_unit ?? '';

                                            return (
                                                <tr key={idx}>
                                                    <td className="py-2 pr-2">
                                                        <div className="w-full px-2 py-1 bg-gray-100 border border-gray-200 rounded text-gray-500">
                                                            {tier.min_quantity}
                                                        </div>
                                                    </td>
                                                    <td className="py-2 pr-2">
                                                        <div className="w-full px-2 py-1 bg-gray-100 border border-gray-200 rounded text-gray-500">
                                                            {tier.max_quantity}
                                                        </div>
                                                    </td>
                                                    <td className="py-2 pr-2 text-gray-600 font-medium">
                                                        $ {parseFloat(tier.price_per_unit || 0).toFixed(2)}
                                                    </td>
                                                    <td className="py-2">
                                                        <div className="relative">
                                                            <span className="absolute left-1.5 top-1/2 -translate-y-1/2 text-gray-400">$</span>
                                                            <input
                                                                type="number"
                                                                step="0.01"
                                                                placeholder="Override"
                                                                value={enteredPrice}
                                                                onChange={(e) => handleTierPriceChange(idx, e.target.value)}
                                                                className="w-full pl-4 pr-2 py-1 border border-gray-200 rounded focus:border-blue-500 outline-none bg-white"
                                                            />
                                                        </div>
                                                    </td>
                                                </tr>
                                            );
                                        })}
                                    </tbody>
                                </table>
                            )}
                        </div>
                    </td>
                </tr>
            )}
        </>
    );
};

export default ProductRowISP;
