"use client";
import React, { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { useDispatch, useSelector } from "react-redux";
import { useRouter } from "next/navigation";
import toast from "react-hot-toast";
import { addToCart } from "@/store/slices/cartSlice";
import { selectIsSpecialProduct } from "@/store/slices/selectedProductSlice";
import { selectUser } from "@/store/slices/authSlice";
import { selectBehalfMode } from "@/store/slices/behalfSlice";
import EditBehalfModal from "@/components/cart/EditBehalfModal";
import { ArrowLeft, ArrowRight } from "lucide-react";
import {
  getTierPrice,
  getBasePrice,
  calculateSavings,
  formatTierRange,
  getNextTierInfo,
  isInDiscountedTier,
} from "@/lib/utils/pricingUtils";
import productsData from "@/data/products.json";
import { useCategories } from "@/lib/hooks/useCategories";

// Icons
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

const DNAIcon = () => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="20"
    height="20"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    className="text-cyan-600"
  >
    <path d="M12 2v20M17 5a5 5 0 0 1 0 10M7 5a5 5 0 0 0 0 10M17 19a5 5 0 0 1 0-10M7 19a5 5 0 0 0 0-10"></path>
  </svg>
);

const StethoscopeIcon = () => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="20"
    height="20"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    className="text-cyan-600"
  >
    <path d="M6 18h12M12 6v12M8 18l4 4 4-4M6 6h12v6H6z"></path>
  </svg>
);

const MicroscopeIcon = () => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="20"
    height="20"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    className="text-cyan-600"
  >
    <path d="M6 2h12M12 2v20M8 20l4-4 4 4M6 12h12"></path>
  </svg>
);

const ShieldIcon = () => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="20"
    height="20"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    className="text-cyan-600"
  >
    <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"></path>
  </svg>
);

const TargetIcon = () => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="20"
    height="20"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    className="text-cyan-600"
  >
    <circle cx="12" cy="12" r="10"></circle>
    <circle cx="12" cy="12" r="6"></circle>
    <circle cx="12" cy="12" r="2"></circle>
  </svg>
);

const ClipboardIcon = () => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="20"
    height="20"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    className="text-cyan-600"
  >
    <path d="M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2"></path>
    <rect x="8" y="2" width="8" height="4" rx="1" ry="1"></rect>
  </svg>
);

const TruckIcon = () => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="20"
    height="20"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.5"
    strokeLinecap="round"
    strokeLinejoin="round"
    className="text-gray-600"
  >
    <rect x="1" y="3" width="15" height="13"></rect>
    <polygon points="16 8 20 8 23 11 23 16 16 16 16 8"></polygon>
    <circle cx="5.5" cy="18.5" r="2.5"></circle>
    <circle cx="18.5" cy="18.5" r="2.5"></circle>
  </svg>
);

const MessageCircleIcon = () => (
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
  >
    <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z" />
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
  >
    <path d="m6 9 6 6 6-6" />
  </svg>
);

const BeakerIcon = () => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="24"
    height="24"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1"
    strokeLinecap="round"
    strokeLinejoin="round"
    className="text-gray-400"
  >
    <path d="M4.5 3h15" />
    <path d="M6 3v16a2 2 0 0 0 2 2h8a2 2 0 0 0 2-2V3" />
    <path d="M6 14h12" />
  </svg>
);

const ProductDetail = ({ product }) => {
  const dispatch = useDispatch();
  const router = useRouter();

  // Get isSpecialProduct flag from Redux (set when clicking from shop listing)
  const isSpecialProduct = useSelector(selectIsSpecialProduct);
  const user = useSelector(selectUser);
  const isBehalfMode = useSelector(selectBehalfMode);
  const isSalesAgent = user?.role === "sales_agent";

  // Fetch categories from API
  const { data: categories = [] } = useCategories();

  // Safety check - if no product data, show error
  if (!product || !product.id) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">
            Product Data Missing
          </h1>
          <p className="text-gray-600">Unable to load product details.</p>
        </div>
      </div>
    );
  }

  // State to manage selected options
  const [selectedVariant, setSelectedVariant] = useState(0);
  const [activeTab, setActiveTab] = useState("description");
  const [selectedImageIndex, setSelectedImageIndex] = useState(0);
  const [quantity, setQuantity] = useState(1);

  // Get category info
  const category = categories.find((cat) => cat.id === product.category) || {
    name: product.categoryName || "Product",
  };

  // Safety check for product data
  if (!product.strengthOptions || product.strengthOptions.length === 0) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">
            Invalid Product Data
          </h1>
          <p className="text-gray-600">
            This product has no available options.
          </p>
        </div>
      </div>
    );
  }

  // Get current selected product detail
  const selectedStrength =
    product.strengthOptions?.[selectedVariant] ||
    product.strengthOptions?.[0] ||
    "";
  const selectedDetail = product.productDetails?.find(
    (detail) => detail.strength === selectedStrength,
  );

  // Determine if the CURRENT strength is a special product
  // A strength is special if:
  // 1. We arrived from the special tab (isSpecialProduct flag)
  // 2. OR it has unit_price different from price (indicating special pricing)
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
  const tierPrices = selectedDetail?.tier_prices || [];

  // Get the actual base price - handle both regular (price) and special (unit_price) products
  // For special products: prioritize unit_price (requested_price/special price)
  // For regular products: use price field
  const actualBasePrice = selectedDetail
    ? isCurrentStrengthSpecial
      ? parseFloat(selectedDetail.unit_price || selectedDetail.price) // Special: use unit_price first
      : parseFloat(selectedDetail.price || selectedDetail.unit_price) // Regular: use price first
    : 0;

  // Calculate tier-based pricing (only for regular products, special products use fixed price)
  const basePrice = actualBasePrice;
  const tierPrice =
    !isCurrentStrengthSpecial && tierPrices.length > 0
      ? getTierPrice(tierPrices, quantity, actualBasePrice)
      : basePrice;
  const unitPrice = tierPrice;
  const totalPrice = unitPrice * quantity;
  const savings = !isCurrentStrengthSpecial
    ? calculateSavings(basePrice, tierPrice, quantity)
    : { hasSavings: false };
  const nextTier = !isCurrentStrengthSpecial
    ? getNextTierInfo(tierPrices, quantity)
    : null;

  // Check if quantity qualifies for a discounted tier (only for regular products)
  const showDiscount =
    !isCurrentStrengthSpecial &&
    isInDiscountedTier(tierPrices, quantity, actualBasePrice);

  // Update quantity limit when variant changes (reset to 1)
  React.useEffect(() => {
    if (selectedDetail) {
      setQuantity(1);
    }
  }, [selectedVariant, selectedDetail]);

  // Quantity handlers
  const handleQuantityChange = (newQuantity) => {
    if (newQuantity >= 1 && newQuantity <= availableQuantity) {
      setQuantity(newQuantity);
    }
  };

  // Handle Add to Cart
  const handleAddToCart = () => {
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

    // Show success toast
    toast.success(`${product.name} added to cart!`, {
      icon: "🛒",
    });

    // Navigate to cart page
    setTimeout(() => {
      router.push("/cart");
    }, 500);
  };

  return (
    <section className="w-full bg-white pt-32 pb-20 px-4 md:px-8">
      <div className="max-w-[1400px] mx-auto">
        {/* Breadcrumb */}
        <nav className="flex items-center gap-2 text-sm text-gray-500 mb-8 md:mb-12 font-light">
          <Link
            href="/"
            className="hover:text-cyan-600 transition-colors cursor-pointer"
          >
            Nexera Bio
          </Link>
          <span>/</span>
          <Link
            href="/shop"
            className="hover:text-cyan-600 transition-colors cursor-pointer"
          >
            Shop
          </Link>
          <span>/</span>
          <Link
            href={`/shop?category=${product.category}`}
            className="hover:text-cyan-600 transition-colors cursor-pointer"
          >
            {category?.name}
          </Link>
          <span>/</span>
          <span className="text-gray-900 font-normal">{product.name}</span>
        </nav>

        <div className="flex flex-col lg:flex-row gap-6 lg:gap-8 mb-12 items-start">
          {/* Left Column: Images - Sticky */}
          <div className="flex-1 flex flex-col justify-start w-full lg:w-1/2 lg:sticky lg:top-32 lg:self-start">
            {/* Main Image */}
            <div
              className="bg-[#f9f9f9] rounded-xl p-6 mb-3 flex items-center justify-center relative overflow-hidden"
              style={{ height: "60vh", maxHeight: "500px" }}
            >
              <img
                src={
                  product.images && product.images.length > 0
                    ? product.images[selectedImageIndex].url
                    : product.image
                }
                alt={product.name}
                className="object-contain mix-blend-multiply contrast-110 max-w-full max-h-full"
              />
              {/* Floating Label Graphic Simulation */}
              {/* <div className="absolute right-10 top-1/2 -translate-y-1/2 w-48 h-64 bg-gray-200/50 backdrop-blur-sm rounded-lg border border-gray-300/50 transform rotate-y-12 shadow-xl flex flex-col p-4 items-center justify-center text-xs text-gray-400 font-mono hidden md:flex">
                                <div className="w-16 h-16 bg-gray-800 rounded mb-2"></div>
                                <div className="space-y-2 w-full">
                                    <div className="h-2 bg-gray-300 rounded w-full"></div>
                                    <div className="h-2 bg-gray-300 rounded w-2/3"></div>
                                    <div className="h-2 bg-gray-300 rounded w-3/4"></div>
                                </div>
                             </div> */}
            </div>

            {/* Thumbnails */}
            {product.images && product.images.length > 1 && (
              <div className="flex gap-2">
                {product.images.slice(0, 4).map((img, idx) => (
                  <div
                    key={img.id}
                    onClick={() => setSelectedImageIndex(idx)}
                    className={`w-16 h-16 bg-[#f9f9f9] rounded-lg flex items-center justify-center cursor-pointer border-2 transition-colors ${selectedImageIndex === idx ? "border-cyan-500" : "border-transparent hover:border-gray-200"}`}
                  >
                    <div className="relative w-10 h-10">
                      <img
                        src={img.url}
                        alt="Thumbnail"
                        className="object-contain mix-blend-multiply w-full h-full"
                      />
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Right Column: Details - Scrollable */}
          <div className="flex-1 flex flex-col justify-start items-start w-full lg:w-1/2">
            <h1 className="text-2xl md:text-3xl font-bold text-gray-900 mb-2 tracking-tight">
              {product.name}
            </h1>

            {product.sku && (
              <p className="text-xs text-gray-400 font-medium mb-1">
                SKU: {product.sku}
              </p>
            )}
            {selectedDetail?.child_sku && (
              <p className="text-xs text-gray-400 font-medium mb-3">
                Variant SKU: {selectedDetail.child_sku}
              </p>
            )}

            <div className="flex items-center gap-2 mb-3">
              {product.stockStatus === "In stock" ? (
                <span className="text-green-500 text-sm font-medium flex items-center gap-1">
                  <CheckCircleIcon />
                  Available - In Stock
                </span>
              ) : (
                <span className="text-red-500 text-sm font-medium">
                  Out of Stock
                </span>
              )}
            </div>

            <div className="flex flex-col gap-1.5 mb-3">
              <div className="flex items-baseline gap-2">
                {/* Only show strikethrough when in a discounted tier */}
                {showDiscount && savings.hasSavings && (
                  <span className="text-lg text-gray-400 line-through">
                    $ {basePrice.toFixed(2)}
                  </span>
                )}
                <span className="text-2xl font-medium text-gray-900">
                  $ {unitPrice.toFixed(2)}
                </span>
                <span className="text-sm text-gray-500 font-light">
                  per unit
                </span>
              </div>
              {/* Only show savings badge when in a discounted tier */}
              {showDiscount && savings.hasSavings && (
                <span className="text-xs font-semibold text-green-600 bg-green-50 px-2 py-0.5 rounded-full inline-block w-fit">
                  Save {savings.savingsPercentage}% ($
                  {savings.savingsPerUnit.toFixed(2)}/unit)
                </span>
              )}
            </div>

            {/* Category Tag */}
            <div className="inline-flex items-center justify-center px-3 py-1 rounded-full border border-gray-200 text-gray-500 text-[9px] font-bold uppercase tracking-wider mb-4">
              <span className="mr-1.5">🔬</span>
              {category?.name}
            </div>

            {/* Variant Selector */}
            <div className="w-full mb-2">
              <label className="text-xs font-bold text-gray-900 mb-1.5 block">
                Strength:
              </label>
              <div className="flex gap-2 flex-wrap">
                {product.strengthOptions.map((strength, idx) => (
                  <div
                    key={idx}
                    onClick={() => setSelectedVariant(idx)}
                    className={`px-3 py-1.5 rounded-md border-2 cursor-pointer transition-all ${
                      selectedVariant === idx
                        ? "border-gray-900 bg-gray-50"
                        : "border-gray-100 hover:border-gray-200"
                    }`}
                  >
                    <span className="text-xs font-medium text-gray-900">
                      {strength}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Quantity Selector */}
            <div className="w-full mb-2">
              <label className="text-xs font-bold text-gray-900 mb-1.5 block">
                Quantity:
              </label>
              <div className="flex items-center gap-2">
                <div className="flex items-center border-2 border-gray-200 rounded-lg">
                  <button
                    onClick={() => handleQuantityChange(quantity - 1)}
                    disabled={quantity <= 1}
                    className="px-3 py-1.5 text-base font-bold text-gray-600 hover:text-gray-900 disabled:text-gray-300 disabled:cursor-not-allowed transition-colors"
                  >
                    −
                  </button>
                  <div className="px-4 py-1.5 text-base font-bold text-gray-900 border-x-2 border-gray-200 min-w-[60px] text-center">
                    {quantity}
                  </div>
                  <button
                    onClick={() => handleQuantityChange(quantity + 1)}
                    disabled={quantity >= availableQuantity}
                    className="px-3 py-1.5 text-base font-bold text-gray-600 hover:text-gray-900 disabled:text-gray-300 disabled:cursor-not-allowed transition-colors"
                  >
                    +
                  </button>
                </div>
                <span className="text-xs text-gray-500">
                  units (Max: {availableQuantity})
                </span>
              </div>
            </div>

            {/* Price Display */}
            <div className="w-full mb-3">
              <label className="text-xs font-bold text-gray-900 mb-1.5 block">
                Total Price:
              </label>
              <div className="w-full bg-gray-50 border border-gray-200 rounded-lg py-2 px-4">
                <div className="flex items-baseline justify-between">
                  <span className="text-gray-900 font-bold text-xl">
                    ${totalPrice.toFixed(2)}
                  </span>
                  {savings.hasSavings && (
                    <span className="text-xs text-green-600 font-semibold">
                      Save ${savings.totalSavings.toFixed(2)}
                    </span>
                  )}
                </div>
                {nextTier && (
                  <p className="text-[10px] text-gray-500 mt-1">
                    💡 Add {nextTier.unitsToNextTier} more to get $
                    {nextTier.price.toFixed(2)}/unit
                  </p>
                )}
              </div>
            </div>

            <button
              onClick={handleAddToCart}
              disabled={product.stockStatus !== "In stock"}
              className={`w-full py-3 rounded-xl hover:cursor-pointer   font-bold text-sm tracking-widest transition-colors shadow-lg ${
                product.stockStatus === "In stock"
                  ? "bg-[#0f3460] text-white hover:bg-[#0a2342] shadow-blue-900/10"
                  : "bg-gray-300 text-gray-500 cursor-not-allowed"
              }`}
            >
              ADD TO CART
            </button>

            {/* Peptide Calculator Button */}
            <Link
              href="/peptide-calculator"
              className="w-full pt-3 pb-2 mt-10  rounded-xl flex justify-center text-center  font-bold text-sm tracking-widest text-black bg-white border-2 border-gray-300 hover:bg-gray-100 transition-colors"
            >
              <span className="px-3">PEPTIDE CALCULATOR</span>{" "}
              <ArrowRight className="pb-1" />
            </Link>

            {/* Peptide Calculator Button */}

            {/* Peptide Calculator Button */}

            {/* Peptide Calculator Button */}

            {/* Tier Pricing Table - On product side */}
            {tierPrices && tierPrices.length > 0 && (
              <div className="w-full mt-6 border rounded-xl border-[#0f3460]/20  overflow-hidden">
                <div className=" px-4 py-3 border-b border-[#0f3460]">
                  <h3 className="text-xs font-bold text-black uppercase tracking-wide">
                    Volume Pricing
                  </h3>
                  <p className="text-[10px] text-gray-500 mt-0.5">
                    Save more when you buy in bulk
                  </p>
                </div>
                <div className="divide-y divide-gray-200 bg-white">
                  {[...tierPrices]
                    .sort(
                      (a, b) =>
                        parseInt(a.min_quantity) - parseInt(b.min_quantity),
                    )
                    .map((tier, idx) => {
                      const minQty = parseInt(tier.min_quantity);
                      const maxQty = tier.max_quantity
                        ? parseInt(tier.max_quantity)
                        : null;
                      const tierPriceVal = parseFloat(tier.price_per_unit);
                      const isCurrentTier =
                        quantity >= minQty &&
                        (maxQty === null || quantity <= maxQty);
                      const tierSavings = calculateSavings(
                        basePrice,
                        tierPriceVal,
                        1,
                      );

                      return (
                        <div
                          key={idx}
                          className={`px-4 py-2.5 flex items-center justify-between transition-colors ${
                            isCurrentTier
                              ? "bg-[#0f3460]/5  border-[#0f3460]"
                              : "bg-white hover:bg-gray-50"
                          }`}
                        >
                          <div className="flex items-center gap-3">
                            <div>
                              <div className="flex items-baseline gap-2">
                                <span
                                  className={`text-xs font-semibold ${isCurrentTier ? "text-[#0f3460]" : "text-gray-900"}`}
                                >
                                  {formatTierRange(minQty, maxQty)} units
                                </span>
                                {isCurrentTier && (
                                  <span className="text-[9px] font-bold text-white bg-[#0f3460] px-1.5 py-0.5 rounded-full">
                                    Current
                                  </span>
                                )}
                              </div>
                              {tierSavings.hasSavings && (
                                <span className="text-[10px] text-green-600 font-medium">
                                  Save {tierSavings.savingsPercentage}%
                                </span>
                              )}
                            </div>
                          </div>
                          <div className="text-right">
                            <div className="flex items-baseline gap-1.5">
                              {tierSavings.hasSavings && (
                                <span className="text-[10px] text-gray-400 line-through">
                                  ${basePrice.toFixed(2)}
                                </span>
                              )}
                              <span
                                className={`text-sm font-bold ${isCurrentTier ? "text-[#0f3460]" : "text-gray-900"}`}
                              >
                                ${tierPriceVal.toFixed(2)}
                              </span>
                            </div>
                            <span className="text-[9px] text-gray-500">
                              per unit
                            </span>
                          </div>
                        </div>
                      );
                    })}
                </div>
              </div>
            )}
          </div>
        </div>

        {/* --- Product Information Section --- */}
        <div className="w-full mt-24">
          {/* Tabs */}
          <div className="flex items-center gap-8 border-b border-gray-200 mb-8 overflow-x-auto">
            <button
              onClick={() => setActiveTab("description")}
              className={`pb-4 text-lg font-medium transition-colors whitespace-nowrap ${activeTab === "description" ? "text-gray-900 border-b-2 border-gray-900" : "text-gray-400 hover:text-gray-600"}`}
            >
              <span className="flex items-center gap-2">
                <BeakerIcon />
                Product Overview
              </span>
            </button>
            <button
              onClick={() => setActiveTab("mechanism")}
              className={`pb-4 text-lg font-medium transition-colors whitespace-nowrap ${activeTab === "mechanism" ? "text-gray-900 border-b-2 border-gray-900" : "text-gray-400 hover:text-gray-600"}`}
            >
              <span className="flex items-center gap-2">
                <DNAIcon />
                Mechanism & Physiology
              </span>
            </button>
            <button
              onClick={() => setActiveTab("applications")}
              className={`pb-4 text-lg font-medium transition-colors whitespace-nowrap ${activeTab === "applications" ? "text-gray-900 border-b-2 border-gray-900" : "text-gray-400 hover:text-gray-600"}`}
            >
              <span className="flex items-center gap-2">
                <StethoscopeIcon />
                Clinical Applications
              </span>
            </button>
            <button
              onClick={() => setActiveTab("overview")}
              className={`pb-4 text-lg font-medium transition-colors whitespace-nowrap ${activeTab === "overview" ? "text-gray-900 border-b-2 border-gray-900" : "text-gray-400 hover:text-gray-600"}`}
            >
              <span className="flex items-center gap-2">
                <MicroscopeIcon />
                Clinical Overview
              </span>
            </button>
            <button
              onClick={() => setActiveTab("benefits")}
              className={`pb-4 text-lg font-medium transition-colors whitespace-nowrap ${activeTab === "benefits" ? "text-gray-900 border-b-2 border-gray-900" : "text-gray-400 hover:text-gray-600"}`}
            >
              <span className="flex items-center gap-2">
                <ShieldIcon />
                Potential Benefits
              </span>
            </button>
            <button
              onClick={() => setActiveTab("why")}
              className={`pb-4 text-lg font-medium transition-colors whitespace-nowrap ${activeTab === "why" ? "text-gray-900 border-b-2 border-gray-900" : "text-gray-400 hover:text-gray-600"}`}
            >
              <span className="flex items-center gap-2">
                <TargetIcon />
                Why Clinicians Use
              </span>
            </button>
            <button
              onClick={() => setActiveTab("sds")}
              className={`pb-4 text-lg font-medium transition-colors whitespace-nowrap ${activeTab === "sds" ? "text-gray-900 border-b-2 border-gray-900" : "text-gray-400 hover:text-gray-600"}`}
            >
              <span className="flex items-center gap-2">
                <ClipboardIcon />
                SDS
              </span>
            </button>
          </div>

          {/* Content Area */}
          <div className="w-full bg-[#f9f9f9] rounded-3xl p-8 md:p-12">
            {/* Product Overview Tab */}
            {activeTab === "description" && (
              <div className="space-y-6">
                <div className="text-gray-800 leading-relaxed text-[15px] font-light tracking-wide">
                  <p>{product.description}</p>
                </div>

                {product.features && product.features.length > 0 && (
                  <div className="mt-6 pt-6 border-t border-gray-200">
                    <h3 className="font-bold text-gray-900 mb-3 text-lg">
                      Key Features
                    </h3>
                    <ul className="space-y-3">
                      {product.features.map((feature, idx) => (
                        <li key={idx} className="flex items-start gap-3">
                          <span className="text-cyan-600 mt-1">
                            <svg
                              width="16"
                              height="16"
                              viewBox="0 0 24 24"
                              fill="none"
                              stroke="currentColor"
                              strokeWidth="2"
                              strokeLinecap="round"
                              strokeLinejoin="round"
                            >
                              <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"></path>
                              <polyline points="22 4 12 14.01 9 11.01"></polyline>
                            </svg>
                          </span>
                          <span className="text-gray-700">{feature}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                <div className="mt-8 p-4 bg-white rounded-xl border border-gray-100">
                  <p className="text-sm text-gray-600 italic">
                    <strong>Professional Use Only</strong>
                  </p>
                </div>
              </div>
            )}

            {/* Mechanism & Physiology Tab */}
            {activeTab === "mechanism" &&
              product.mechanism_physiologic_application && (
                <div className="space-y-6">
                  <div className="flex items-start gap-4">
                    <div className="flex-shrink-0 w-12 h-12 bg-cyan-100 rounded-xl flex items-center justify-center">
                      <DNAIcon />
                    </div>
                    <div>
                      <h3 className="text-2xl font-bold text-gray-900 mb-3">
                        Mechanism & Physiologic Application
                      </h3>
                      <div className="text-gray-800 leading-relaxed text-[15px] font-light tracking-wide">
                        <p>{product.mechanism_physiologic_application}</p>
                      </div>
                    </div>
                  </div>
                </div>
              )}

            {/* Clinical Applications Tab */}
            {activeTab === "applications" &&
              product.common_clinic_application && (
                <div className="space-y-6">
                  <div className="flex items-start gap-4">
                    <div className="flex-shrink-0 w-12 h-12 bg-cyan-100 rounded-xl flex items-center justify-center">
                      <StethoscopeIcon />
                    </div>
                    <div>
                      <h3 className="text-2xl font-bold text-gray-900 mb-3">
                        Common Clinical Applications
                      </h3>
                      <div className="text-gray-800 leading-relaxed text-[15px] font-light tracking-wide">
                        <p>{product.common_clinic_application}</p>
                      </div>
                    </div>
                  </div>
                </div>
              )}

            {/* Clinical Overview Tab */}
            {activeTab === "overview" && product.clinic_overview && (
              <div className="space-y-6">
                <div className="flex items-start gap-4">
                  <div className="flex-shrink-0 w-12 h-12 bg-cyan-100 rounded-xl flex items-center justify-center">
                    <MicroscopeIcon />
                  </div>
                  <div>
                    <h3 className="text-2xl font-bold text-gray-900 mb-3">
                      Clinical Overview
                    </h3>
                    <div className="text-gray-800 leading-relaxed text-[15px] font-light tracking-wide">
                      <p>{product.clinic_overview}</p>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* Potential Benefits Tab */}
            {activeTab === "benefits" && product.potential_benefits && (
              <div className="space-y-6">
                <div className="flex items-start gap-4">
                  <div className="flex-shrink-0 w-12 h-12 bg-cyan-100 rounded-xl flex items-center justify-center">
                    <ShieldIcon />
                  </div>
                  <div>
                    <h3 className="text-2xl font-bold text-gray-900 mb-3">
                      Potential Benefits
                    </h3>
                    <div className="text-gray-800 leading-relaxed text-[15px] font-light tracking-wide">
                      <p>{product.potential_benefits}</p>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* Why Clinicians Use Tab */}
            {activeTab === "why" && product.why_clinic_use && (
              <div className="space-y-6">
                <div className="flex items-start gap-4">
                  <div className="flex-shrink-0 w-12 h-12 bg-cyan-100 rounded-xl flex items-center justify-center">
                    <TargetIcon />
                  </div>
                  <div>
                    <h3 className="text-2xl font-bold text-gray-900 mb-3">
                      Why Clinicians Use This
                    </h3>
                    <div className="text-gray-800 leading-relaxed text-[15px] font-light tracking-wide">
                      <p>{product.why_clinic_use}</p>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* Clinical References Tab */}
            {activeTab === "clinical" && (
              <div className="text-gray-500 leading-relaxed">
                <div className="flex items-start gap-4">
                  <div className="flex-shrink-0 w-12 h-12 bg-gray-100 rounded-xl flex items-center justify-center">
                    <svg
                      width="20"
                      height="20"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      className="text-gray-500"
                    >
                      <path d="M4 7h6v6H4z"></path>
                      <path d="M14 7h6v6h-6z"></path>
                      <path d="M4 17h6v6H4z"></path>
                      <path d="M14 17h6v6h-6z"></path>
                    </svg>
                  </div>
                  <div>
                    <h3 className="text-2xl font-bold text-gray-900 mb-3">
                      Clinical References
                    </h3>
                    <p className="italic">
                      Peer-reviewed studies and research papers related to{" "}
                      {product.name}.
                    </p>
                    <p className="text-sm text-gray-600 mt-2">
                      This section would contain scientific literature, clinical
                      trial data, and research publications supporting the use
                      of this product.
                    </p>
                  </div>
                </div>
              </div>
            )}

            {/* SDS Tab */}
            {activeTab === "sds" && (
              <div className="text-gray-500 leading-relaxed">
                <div className="flex items-start gap-4">
                  <div className="flex-shrink-0 w-12 h-12 bg-gray-100 rounded-xl flex items-center justify-center">
                    <ClipboardIcon />
                  </div>
                  <div>
                    <h3 className="text-2xl font-bold text-gray-900 mb-3">
                      Safety Data Sheet (SDS)
                    </h3>
                    <p className="italic">
                      Safety information, handling instructions, and regulatory
                      compliance data for {product.name}.
                    </p>
                    <div className="mt-4 space-y-2 text-sm text-gray-600">
                      <p>• Detailed safety and handling procedures</p>
                      <p>• Storage requirements and shelf life</p>
                      <p>• Regulatory compliance information</p>
                      <p>• Emergency response procedures</p>
                    </div>
                    <div className="mt-4 p-4 bg-yellow-50 border border-yellow-200 rounded-lg">
                      <p className="text-sm text-yellow-800">
                        Note: SDS documents are available upon request for
                        approved researchers and healthcare professionals.
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* --- Related Products Section --- */}
        {/* <div className="w-full mt-24">
                    <h2 className="text-3xl font-bold text-gray-900 mb-8">See Related Products</h2>

                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                        {productsData
                            .filter(p => p.category === product.category && p.id !== product.id)
                            .slice(0, 4)
                            .map((relatedProduct) => (
                                <Link
                                    key={relatedProduct.id}
                                    href={`/shop/${relatedProduct.id}`}
                                    className="group bg-white rounded-xl border border-gray-100 hover:border-gray-200 transition-all duration-300 hover:shadow-lg overflow-hidden"
                                >
                                    <div className="relative w-full aspect-square bg-[#f9f9f9] p-6">
                                        <Image
                                            src={relatedProduct.image}
                                            alt={relatedProduct.name}
                                            fill
                                            className="object-contain mix-blend-multiply group-hover:scale-105 transition-transform duration-300"
                                        />
                                    </div>
                                    <div className="p-4">
                                        <h3 className="font-semibold text-gray-900 text-sm mb-2 line-clamp-2 group-hover:text-cyan-600 transition-colors">
                                            {relatedProduct.name}
                                        </h3>
                                        <div className="flex items-center justify-between">
                                            <span className="text-lg font-bold text-gray-900">
                                                ${relatedProduct.price.toFixed(2)}
                                            </span>
                                            {relatedProduct.stockStatus === 'In stock' ? (
                                                <span className="text-xs text-green-500 font-medium">In Stock</span>
                                            ) : (
                                                <span className="text-xs text-red-500 font-medium">Out of Stock</span>
                                            )}
                                        </div>
                                    </div>
                                </Link>
                            ))}
                    </div>
                </div> */}
      </div>
    </section>
  );
};

export default ProductDetail;
