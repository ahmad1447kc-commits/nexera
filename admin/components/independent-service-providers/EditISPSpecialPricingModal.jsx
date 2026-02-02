'use client';

import React, { useState, useEffect } from 'react';
import { updateISPSpecialPricing } from '@/lib/api/ispSpecialPricingApi';
import toast from 'react-hot-toast';
import { useQueryClient } from '@tanstack/react-query';
import { X } from 'lucide-react';

const EditISPSpecialPricingModal = ({ specialPricingItem, isOpen, onClose, onSuccess }) => {
    const queryClient = useQueryClient();
    const [formData, setFormData] = useState({
        strength: '',
        // quantity: '',
        standardPrice: '',
        requestedPrice: '',
        approvalStatus: 'approved'
    });
    const [isSubmitting, setIsSubmitting] = useState(false);

    // Initialize form data when modal opens
    useEffect(() => {
        if (isOpen && specialPricingItem) {
            // Handle both new flattened structure and old nested structure
            const strength = specialPricingItem.strength || specialPricingItem.product_object?.[0]?.strength || '';
            const price = specialPricingItem.price || specialPricingItem.product_object?.[0]?.price || '';
            const quantity = specialPricingItem.quantity || specialPricingItem.product_object?.[0]?.quantity || '';

            // Parse tiers
            // Tiers might be in specialPricingItem.tier_prices or nested
            // For editing, we assume the structure matches what needs to be edited. 
            // If checking against "original" tiers, we might need the original product info, but here we likely only have the saved special pricing?
            // User said "admin cannot remove tiers or add new tiers they are fixed". 
            // If the saved object only has the overridden tiers, we might miss the original structure if we don't fetch the product?
            // However, assuming specialPricingItem contains the Full tier list (saved) OR we just edit what is there.
            // If it's a "Catalog View", it's the saved special pricing.
            const tiers = specialPricingItem.tier_prices || specialPricingItem.product_object?.[0]?.tier_prices || [];

            setFormData({
                strength: strength,
                quantity: quantity,
                standardPrice: price,
                requestedPrice: specialPricingItem.requested_price || '',
                approvalStatus: specialPricingItem.approval_status || 'approved',
                tier_prices: tiers.map(t => ({
                    ...t,
                    // If editing, price_per_unit is the saved special price. 
                    // We might need to know the 'original_price' to show placeholder? 
                    // If the API doesn't return original_price, we can't show it. 
                    // We'll proceed with what we have.
                    price_per_unit: t.price_per_unit || '',
                    original_price: t.original_price // Hopefully backend returns this
                }))
            });
        }
    }, [isOpen, specialPricingItem]);

    // Handle input change
    const handleChange = (field, value) => {
        setFormData(prev => ({
            ...prev,
            [field]: value
        }));
    };

    // Handle tier change
    const handleTierChange = (index, value) => {
        setFormData(prev => {
            const newTiers = [...prev.tier_prices];
            newTiers[index] = {
                ...newTiers[index],
                price_per_unit: value
            };
            return {
                ...prev,
                tier_prices: newTiers
            };
        });
    };

    // Handle submit
    const handleSubmit = async (e) => {
        e.preventDefault();

        // Validation - requestedPrice is required OR tiers? 
        // Logic broadly allows either, but main form requires requestedPrice.
        if ((!formData.requestedPrice || parseFloat(formData.requestedPrice) < 0) && (!formData.tier_prices || formData.tier_prices.length === 0)) {
            toast.error('Please enter a valid special price');
            return;
        }

        setIsSubmitting(true);

        try {
            const productObject = [{
                strength: formData.strength,
                quantity: formData.quantity,
                price: parseFloat(formData.standardPrice).toFixed(2),
                // Include tiers in product object
                tier_prices: formData.tier_prices?.map(t => ({
                    min_quantity: t.min_quantity,
                    max_quantity: t.max_quantity,
                    // Use new price or fallback to original/existing if empty logic is desired?
                    // Here we send what's in the input. If it's empty string, we verify if backend accepts it.
                    // Based on "Restricted Mode" in Add Modal preventing empty price submission via fallback, here we should probably do same.
                    // But if we don't have original_price (if API didn't return it), we might be stuck.
                    // We'll send what we have. If user clears it, maybe they want to revert?
                    // If we assume "empty = revert to original", we'd send original.
                    price_per_unit: t.price_per_unit || t.original_price || t.price // Fallback chain
                }))
            }];

            await updateISPSpecialPricing(
                specialPricingItem.id,
                productObject,
                parseFloat(formData.requestedPrice).toFixed(2),
                formData.approvalStatus
            );

            // Invalidate products cache to refresh the Add Modal list
            queryClient.invalidateQueries({ queryKey: ['products'] });

            toast.success('Special pricing updated successfully!');
            onSuccess?.();
            onClose();
        } catch (error) {
            console.error('Error updating special pricing:', error);
            toast.error(error?.response?.data?.message || 'Failed to update special pricing');
        } finally {
            setIsSubmitting(false);
        }
    };

    if (!isOpen) return null;

    return (
        <div className="fixed inset-0 z-[110] flex items-center justify-center p-4">
            {/* Backdrop */}
            <div
                className="absolute inset-0 bg-black/50 backdrop-blur-sm"
                onClick={onClose}
            />

            {/* Modal */}
            <div className="relative bg-white rounded-lg shadow-2xl max-w-2xl w-full">
                {/* Header */}
                <div className="px-6 py-4 border-b border-gray-100 flex items-center justify-between">
                    <div>
                        <h2 className="text-xl font-bold text-gray-900">Edit Special Pricing</h2>
                        <p className="text-sm text-gray-500 mt-1">
                            Update pricing for {specialPricingItem?.product_name}
                        </p>
                    </div>
                    <button
                        onClick={onClose}
                        className="p-2 text-gray-400 hover:text-gray-900 rounded-full hover:bg-gray-100 transition-colors"
                    >
                        <X size={24} />
                    </button>
                </div>

                {/* Form */}
                <form onSubmit={handleSubmit} className="p-6 space-y-4">
                    {/* Product Info (Read-only) */}
                    <div className="bg-blue-50 border border-blue-100 rounded-lg p-4">
                        <div className="flex items-center gap-3">
                            {specialPricingItem?.product_image && (
                                <div className="w-12 h-12 bg-white rounded flex items-center justify-center overflow-hidden">
                                    <img src={specialPricingItem.product_image} alt={specialPricingItem.product_name} className="w-full h-full object-cover" />
                                </div>
                            )}
                            <div>
                                <div className="text-sm font-semibold text-gray-900">{specialPricingItem?.product_name}</div>
                                <div className="text-xs text-gray-500">Product ID: {specialPricingItem?.product_id}</div>
                                {formData.strength && <div className="text-xs text-gray-500">Strength: {formData.strength}</div>}
                            </div>
                        </div>
                    </div>

                    {/* Tier Pricing Section */}
                    <div className="bg-white border rounded-lg p-4">
                        <label className="block text-sm font-medium text-gray-700 mb-3">
                            Tier Pricing overrides
                        </label>

                        {formData.tier_prices && formData.tier_prices.length > 0 ? (
                            <div className="overflow-x-auto">
                                <table className="w-full text-sm">
                                    <thead>
                                        <tr className="bg-gray-50 border-b border-gray-100">
                                            <th className="py-2 px-3 text-left font-medium text-gray-600">Min</th>
                                            <th className="py-2 px-3 text-left font-medium text-gray-600">Max</th>
                                            {/* <th className="py-2 px-3 text-left font-medium text-gray-600">Original</th> */}
                                            <th className="py-2 px-3 text-left font-medium text-gray-600">Special Price</th>
                                        </tr>
                                    </thead>
                                    <tbody className="divide-y divide-gray-50">
                                        {formData.tier_prices.map((tier, index) => (
                                            <tr key={index}>
                                                <td className="py-2 px-3 text-gray-500">{tier.min_quantity}</td>
                                                <td className="py-2 px-3 text-gray-500">{tier.max_quantity}</td>
                                                {/* <td className="py-2 px-3 text-gray-500">${parseFloat(tier.original_price || 0).toFixed(2)}</td> */}
                                                <td className="py-2 px-3">
                                                    <div className="relative max-w-[120px]">
                                                        <span className="absolute left-2 top-1/2 -translate-y-1/2 text-gray-400">$</span>
                                                        <input
                                                            type="number"
                                                            step="0.01"
                                                            min="0"
                                                            value={tier.price_per_unit || ''}
                                                            onChange={(e) => handleTierChange(index, e.target.value)}
                                                            placeholder={tier.original_price ? parseFloat(tier.original_price).toFixed(2) : "0.00"}
                                                            className="w-full pl-6 pr-2 py-1.5 border border-gray-200 rounded text-sm focus:border-blue-500 outline-none"
                                                        />
                                                    </div>
                                                </td>
                                            </tr>
                                        ))}
                                    </tbody>
                                </table>
                            </div>
                        ) : (
                            <p className="text-sm text-gray-400 italic">No tier pricing available for this product.</p>
                        )}
                    </div>

                    {/* Special Price */}
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                            Special Price ($) <span className="text-red-500">*</span>
                        </label>
                        <input
                            type="number"
                            step="0.01"
                            min="0"
                            value={formData.requestedPrice}
                            onChange={(e) => handleChange('requestedPrice', e.target.value)}
                            className="w-full px-4 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/20"
                            placeholder="0.00"
                            required
                        />
                    </div>

                    {/* Footer Actions */}
                    <div className="flex items-center justify-end gap-3 pt-4 border-t border-gray-100">
                        <button
                            type="button"
                            onClick={onClose}
                            disabled={isSubmitting}
                            className="px-6 py-2.5 rounded-lg border border-gray-300 text-gray-700 font-medium text-sm hover:bg-gray-50 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                        >
                            Cancel
                        </button>
                        <button
                            type="submit"
                            disabled={isSubmitting}
                            className="px-6 py-2.5 rounded-lg bg-[#0f3460] text-white font-semibold text-sm hover:bg-[#0a2342] transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2"
                        >
                            {isSubmitting ? (
                                <>
                                    <svg className="animate-spin h-4 w-4" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                                    </svg>
                                    Updating...
                                </>
                            ) : (
                                'Update Special Pricing'
                            )}
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
};

export default EditISPSpecialPricingModal;
