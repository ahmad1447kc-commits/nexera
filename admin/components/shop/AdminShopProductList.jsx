'use client';

import React, { useState, useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { addToCart } from '@/store/slices/cartSlice';
import { useProducts, useApprovedProducts } from '@/lib/hooks/useProducts';
import { useDebounce } from '@/lib/hooks/useDebounce';
import { getTierPrice, calculateSavings } from '@/lib/utils/pricingUtils';
import { Search, ShoppingCart, ChevronDown, Check, X } from 'lucide-react';
import Image from 'next/image';

// Responsive Product Item Component
const ResponsiveProductItem = ({ product, isSpecialProduct }) => {
    const dispatch = useDispatch();
    const [selectedStrength, setSelectedStrength] = useState(product.strengthOptions?.[0] || '');
    const [quantity, setQuantity] = useState(1);

    // Derived state
    const selectedDetail = product.productDetails?.find(d => d.strength === selectedStrength);
    const availableQuantity = selectedDetail ? parseInt(selectedDetail.quantity) : 30;

    // Price logic
    const isCurrentStrengthSpecial = isSpecialProduct || (selectedDetail?.unit_price && !selectedDetail?.price);

    // Calculate base price
    const actualBasePrice = selectedDetail
        ? parseFloat(selectedDetail.price || selectedDetail.unit_price) // For special products, this IS the special price
        : product.price;

    const tierPrices = selectedDetail?.tier_prices || [];

    // Calculate effective unit price
    // Enable tier pricing even for special products if tiers are present
    const unitPrice = tierPrices.length > 0
        ? getTierPrice(tierPrices, quantity, actualBasePrice)
        : actualBasePrice;

    // Reset quantity when strength changes
    useEffect(() => {
        setQuantity(1);
    }, [selectedStrength]);

    const handleQuantityChange = (val) => {
        if (val >= 1 && val <= availableQuantity) {
            setQuantity(val);
        }
    };

    const handleAddToCart = () => {
        dispatch(addToCart({
            productId: product.id,
            name: product.name,
            image: product.image,
            unitPrice: unitPrice,
            quantity: quantity,
            maxQuantity: availableQuantity,
            strength: selectedStrength,
            category: product.category,
            stockStatus: product.stockStatus,
            sku: product.sku,
            child_sku: selectedDetail?.child_sku || '',
            basePrice: actualBasePrice,
            tierPrices: tierPrices,
            isSpecialProduct: isCurrentStrengthSpecial
        }));
    };

    // Tier Pricing Tooltip/Indicator
    const TierPricingInfo = () => {
        if (!tierPrices || tierPrices.length === 0) return null;

        return (
            <div className="group relative inline-block ml-2">
                <span className="cursor-help inline-flex items-center justify-center px-1.5 py-0.5 rounded text-[10px] font-bold bg-blue-100 text-blue-700 hover:bg-blue-200 transition-colors">
                    Tier Pricing
                </span>

                {/* Tooltip */}
                <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 w-48 bg-white rounded-lg shadow-xl border border-gray-100 p-2 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 z-10">
                    <div className="text-[10px] font-semibold text-gray-400 uppercase mb-1 border-b border-gray-100 pb-1">
                        Volume Discounts
                    </div>
                    <div className="space-y-1">
                        {tierPrices.map((tier, idx) => (
                            <div key={idx} className="flex justify-between text-xs">
                                <span className="text-gray-600">
                                    {tier.min_quantity}
                                    {tier.max_quantity ? ` - ${tier.max_quantity}` : '+'}
                                </span>
                                <span className="font-bold text-gray-900">
                                    ${parseFloat(tier.price_per_unit).toFixed(2)}
                                </span>
                            </div>
                        ))}
                    </div>
                    {/* Arrow */}
                    <div className="absolute top-full left-1/2 -translate-x-1/2 -mt-1 border-4 border-transparent border-t-white"></div>
                </div>
            </div>
        );
    };

    return (
        <div className="bg-white rounded-xl border border-gray-100 shadow-sm hover:shadow-md transition-shadow overflow-hidden">
            {/* Mobile & Tablet Layout (< lg) */}
            <div className="lg:hidden">
                {/* Product Header - Mobile */}
                <div className="flex items-start gap-3 p-4 border-b border-gray-100">
                    {/* Image */}
                    <div className="w-20 h-20 sm:w-24 sm:h-24 flex-shrink-0 bg-gray-50 rounded-lg flex items-center justify-center overflow-hidden border border-gray-100">
                        {product.image ? (
                            <img
                                src={product.image}
                                alt={product.name}
                                className="w-full h-full object-contain mix-blend-multiply"
                            />
                        ) : (
                            <div className="text-gray-300 text-xs">No Image</div>
                        )}
                    </div>

                    {/* Info */}
                    <div className="flex-1 min-w-0">
                        <h3 className="text-base sm:text-lg font-bold text-gray-900 line-clamp-2 mb-1">
                            {product.name}
                        </h3>
                        <p className="text-xs text-gray-500 uppercase tracking-wider font-semibold mb-2">
                            {product.categoryName || 'Category'}
                        </p>
                        {product.stockStatus === 'In stock' ? (
                            <span className="inline-flex items-center gap-1 text-[10px] font-bold text-green-600 bg-green-50 px-2 py-1 rounded-full">
                                <Check size={10} strokeWidth={3} /> In Stock
                            </span>
                        ) : (
                            <span className="inline-flex items-center gap-1 text-[10px] font-bold text-red-600 bg-red-50 px-2 py-1 rounded-full">
                                <X size={10} strokeWidth={3} /> Out of Stock
                            </span>
                        )}
                    </div>
                </div>

                {/* Controls - Mobile */}
                <div className="p-4 space-y-3">
                    {/* Strength & Quantity Row */}
                    <div className="grid grid-cols-2 gap-3">
                        {/* Strength */}
                        <div>
                            <label className="block text-[10px] font-bold text-gray-400 uppercase mb-1.5">
                                Strength
                            </label>
                            <div className="relative">
                                <select
                                    value={selectedStrength}
                                    onChange={(e) => setSelectedStrength(e.target.value)}
                                    className="w-full appearance-none bg-gray-50 border border-gray-200 rounded-lg py-2.5 pl-3 pr-8 text-sm font-medium text-gray-700 focus:outline-none focus:border-indigo-500 transition-colors"
                                >
                                    {product.strengthOptions?.map((opt, idx) => (
                                        <option key={idx} value={opt}>{opt}</option>
                                    ))}
                                </select>
                                <ChevronDown className="absolute right-2 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none" size={14} />
                            </div>
                        </div>

                        {/* Quantity */}
                        <div>
                            <label className="block text-[10px] font-bold text-gray-400 uppercase mb-1.5">
                                Quantity
                            </label>
                            <div className="flex items-center justify-between bg-gray-50 border border-gray-200 rounded-lg h-10 px-1">
                                <button
                                    onClick={() => handleQuantityChange(quantity - 1)}
                                    disabled={quantity <= 1}
                                    className="w-9 h-full flex items-center justify-center text-gray-600 hover:bg-gray-100 disabled:opacity-30 rounded transition-colors font-semibold"
                                >
                                    −
                                </button>
                                <span className="text-sm font-semibold text-gray-900 px-2">
                                    {quantity}
                                </span>
                                <button
                                    onClick={() => handleQuantityChange(quantity + 1)}
                                    disabled={quantity >= availableQuantity}
                                    className="w-9 h-full flex items-center justify-center text-gray-600 hover:bg-gray-100 disabled:opacity-30 rounded transition-colors font-semibold"
                                >
                                    +
                                </button>
                            </div>
                        </div>
                    </div>

                    {/* Price & Add to Cart */}
                    <div className="flex items-center justify-between gap-3">
                        <div>
                            <div className="text-[10px] font-bold text-gray-400 uppercase mb-0.5 flex items-center">
                                Total Price
                                <TierPricingInfo />
                            </div>
                            <div className="flex flex-col">
                                {unitPrice < actualBasePrice && (
                                    <span className="text-xs text-gray-400 line-through">
                                        ${(actualBasePrice * quantity).toFixed(2)}
                                    </span>
                                )}
                                <div className="text-2xl font-bold text-gray-900">
                                    ${(unitPrice * quantity).toFixed(2)}
                                </div>
                            </div>
                        </div>
                        <button
                            onClick={handleAddToCart}
                            disabled={product.stockStatus !== 'In stock'}
                            className="flex-1 max-w-[180px] h-11 px-5 bg-[#0C3C7C] hover:bg-[#1e293b] text-white rounded-lg flex items-center justify-center gap-2 text-sm font-bold transition-all shadow-md active:scale-95 disabled:bg-gray-300 disabled:cursor-not-allowed disabled:shadow-none"
                        >
                            <ShoppingCart size={16} />
                            <span className="hidden sm:inline">Add to Cart</span>
                            <span className="sm:hidden">Add</span>
                        </button>
                    </div>
                </div>
            </div>

            {/* Desktop Layout (lg+) */}
            <div className="hidden lg:flex items-center gap-6 p-5">
                {/* Image */}
                <div className="w-24 h-24 xl:w-28 xl:h-28 flex-shrink-0 bg-gray-50 rounded-lg flex items-center justify-center overflow-hidden border border-gray-100">
                    {product.image ? (
                        <img
                            src={product.image}
                            alt={product.name}
                            className="w-full h-full object-contain mix-blend-multiply"
                        />
                    ) : (
                        <div className="text-gray-300 text-xs">No Image</div>
                    )}
                </div>

                {/* Info */}
                <div className="flex-1 min-w-0">
                    <h3 className="text-lg xl:text-xl font-bold text-gray-900 truncate">
                        {product.name}
                    </h3>
                    <p className="text-xs text-gray-500 uppercase tracking-wider font-semibold mt-1">
                        {product.categoryName || 'Category'}
                    </p>
                    {product.stockStatus === 'In stock' ? (
                        <span className="inline-flex items-center gap-1 text-[10px] font-bold text-green-600 bg-green-50 px-2 py-1 rounded-full mt-2">
                            <Check size={10} strokeWidth={3} /> In Stock
                        </span>
                    ) : (
                        <span className="inline-flex items-center gap-1 text-[10px] font-bold text-red-600 bg-red-50 px-2 py-1 rounded-full mt-2">
                            <X size={10} strokeWidth={3} /> Out of Stock
                        </span>
                    )}
                </div>

                {/* Controls */}
                <div className="flex items-center gap-4 xl:gap-6 flex-shrink-0">
                    {/* Strength */}
                    <div className="w-36 xl:w-40">
                        <label className="block text-[10px] font-bold text-gray-400 uppercase mb-1.5">
                            Strength
                        </label>
                        <div className="relative">
                            <select
                                value={selectedStrength}
                                onChange={(e) => setSelectedStrength(e.target.value)}
                                className="w-full appearance-none bg-gray-50 border border-gray-200 rounded-lg py-2.5 pl-3 pr-8 text-sm font-medium text-gray-700 focus:outline-none focus:border-indigo-500 transition-colors"
                            >
                                {product.strengthOptions?.map((opt, idx) => (
                                    <option key={idx} value={opt}>{opt}</option>
                                ))}
                            </select>
                            <ChevronDown className="absolute right-2 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none" size={14} />
                        </div>
                    </div>

                    {/* Quantity */}
                    <div className="w-28 xl:w-32">
                        <label className="block text-[10px] font-bold text-gray-400 uppercase mb-1.5 text-center">
                            Quantity
                        </label>
                        <div className="flex items-center justify-between bg-gray-50 border border-gray-200 rounded-lg h-10 px-1">
                            <button
                                onClick={() => handleQuantityChange(quantity - 1)}
                                disabled={quantity <= 1}
                                className="w-8 h-full flex items-center justify-center text-gray-600 hover:bg-gray-100 disabled:opacity-30 rounded transition-colors font-semibold"
                            >
                                −
                            </button>
                            <span className="text-sm font-semibold text-gray-900 w-10 text-center">
                                {quantity}
                            </span>
                            <button
                                onClick={() => handleQuantityChange(quantity + 1)}
                                disabled={quantity >= availableQuantity}
                                className="w-8 h-full flex items-center justify-center text-gray-600 hover:bg-gray-100 disabled:opacity-30 rounded transition-colors font-semibold"
                            >
                                +
                            </button>
                        </div>
                    </div>

                    {/* Price */}
                    <div className="w-24 xl:w-28 text-right">
                        <label className="block text-[10px] font-bold text-gray-400 uppercase mb-1.5 flex items-center justify-end">
                            Price
                            <TierPricingInfo />
                        </label>
                        <div className="flex flex-col items-end">
                            {unitPrice < actualBasePrice && (
                                <span className="text-xs text-gray-400 line-through">
                                    ${(actualBasePrice * quantity).toFixed(2)}
                                </span>
                            )}
                            <div className="text-lg xl:text-xl font-bold text-gray-900">
                                ${(unitPrice * quantity).toFixed(2)}
                            </div>
                        </div>
                    </div>

                    {/* Add Button */}
                    <button
                        onClick={handleAddToCart}
                        disabled={product.stockStatus !== 'In stock'}
                        className="h-10 xl:h-11 px-5 xl:px-6 bg-[#0C3C7C] hover:bg-[#1e293b] text-white rounded-lg flex items-center justify-center gap-2 text-sm font-bold transition-all shadow-md active:scale-95 disabled:bg-gray-300 disabled:cursor-not-allowed disabled:shadow-none whitespace-nowrap"
                    >
                        <ShoppingCart size={16} />
                        Add to Cart
                    </button>
                </div>
            </div>
        </div>
    );
};

const AdminShopProductList = () => {
    const [activeTab, setActiveTab] = useState('all'); // 'all' | 'special'
    const [searchQuery, setSearchQuery] = useState('');
    const [currentPage, setCurrentPage] = useState(1);
    const debouncedSearch = useDebounce(searchQuery, 500);

    const PRODUCTS_PER_PAGE = 20;

    // Reset pagination on filter change
    useEffect(() => {
        setCurrentPage(1);
    }, [activeTab, debouncedSearch]);

    // Data fetching
    const {
        data: standardProducts,
        isLoading: standardLoading
    } = useProducts({
        page: currentPage,
        pageSize: PRODUCTS_PER_PAGE,
        search: debouncedSearch,
    });

    const {
        data: specialProducts,
        isLoading: specialLoading
    } = useApprovedProducts({
        page: currentPage,
        pageSize: PRODUCTS_PER_PAGE,
        search: debouncedSearch,
    });

    // Determine current data
    const isLoading = activeTab === 'all' ? standardLoading : specialLoading;
    const productsData = activeTab === 'all' ? standardProducts : specialProducts;
    const products = productsData?.products || [];

    return (
        <div className="flex flex-col gap-4 sm:gap-6 px-3 sm:px-4 lg:px-0">
            {/* Controls Header */}
            <div className="flex flex-col gap-3 sm:gap-4 bg-white p-3 sm:p-4 rounded-xl border border-gray-100 shadow-sm">

                {/* Tabs */}
                <div className="flex p-1 bg-gray-100 rounded-lg">
                    <button
                        onClick={() => setActiveTab('all')}
                        className={`flex-1 px-4 sm:px-6 py-2 sm:py-2.5 rounded-md text-xs sm:text-sm font-medium transition-all ${activeTab === 'all'
                            ? 'bg-white text-gray-900 shadow-sm'
                            : 'text-gray-500 hover:text-gray-700'
                            }`}
                    >
                        Products
                    </button>
                    <button
                        onClick={() => setActiveTab('special')}
                        className={`flex-1 px-4 sm:px-6 py-2 sm:py-2.5 rounded-md text-xs sm:text-sm font-medium transition-all ${activeTab === 'special'
                            ? 'bg-white text-gray-900 shadow-sm'
                            : 'text-gray-500 hover:text-gray-700'
                            }`}
                    >
                        Special Price Products
                    </button>
                </div>

                {/* Search */}
                <div className="relative">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
                    <input
                        type="text"
                        placeholder="Search products..."
                        className="w-full pl-10 pr-4 py-2.5 sm:py-3 bg-gray-50 border-none rounded-lg text-sm focus:ring-2 focus:ring-indigo-100 text-gray-900"
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                    />
                </div>
            </div>

            {/* List Content */}
            {isLoading ? (
                <div className="flex items-center justify-center py-16 sm:py-20">
                    <div className="flex flex-col items-center gap-3 text-indigo-600">
                        <div className="animate-spin rounded-full h-8 w-8 sm:h-10 sm:w-10 border-b-2 border-current"></div>
                        <span className="text-sm font-medium">Loading products...</span>
                    </div>
                </div>
            ) : products.length > 0 ? (
                <div className="space-y-3 sm:space-y-4">
                    {products.map(product => (
                        <ResponsiveProductItem
                            key={product.id}
                            product={product}
                            isSpecialProduct={activeTab === 'special'}
                        />
                    ))}

                    {/* Pagination */}
                    {productsData?.pagination?.totalPages > 1 && (
                        <div className="flex justify-center pt-4 sm:pt-6 pb-2 sm:pb-4">
                            <div className="flex gap-2">
                                <button
                                    onClick={() => setCurrentPage(p => Math.max(1, p - 1))}
                                    disabled={currentPage === 1}
                                    className="px-3 sm:px-4 py-2 bg-white border border-gray-200 rounded-lg text-xs sm:text-sm text-gray-600 hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed transition-colors font-medium"
                                >
                                    Previous
                                </button>
                                <span className="px-3 sm:px-4 py-2 text-xs sm:text-sm text-gray-600 flex items-center font-medium">
                                    <span className="hidden sm:inline">Page </span>
                                    {currentPage}
                                    <span className="hidden sm:inline"> of </span>
                                    <span className="sm:hidden">/</span>
                                    {productsData.pagination.totalPages}
                                </span>
                                <button
                                    onClick={() => setCurrentPage(p => Math.min(productsData.pagination.totalPages, p + 1))}
                                    disabled={currentPage === productsData.pagination.totalPages}
                                    className="px-3 sm:px-4 py-2 bg-white border border-gray-200 rounded-lg text-xs sm:text-sm text-gray-600 hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed transition-colors font-medium"
                                >
                                    Next
                                </button>
                            </div>
                        </div>
                    )}
                </div>
            ) : (
                <div className="text-center py-16 sm:py-20 bg-white rounded-xl border border-gray-100 border-dashed">
                    <div className="text-4xl sm:text-5xl mb-3 sm:mb-4">📦</div>
                    <p className="text-gray-500 text-sm sm:text-base">No products found.</p>
                    {searchQuery && (
                        <p className="text-gray-400 text-xs sm:text-sm mt-2">
                            Try adjusting your search terms
                        </p>
                    )}
                </div>
            )}
        </div>
    );
};

export default AdminShopProductList;