"use client";
import React, { useState, useEffect } from "react";
import Link from "next/link";
import { useRouter, usePathname, useSearchParams } from "next/navigation";
import { useDispatch, useSelector } from "react-redux";
import toast from "react-hot-toast";
import { selectUser } from "@/store/slices/authSlice";
import { selectBehalfMode } from "@/store/slices/behalfSlice";
import { addToCart } from "@/store/slices/cartSlice";
import { setSelectedProduct } from "@/store/slices/selectedProductSlice";
import { useFilters } from "@/lib/hooks/useFilters";
import { useProducts, useApprovedProducts } from "@/lib/hooks/useProducts";
import { useDebounce } from "@/lib/hooks/useDebounce";
import {
  getTierPrice,
  calculateTierTotal,
  getBasePrice,
  calculateSavings,
} from "@/lib/utils/pricingUtils";
import EditBehalfModal from "@/components/cart/EditBehalfModal";
import Image from "next/image";
import Pagination from "@/components/reusableComponents/Pagination";

// Icons
const CheckIcon = () => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="10"
    height="10"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="4"
    strokeLinecap="round"
    strokeLinejoin="round"
    className="text-white"
  >
    <polyline points="20 6 9 17 4 12"></polyline>
  </svg>
);

const CartIcon = () => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="18"
    height="18"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <circle cx="8" cy="21" r="1" />
    <circle cx="19" cy="21" r="1" />
    <path d="M2.05 2.05h2l2.66 12.42a2 2 0 0 0 2 1.58h9.78a2 2 0 0 0 1.95-1.57l1.65-7.43H5.12" />
  </svg>
);

const CheckCircleIcon = () => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="16"
    height="16"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    className="text-green-500"
  >
    <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"></path>
    <polyline points="22 4 12 14.01 9 11.01"></polyline>
  </svg>
);

const ChevronDownIcon = () => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="16"
    height="16"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    className="text-gray-500"
  >
    <path d="m6 9 6 6 6-6" />
  </svg>
);

const XIcon = () => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="24"
    height="24"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <path d="M18 6 6 18" />
    <path d="m6 6 12 12" />
  </svg>
);

const SlidersIcon = () => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="18"
    height="18"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <line x1="4" x2="20" y1="21" y2="21" />
    <line x1="4" x2="20" y1="3" y2="3" />
    <line x1="4" x2="20" y1="12" y2="12" />
    <circle cx="8" cy="12" r="2" />
    <circle cx="16" cy="3" r="2" />
    <circle cx="12" cy="21" r="2" />
  </svg>
);

const SearchIcon = () => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="18"
    height="18"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <circle cx="11" cy="11" r="8"></circle>
    <path d="m21 21-4.3-4.3"></path>
  </svg>
);

// Sidebar Filter Item Component (Radio button style for single selection)
const FilterItem = ({ label, count, active = false, onClick }) => (
  <div
    onClick={onClick}
    className="flex items-center gap-3 py-2 cursor-pointer group select-none"
  >
    <div
      className={`w-5 h-5 rounded-full border-2 flex items-center justify-center transition-all flex-shrink-0
            ${active ? "border-[#0f3460] bg-[#0f3460]" : "border-gray-300 bg-white group-hover:border-gray-400"}
        `}
    >
      {active && <div className="w-2.5 h-2.5 rounded-full bg-white"></div>}
    </div>
    <span
      className={`text-sm ${active ? "font-bold text-gray-900" : "font-normal text-gray-600 group-hover:text-gray-900"}`}
    >
      {label}
    </span>
    {count !== undefined && (
      <span className="text-xs text-gray-300 ml-auto font-light">
        ({count})
      </span>
    )}
  </div>
);

// Reusable Filter Content
const FilterContent = ({
  mobile = false,
  closeMobile,
  selectedCategory,
  setSelectedCategory,
  selectedStock,
  setSelectedStock,
  filterData,
  filtersLoading,
}) => {
  const toggleCategory = (categoryId) => {
    // Single category selection - toggle off if same category clicked
    if (selectedCategory === categoryId) {
      setSelectedCategory(null);
    } else {
      setSelectedCategory(categoryId);
    }
  };

  const toggleStock = (stockStatus) => {
    if (selectedStock === stockStatus) {
      setSelectedStock(null);
    } else {
      setSelectedStock(stockStatus);
    }
  };

  return (
    <div
      className={`space-y-12 ${mobile ? "p-6 h-full overflow-y-auto pb-32" : ""}`}
    >
      {/* Category Filter */}
      <div>
        <h4 className="font-bold text-gray-900 mb-5 text-base">
          Filter by Category
        </h4>
        {filtersLoading ? (
          <div className="py-4 text-center">
            <p className="text-sm text-gray-500">Loading...</p>
          </div>
        ) : (
          <div className="flex flex-col gap-2">
            {/* All Categories Option */}
            <FilterItem
              label="All Categories"
              count={filterData?.totalProducts}
              active={selectedCategory === null}
              onClick={() => setSelectedCategory(null)}
            />
            {filterData?.categories?.map((category) => (
              <FilterItem
                key={category.id}
                label={category.name}
                count={category.product_count}
                active={selectedCategory === category.id}
                onClick={() => toggleCategory(category.id)}
              />
            ))}
          </div>
        )}
      </div>

      {/* Stock Status Filter */}
      <div>
        <h4 className="font-bold text-gray-900 mb-5 text-base">
          Filter by Stock
        </h4>
        {filtersLoading ? (
          <div className="py-4 text-center">
            <p className="text-sm text-gray-500">Loading...</p>
          </div>
        ) : (
          <div className="flex flex-col gap-2">
            <FilterItem
              label="All Products"
              count={filterData?.totalProducts}
              active={selectedStock === null}
              onClick={() => setSelectedStock(null)}
            />
            <FilterItem
              label="In Stock"
              count={filterData?.inStock}
              active={selectedStock === "in_stock"}
              onClick={() => toggleStock("in_stock")}
            />
            <FilterItem
              label="Out of Stock"
              count={filterData?.outOfStock}
              active={selectedStock === "out_of_stock"}
              onClick={() => toggleStock("out_of_stock")}
            />
          </div>
        )}
      </div>

      {/* Mobile Only: Apply Button */}
      {mobile && (
        <div className="mt-8">
          <button
            onClick={closeMobile}
            className="w-full bg-black text-white py-3.5 rounded-full font-bold text-xs uppercase tracking-widest shadow-lg"
          >
            Apply Filters
          </button>
        </div>
      )}
    </div>
  );
};

// Product Card Component
const ProductCard = ({ product, categories, isSpecialProduct = false }) => {
  const dispatch = useDispatch();
  const router = useRouter();
  const [selectedStrength, setSelectedStrength] = useState(
    product.strengthOptions[0] || "",
  );

  // Get the product detail for selected strength
  const selectedDetail = product.productDetails?.find(
    (detail) => detail.strength === selectedStrength,
  );

  // Determine if the CURRENT strength is a special product
  // It is special if:
  // 1. The card is in the 'Special' tab (isSpecialProduct prop is true)
  // 2. OR it has unit_price different from price (indicating special pricing)
  // 3. OR the specific detail has unit_price but no price field
  const hasSpecialPrice =
    selectedDetail?.price &&
    selectedDetail?.unit_price &&
    parseFloat(selectedDetail.unit_price) !== parseFloat(selectedDetail.price);
  const isCurrentStrengthSpecial =
    isSpecialProduct ||
    hasSpecialPrice ||
    (selectedDetail?.unit_price && !selectedDetail?.price);

  const availableQuantity = selectedDetail
    ? parseInt(selectedDetail.quantity)
    : 30;

  // Get tier prices for the selected detail
  const tierPrices =
    selectedDetail?.tier_prices || selectedDetail?.tierPrices || [];

  // DEBUG: Inspect tier data
  // console.log(`Product: ${product.name}`, { selectedDetail, tierPrices });

  const [quantity, setQuantity] = useState(1);

  const categoryName =
    product.categoryName ||
    categories.find((cat) => cat.id === product.category)?.name ||
    "";

  // Get the actual base price - handle both regular (price) and special (unit_price) products
  // For special products: prioritize unit_price (requested_price/special price)
  // For regular products: use price field
  const actualBasePrice = selectedDetail
    ? isCurrentStrengthSpecial
      ? parseFloat(selectedDetail.unit_price || selectedDetail.price) // Special: use unit_price first
      : parseFloat(selectedDetail.price || selectedDetail.unit_price) // Regular: use price first
    : product.price;

  // Calculate tier-based pricing (special products can now have tiers too)
  const basePrice = actualBasePrice;
  const tierPrice =
    !isCurrentStrengthSpecial && tierPrices.length > 0
      ? getTierPrice(tierPrices, quantity, actualBasePrice)
      : basePrice;
  const unitPrice = tierPrice;
  const savings = !isCurrentStrengthSpecial
    ? calculateSavings(basePrice, tierPrice, quantity)
    : { hasSavings: false };

  // Reset quantity to 1 when strength changes
  useEffect(() => {
    setQuantity(1);
  }, [selectedStrength, selectedDetail]);

  const handleQuantityChange = (newQuantity) => {
    if (newQuantity >= 1 && newQuantity <= availableQuantity) {
      setQuantity(newQuantity);
    }
  };

  // Handle product card click - dispatch product to Redux and navigate
  const handleProductClick = () => {
    dispatch(
      setSelectedProduct({
        product,
        isSpecialProduct: isCurrentStrengthSpecial,
      }),
    );
    router.push(`/shop/${product.id}`);
  };

  const handleAddToCart = (e) => {
    e.preventDefault();
    e.stopPropagation();

    // Dispatch addToCart action with product data including tier prices
    dispatch(
      addToCart({
        productId: product.id,
        name: product.name,
        image: product.image,
        unitPrice: unitPrice,
        quantity: quantity,
        maxQuantity: availableQuantity,
        strength: selectedStrength,
        category: product.category,
        stockStatus: product.stockStatus,
        sku: product.id,
        child_sku: selectedDetail?.child_sku || "",
        basePrice: actualBasePrice,
        tierPrices: isCurrentStrengthSpecial ? [] : tierPrices, // Special products don't use tier pricing
        isSpecialProduct: isCurrentStrengthSpecial, // Flag for cart to handle pricing correctly
      }),
    );

    // Show success toast notification
    // toast.success(`${product.name} added to cart!`, {
    //   icon: '🛒',
    // });
  };

  return (
    <div className="flex flex-col gap-5 group cursor-pointer">
      {/* Image Area - Clickable to navigate */}
      <div
        onClick={handleProductClick}
        className="bg-[#f9f9f9] rounded-lg p-6 relative flex items-center justify-center aspect-square overflow-hidden border border-gray-50"
      >
        <span className="absolute top-4 left-4 bg-white border border-gray-100 text-[10px] font-bold px-2 py-1 text-gray-400 uppercase tracking-wider rounded-sm z-10 shadow-sm">
          {categoryName}
        </span>

        {/* Product Image */}
        <div className="relative  w-full h-full flex mix-blend-multiply items-center justify-center transition-transform duration-500 group-hover:scale-105">
          <img
            src={product.image}
            alt={product.name}
            className="h-full w-full object-contain "
          />
        </div>
      </div>

      {/* Product Details */}
      <div className="space-y-5" onClick={(e) => e.preventDefault()}>
        <div className="space-y-1">
          <h3 className="text-lg font-medium text-gray-900 group-hover:text-cyan-600 transition-colors">
            {product.name}
          </h3>
          {product.sku && (
            <p className="text-xs text-gray-400 font-medium">
              SKU: {product.sku}
            </p>
          )}
          {selectedDetail?.child_sku && (
            <p className="text-xs text-gray-400 font-medium">
              Variant SKU: {selectedDetail.child_sku}
            </p>
          )}
        </div>

        <div className="flex items-end gap-3">
          {/* Strength Dropdown */}
          <div className="flex-1 space-y-1.5">
            <label className="text-sm text-gray-500 font-normal">
              Strength:
            </label>
            <div className="relative">
              <select
                value={selectedStrength}
                onChange={(e) => setSelectedStrength(e.target.value)}
                className="w-full appearance-none bg-[#f6f6f5] border-none rounded-lg py-2.5 pl-4 pr-10 text-sm font-medium text-gray-900 focus:ring-1 focus:ring-gray-200 cursor-pointer outline-none"
              >
                {product.strengthOptions.map((option, idx) => (
                  <option key={idx} value={option}>
                    {option}
                  </option>
                ))}
              </select>
              <div className="absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none">
                <ChevronDownIcon />
              </div>
            </div>
          </div>

          {/* Quantity Counter */}
          <div className="w-28 space-y-1.5">
            <label className="text-sm text-gray-500 font-normal">Qty:</label>
            <div className="flex items-center justify-between bg-[#f6f6f5] rounded-lg h-[42px] px-2">
              <button
                onClick={(e) => {
                  e.preventDefault();
                  handleQuantityChange(quantity - 1);
                }}
                disabled={quantity <= 1}
                className="text-gray-600 hover:text-gray-900 disabled:text-gray-300 disabled:cursor-not-allowed px-2"
              >
                −
              </button>
              <span className="text-sm font-medium text-gray-900">
                {quantity}
              </span>
              <button
                onClick={(e) => {
                  e.preventDefault();
                  handleQuantityChange(quantity + 1);
                }}
                disabled={quantity >= availableQuantity}
                className="text-gray-600 hover:text-gray-900 disabled:text-gray-300 disabled:cursor-not-allowed px-2"
              >
                +
              </button>
            </div>
          </div>
        </div>

        <div className="space-y-2">
          {/* Savings Badge */}
          {savings.hasSavings && (
            <div className="flex items-center gap-2">
              <span className="text-xs font-bold text-green-600 bg-green-50 px-2 py-1 rounded-full">
                Save {savings.savingsPercentage}% ($
                {savings.totalSavings.toFixed(2)})
              </span>
            </div>
          )}

          {/* Price Display */}
          <div className="flex items-center justify-between pt-1">
            <div className="flex flex-col gap-0.5">
              <div className="flex items-baseline gap-1.5">
                {savings.hasSavings && (
                  <span className="text-sm text-gray-400 line-through">
                    ${(basePrice * quantity).toFixed(2)}
                  </span>
                )}
                <span className="text-xl font-medium text-gray-900">
                  ${(unitPrice * quantity).toFixed(2)}
                </span>
              </div>
              <span className="text-xs text-gray-500">
                ${unitPrice.toFixed(2)}/unit × {quantity}
              </span>
            </div>
            <div
              className={`flex items-center gap-1.5 text-xs font-medium px-2 py-1 rounded-full ${
                product.stockStatus === "In stock"
                  ? "text-green-500 bg-green-50"
                  : "text-red-500 bg-red-50"
              }`}
            >
              {product.stockStatus === "In stock" && <CheckCircleIcon />}
              {product.stockStatus}
            </div>
          </div>
        </div>

        <button
          onClick={handleAddToCart}
          disabled={product.stockStatus !== "In stock"}
          className={`w-full py-3.5 rounded-full hover:cursor-pointer flex items-center justify-center gap-2 font-bold text-xs tracking-widest transition-all active:scale-[0.99] shadow-lg ${
            product.stockStatus === "In stock"
              ? "bg-[#111111] text-white hover:bg-gray-800 shadow-gray-200"
              : "bg-gray-300 text-gray-500 cursor-not-allowed shadow-gray-100"
          }`}
        >
          ADD TO CART
          <CartIcon />
        </button>
      </div>
    </div>
  );
};

const ShopProductGrid = ({ initialCategory, initialTab = "all" }) => {
  const user = useSelector(selectUser);
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const isBehalfMode = useSelector(selectBehalfMode);
  const [isFilterOpen, setIsFilterOpen] = useState(false);
  const [currentPage, setCurrentPage] = useState(1);
  const [activeTab, setActiveTab] = useState(initialTab); // 'all' or 'special'
  const [selectedCategory, setSelectedCategory] = useState(
    initialCategory ? Number(initialCategory) : null,
  );
  const [selectedStock, setSelectedStock] = useState(null);
  const [searchQuery, setSearchQuery] = useState("");

  const PRODUCTS_PER_PAGE = 20;

  // Debounce search query
  const debouncedSearch = useDebounce(searchQuery, 500);

  // Fetch filter data (categories with counts, stock info)
  const { data: filterData, isLoading: filtersLoading } = useFilters();

  // Fetch standard products from API
  const {
    data: standardProductsData,
    isLoading: standardProductsLoading,
    isError: standardProductsError,
  } = useProducts({
    page: currentPage,
    pageSize: PRODUCTS_PER_PAGE,
    categoryId: selectedCategory,
    stock: selectedStock,
    search: debouncedSearch,
  });

  // Fetch approved products from API
  const {
    data: approvedProductsData,
    isLoading: approvedProductsLoading,
    isError: approvedProductsError,
  } = useApprovedProducts({
    page: currentPage,
    pageSize: PRODUCTS_PER_PAGE,
    categoryId: selectedCategory,
    search: debouncedSearch,
  });

  const productsLoading =
    activeTab === "all" ? standardProductsLoading : approvedProductsLoading;
  const productsError =
    activeTab === "all" ? standardProductsError : approvedProductsError;
  const productsData =
    activeTab === "all" ? standardProductsData : approvedProductsData;

  const products = productsData?.products || [];
  const pagination = productsData?.pagination || null;

  const showSpecialTab =
    isBehalfMode ||
    user?.role === "service_provider" ||
    user?.independent_service_provider;

  // Update selected category when initialCategory changes
  useEffect(() => {
    if (initialCategory) {
      setSelectedCategory(Number(initialCategory));
    }
  }, [initialCategory]);

  // Reset to page 1 when category, stock filter, search, or tab changes
  useEffect(() => {
    setCurrentPage(1);
  }, [selectedCategory, selectedStock, debouncedSearch, activeTab]);

  // Sync activeTab with initialTab when prop changes (e.g. browser navigation)
  useEffect(() => {
    if (initialTab && initialTab !== activeTab) {
      setActiveTab(initialTab);
    }
  }, [initialTab]);

  const handleTabChange = (tab) => {
    setActiveTab(tab);

    // Update URL without refreshing
    const params = new URLSearchParams(searchParams.toString());
    params.set("tab", tab);
    router.push(`${pathname}?${params.toString()}`, { scroll: false });
  };

  const handlePageChange = (page) => {
    setCurrentPage(page);
    // Scroll to top of products section
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  // Prevent body scroll when filter is open
  useEffect(() => {
    if (isFilterOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "unset";
    }
    return () => {
      document.body.style.overflow = "unset";
    };
  }, [isFilterOpen]);

  return (
    <section className="w-full bg-white py-16 px-4 md:px-8 border-t border-gray-100">
      <div className="max-w-[1400px] mx-auto flex flex-col lg:flex-row gap-16 relative">
        {/*
                   DESKTOP SIDEBAR
                   Visible only on large screens (lg+).
                   Static width, standard flow.
                */}
        <div className="hidden lg:block w-64 flex-shrink-0 sticky top-24 self-start">
          <FilterContent
            selectedCategory={selectedCategory}
            setSelectedCategory={setSelectedCategory}
            selectedStock={selectedStock}
            setSelectedStock={setSelectedStock}
            filterData={filterData}
            filtersLoading={filtersLoading}
          />
        </div>

        {/*
                   MOBILE SIDEBAR DRAWER
                   Visible only on small screens (<lg) AND when isFilterOpen is true.
                   Fixed positioning, backdrop, slide-in animation.
                */}
        <div
          className={`lg:hidden fixed inset-0 z-[100] transition-visibility duration-300 ${isFilterOpen ? "visible" : "invisible"}`}
        >
          {/* Backdrop */}
          <div
            className={`absolute inset-0 bg-black/50 backdrop-blur-sm transition-opacity duration-300 ${isFilterOpen ? "opacity-100" : "opacity-0"}`}
            onClick={() => setIsFilterOpen(false)}
          />

          {/* Drawer */}
          <div
            className={`absolute inset-y-0 left-0 w-[85%] max-w-[320px] bg-white shadow-2xl transform transition-transform duration-300 ease-in-out ${isFilterOpen ? "translate-x-0" : "-translate-x-full"}`}
          >
            {/* Mobile Header */}
            <div className="flex items-center justify-between p-6 border-b border-gray-100">
              <span className="text-xl font-bold text-gray-900">Filters</span>
              <button
                onClick={() => setIsFilterOpen(false)}
                className="p-2 text-gray-500 hover:text-gray-900 rounded-full hover:bg-gray-100"
              >
                <XIcon />
              </button>
            </div>

            <FilterContent
              mobile
              closeMobile={() => setIsFilterOpen(false)}
              selectedCategory={selectedCategory}
              setSelectedCategory={setSelectedCategory}
              selectedStock={selectedStock}
              setSelectedStock={setSelectedStock}
              filterData={filterData}
              filtersLoading={filtersLoading}
            />
          </div>
        </div>

        {/* Product Grid Area */}
        <div className="flex-1 w-full">
          {/* Shop Tabs */}
          {showSpecialTab && (
            <div className="flex items-center gap-8 border-b border-gray-100 mb-8">
              <button
                onClick={() => handleTabChange("all")}
                className={`pb-4 text-lg font-medium transition-all relative ${
                  activeTab === "all"
                    ? "text-gray-900 font-bold"
                    : "text-gray-400 hover:text-gray-600"
                }`}
              >
                Products
                {activeTab === "all" && (
                  <div className="absolute bottom-0 left-0 w-full h-0.5 bg-gray-900 animate-fadeIn" />
                )}
              </button>
              <button
                onClick={() => handleTabChange("special")}
                className={`pb-4 text-lg font-medium transition-all relative ${
                  activeTab === "special"
                    ? "text-gray-900 font-bold"
                    : "text-gray-400 hover:text-gray-600"
                }`}
              >
                Special Products for You
                {activeTab === "special" && (
                  <div className="absolute bottom-0 left-0 w-full h-0.5 bg-gray-900 animate-fadeIn" />
                )}
              </button>
            </div>
          )}

          <div className="mb-8 md:mb-10 flex flex-col md:flex-row md:items-center justify-between gap-4">
            {productsLoading ? (
              <span className="text-gray-400 font-light text-xl">
                Loading products...
              </span>
            ) : (
              <span className="text-gray-400 font-light text-xl">
                {pagination?.totalCount || 0} products
              </span>
            )}

            <div className="flex items-center gap-3 w-full md:w-auto">
              {/* Search Input */}
              <div className="relative flex-1 md:flex-initial md:w-64">
                <div className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400">
                  <SearchIcon />
                </div>
                <input
                  type="text"
                  placeholder="Search products..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full bg-white border border-gray-200 rounded-full pl-10 pr-4 py-3 text-sm text-gray-900 placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-cyan-500/20 focus:border-cyan-500 transition-all"
                />
              </div>

              {/* Mobile Filter Toggle */}
              <button
                onClick={() => setIsFilterOpen(true)}
                className="lg:hidden flex items-center justify-center gap-2 bg-white border border-gray-200 text-gray-900 py-3 px-4 rounded-full font-bold text-xs uppercase tracking-widest hover:bg-gray-50 transition-colors shadow-sm"
              >
                <SlidersIcon />
              </button>
            </div>
          </div>

          {/* Loading State */}
          {productsLoading && (
            <div className="flex items-center justify-center py-20">
              <div className="flex flex-col items-center gap-3">
                <svg
                  className="animate-spin h-10 w-10 text-cyan-600"
                  xmlns="http://www.w3.org/2000/svg"
                  fill="none"
                  viewBox="0 0 24 24"
                >
                  <circle
                    className="opacity-25"
                    cx="12"
                    cy="12"
                    r="10"
                    stroke="currentColor"
                    strokeWidth="4"
                  ></circle>
                  <path
                    className="opacity-75"
                    fill="currentColor"
                    d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                  ></path>
                </svg>
                <p className="text-sm text-gray-600">Fetching products...</p>
              </div>
            </div>
          )}

          {/* Error State */}
          {productsError && (
            <div className="text-center py-16">
              <p className="text-red-500">
                Failed to load products. Please try again later.
              </p>
            </div>
          )}

          {/* Products Grid */}
          {!productsLoading && !productsError && (
            <>
              {products.length > 0 ? (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-16">
                  {products.map((product) => (
                    <ProductCard
                      key={product.id}
                      product={product}
                      categories={filterData?.categories || []}
                      isSpecialProduct={activeTab === "special"}
                    />
                  ))}
                </div>
              ) : (
                <div className="text-center py-16">
                  <p className="text-gray-400 text-lg">
                    {searchQuery
                      ? `No products found matching "${searchQuery}"`
                      : "No products found."}
                  </p>
                </div>
              )}

              {/* Pagination */}
              {pagination && pagination.totalPages > 1 && (
                <Pagination
                  currentPage={currentPage}
                  totalPages={pagination.totalPages}
                  onPageChange={handlePageChange}
                />
              )}
            </>
          )}
        </div>
      </div>
    </section>
  );
};

export default ShopProductGrid;
