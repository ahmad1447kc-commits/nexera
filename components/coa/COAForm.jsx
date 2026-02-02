"use client";

import React, { useState, useRef, useEffect, useCallback } from "react";
import Link from "next/link";
import { useProducts } from "@/lib/hooks/useProducts";
import toast from "react-hot-toast";
import { submitCOARequest } from "@/lib/api/coaApi";

// Arrow Icon for breadcrumb
const ArrowIcon = () => (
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
    className="text-gray-400"
  >
    <path d="M5 12h14" />
    <path d="m12 5 7 7-7 7" />
  </svg>
);

// Chevron Down Icon for select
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
    className="text-gray-400"
  >
    <path d="m6 9 6 6 6-6" />
  </svg>
);

// Search Icon
const SearchIcon = () => (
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
    className="text-gray-400"
  >
    <circle cx="11" cy="11" r="8" />
    <path d="m21 21-4.3-4.3" />
  </svg>
);

// Searchable Product Dropdown with Infinite Scroll
const ProductDropdown = ({ value, onChange, error }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [debouncedSearch, setDebouncedSearch] = useState("");
  const [page, setPage] = useState(1);
  const [allProducts, setAllProducts] = useState([]);
  const dropdownRef = useRef(null);
  const listRef = useRef(null);
  const searchInputRef = useRef(null);

  // Debounce search query
  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedSearch(searchQuery);
      setPage(1);
      setAllProducts([]);
    }, 300);

    return () => clearTimeout(timer);
  }, [searchQuery]);

  // Fetch products with search and pagination
  const { data: productsData, isLoading, isFetching } = useProducts({
    page,
    pageSize: 20,
    search: debouncedSearch || null,
  });

  // Append new products to the list
  useEffect(() => {
    if (productsData?.products) {
      if (page === 1) {
        setAllProducts(productsData.products);
      } else {
        setAllProducts((prev) => {
          const existingIds = new Set(prev.map((p) => p.id));
          const newProducts = productsData.products.filter(
            (p) => !existingIds.has(p.id)
          );
          return [...prev, ...newProducts];
        });
      }
    }
  }, [productsData, page]);

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setIsOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  // Focus search input when dropdown opens
  useEffect(() => {
    if (isOpen && searchInputRef.current) {
      searchInputRef.current.focus();
    }
  }, [isOpen]);

  // Handle infinite scroll
  const handleScroll = useCallback(() => {
    if (!listRef.current || isFetching) return;

    const { scrollTop, scrollHeight, clientHeight } = listRef.current;
    const isNearBottom = scrollTop + clientHeight >= scrollHeight - 50;

    if (isNearBottom && productsData?.pagination?.hasNext) {
      setPage((prev) => prev + 1);
    }
  }, [isFetching, productsData?.pagination?.hasNext]);

  // Handle product selection
  const handleSelect = (product) => {
    onChange({ target: { name: "product_name", value: product.name } });
    setIsOpen(false);
    setSearchQuery("");
  };

  // Get display value
  const displayValue = value || "Select product";

  return (
    <div className="relative" ref={dropdownRef}>
      {/* Trigger Button */}
      <button
        type="button"
        onClick={() => setIsOpen(!isOpen)}
        className={`w-full bg-white border rounded-lg px-4 py-3.5 text-sm text-left focus:outline-none focus:border-gray-400 transition-all flex items-center justify-between ${error ? "border-red-500" : "border-gray-200"
          } ${value ? "text-gray-900" : "text-gray-400"}`}
      >
        <span className="truncate">{displayValue}</span>
        <ChevronDownIcon />
      </button>

      {/* Dropdown */}
      {isOpen && (
        <div className="absolute z-50 w-full mt-1 bg-white border border-gray-200 rounded-lg shadow-lg overflow-hidden">
          {/* Search Input */}
          <div className="p-3 border-b border-gray-100">
            <div className="relative">
              <div className="absolute left-3 top-1/2 -translate-y-1/2">
                <SearchIcon />
              </div>
              <input
                ref={searchInputRef}
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search products..."
                className="w-full bg-gray-50 border border-gray-200 rounded-lg pl-10 pr-4 py-2.5 text-sm text-gray-900 placeholder-gray-400 focus:outline-none focus:border-gray-300 transition-all"
              />
            </div>
          </div>

          {/* Products List */}
          <div
            ref={listRef}
            onScroll={handleScroll}
            className="max-h-60 overflow-y-auto"
          >
            {isLoading && page === 1 ? (
              <div className="py-8 text-center">
                <svg
                  className="animate-spin h-6 w-6 mx-auto text-gray-400"
                  viewBox="0 0 24 24"
                >
                  <circle
                    className="opacity-25"
                    cx="12"
                    cy="12"
                    r="10"
                    stroke="currentColor"
                    strokeWidth="4"
                    fill="none"
                  />
                  <path
                    className="opacity-75"
                    fill="currentColor"
                    d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                  />
                </svg>
                <p className="text-sm text-gray-500 mt-2">Loading products...</p>
              </div>
            ) : allProducts.length === 0 ? (
              <div className="py-8 text-center">
                <p className="text-sm text-gray-500">No products found</p>
              </div>
            ) : (
              <>
                {allProducts.map((product) => (
                  <button
                    key={product.id}
                    type="button"
                    onClick={() => handleSelect(product)}
                    className={`w-full px-4 py-3 text-left text-sm hover:bg-gray-50 transition-colors flex items-center gap-3 ${value === product.name
                      ? "bg-blue-50 text-blue-700"
                      : "text-gray-700"
                      }`}
                  >
                    {product.image && (
                      <img
                        src={product.image}
                        alt={product.name}
                        className="w-8 h-8 rounded object-cover flex-shrink-0"
                      />
                    )}
                    <span className="truncate">{product.name}</span>
                  </button>
                ))}

                {/* Loading more indicator */}
                {isFetching && page > 1 && (
                  <div className="py-3 text-center border-t border-gray-100">
                    <svg
                      className="animate-spin h-5 w-5 mx-auto text-gray-400"
                      viewBox="0 0 24 24"
                    >
                      <circle
                        className="opacity-25"
                        cx="12"
                        cy="12"
                        r="10"
                        stroke="currentColor"
                        strokeWidth="4"
                        fill="none"
                      />
                      <path
                        className="opacity-75"
                        fill="currentColor"
                        d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                      />
                    </svg>
                  </div>
                )}
              </>
            )}
          </div>
        </div>
      )}
    </div>
  );
};

const COAForm = () => {
  // Form state
  const [formData, setFormData] = useState({
    first_name: "",
    last_name: "",
    email: "",
    product_name: "",
    batch_no: "",
    expiration_date: "",
  });
  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Handle input change
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));

    // Clear error when user types
    if (errors[name]) {
      setErrors((prev) => ({
        ...prev,
        [name]: "",
      }));
    }
  };

  // Validate form
  const validateForm = () => {
    const newErrors = {};

    if (!formData.first_name.trim()) {
      newErrors.first_name = "First name is required";
    }
    if (!formData.last_name.trim()) {
      newErrors.last_name = "Last name is required";
    }
    if (!formData.email.trim()) {
      newErrors.email = "Email is required";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = "Please enter a valid email";
    }
    if (!formData.product_name) {
      newErrors.product_name = "Please select a product";
    }
    if (!formData.batch_no.trim()) {
      newErrors.batch_no = "Batch/Lot number is required";
    }
    if (!formData.expiration_date.trim()) {
      newErrors.expiration_date = "Expiration date is required";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  // Handle form submission
  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!validateForm()) {
      return;
    }

    setIsSubmitting(true);

    try {
      await submitCOARequest(formData);

      toast.success("COA request submitted successfully!");

      // Reset form
      setFormData({
        first_name: "",
        last_name: "",
        email: "",
        product_name: "",
        batch_no: "",
        expiration_date: "",
      });
      setErrors({});
    } catch (error) {
      // Handle field-specific validation errors from API
      if (error.response?.data) {
        const apiErrors = error.response.data;
        const newErrors = {};

        // Map API field errors to form errors
        Object.keys(apiErrors).forEach(field => {
          if (Array.isArray(apiErrors[field])) {
            newErrors[field] = apiErrors[field][0]; // Take first error message
          } else if (typeof apiErrors[field] === 'string') {
            newErrors[field] = apiErrors[field];
          }
        });

        if (Object.keys(newErrors).length > 0) {
          setErrors(newErrors);
          toast.error("Please check the form for errors");
        } else {
          // Generic error message if no field-specific errors
          const errorMessage = apiErrors.message || "Failed to submit request. Please try again.";
          toast.error(errorMessage);
        }
      } else {
        toast.error("Failed to submit request. Please try again.");
      }
      console.error("COA submission error:", error);
    } finally {
      setIsSubmitting(false);
    }
  };

  // Input classes
  const inputClasses = (fieldName) =>
    `w-full bg-white border rounded-lg px-4 py-3.5 text-sm text-gray-900 placeholder-gray-400 focus:outline-none focus:border-gray-400 transition-all ${errors[fieldName] ? "border-red-500" : "border-gray-200"
    }`;

  const labelClasses = "block text-sm font-medium text-gray-900 mb-2";
  const errorClasses = "text-xs text-red-500 mt-1";

  return (
    <main className="min-h-screen bg-[#f8f9fa]">
      {/* Header Section */}
      <div className="bg-[#f8f9fa] pt-32 pb-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Title */}
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 text-center mb-4">
            Request A COA
          </h1>

          {/* Breadcrumb */}
          <div className="flex items-center justify-center gap-3 text-sm">
            <Link
              href="/"
              className="text-gray-500 hover:text-gray-700 transition-colors"
            >
              Home
            </Link>
            <ArrowIcon />
            <span className="text-gray-700">Request a COA</span>
          </div>
        </div>
      </div>

      {/* Form Section */}
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 pb-24">
        <div className="bg-white rounded-3xl shadow-sm border border-gray-100 p-8 md:p-12">
          <form onSubmit={handleSubmit}>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8">
              {/* First Name */}
              <div>
                <label htmlFor="first_name" className={labelClasses}>
                  First Name
                </label>
                <input
                  type="text"
                  id="first_name"
                  name="first_name"
                  value={formData.first_name}
                  onChange={handleChange}
                  placeholder="Enter First Name"
                  className={inputClasses("first_name")}
                />
                {errors.first_name && (
                  <p className={errorClasses}>{errors.first_name}</p>
                )}
              </div>

              {/* Last Name */}
              <div>
                <label htmlFor="last_name" className={labelClasses}>
                  Last Name
                </label>
                <input
                  type="text"
                  id="last_name"
                  name="last_name"
                  value={formData.last_name}
                  onChange={handleChange}
                  placeholder="Enter Last Name"
                  className={inputClasses("last_name")}
                />
                {errors.last_name && (
                  <p className={errorClasses}>{errors.last_name}</p>
                )}
              </div>

              {/* Email */}
              <div>
                <label htmlFor="email" className={labelClasses}>
                  Email
                </label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="Enter your Email"
                  className={inputClasses("email")}
                />
                {errors.email && <p className={errorClasses}>{errors.email}</p>}
              </div>

              {/* Product Name */}
              <div>
                <label htmlFor="product_name" className={labelClasses}>
                  Product Name
                </label>
                <ProductDropdown
                  value={formData.product_name}
                  onChange={handleChange}
                  error={errors.product_name}
                />
                {errors.product_name && (
                  <p className={errorClasses}>{errors.product_name}</p>
                )}
              </div>

              {/* Batch/Lot # */}
              <div>
                <label htmlFor="batch_no" className={labelClasses}>
                  Batch/ Lot #
                </label>
                <input
                  type="text"
                  id="batch_no"
                  name="batch_no"
                  value={formData.batch_no}
                  onChange={handleChange}
                  placeholder="Enter product batch no"
                  className={inputClasses("batch_no")}
                />
                {errors.batch_no && (
                  <p className={errorClasses}>{errors.batch_no}</p>
                )}
              </div>

              {/* Expiration Date */}
              <div>
                <label htmlFor="expiration_date" className={labelClasses}>
                  Expiration Date
                </label>
                <input
                  type="date"
                  id="expiration_date"
                  name="expiration_date"
                  value={formData.expiration_date}
                  onChange={handleChange}
                  className={inputClasses("expiration_date")}
                />
                {errors.expiration_date && (
                  <p className={errorClasses}>{errors.expiration_date}</p>
                )}
              </div>
            </div>

            {/* Submit Button */}
            <div className="mt-10 flex justify-center">
              <button
                type="submit"
                disabled={isSubmitting}
                className="px-10 py-3.5 bg-[#0C3C7C] text-white rounded-lg font-semibold text-sm hover:bg-[#0a325f] transition-all disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2"
              >
                {isSubmitting ? (
                  <>
                    <svg
                      className="animate-spin h-5 w-5"
                      viewBox="0 0 24 24"
                    >
                      <circle
                        className="opacity-25"
                        cx="12"
                        cy="12"
                        r="10"
                        stroke="currentColor"
                        strokeWidth="4"
                        fill="none"
                      />
                      <path
                        className="opacity-75"
                        fill="currentColor"
                        d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                      />
                    </svg>
                    Submitting...
                  </>
                ) : (
                  "Submit Request"
                )}
              </button>
            </div>
          </form>
        </div>
      </div>
    </main>
  );
};

export default COAForm;
