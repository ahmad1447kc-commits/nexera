"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import {
  Plus,
  Image as ImageIcon,
  Trash2,
  ChevronDown,
  X,
  ArrowLeft,
} from "lucide-react";
import { useCategories } from "@/lib/hooks/useCategories";
import { useCreateProduct } from "@/lib/hooks/useProductMutations";
import toast from "react-hot-toast";
import { getAdminProductValidation, blockHTMLTags, handleKeyboardInput, handleCharacterLimit } from "@/lib/utils/validation";

const AddProductForm = () => {
  const router = useRouter();
  const { data: categories, isLoading: categoriesLoading } = useCategories();
  const createProductMutation = useCreateProduct();

  // Form state
  const [formData, setFormData] = useState({
    name: "",
    category_id: "",
    description: "",
    product_sku: "",
    mechanism_physiologic_application: "",
    common_clinic_application: "",
    clinic_overview: "",
    potential_benefits: "",
    why_clinic_use: "",
  });

  // Variants state - each variant has its own tier pricing
  const [variants, setVariants] = useState([
    {
      id: Date.now(),
      mg: "",
      ml: "",
      quantity: "",
      floor_price: "",
      price: "",
      child_sku: "",
      tier_prices: [{ min_quantity: "", max_quantity: "", price_per_unit: "" }],
    },
  ]);

  // Images state (max 3)
  const [images, setImages] = useState([]);
  const [imagePreviews, setImagePreviews] = useState([]);
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Get selected category SKU
  const selectedCategorySku = React.useMemo(() => {
    if (!formData.category_id || !categories) return "";
    const selectedCategory = categories.find(
      (cat) => cat.id === parseInt(formData.category_id)
    );
    return selectedCategory?.sku || "";
  }, [formData.category_id, categories]);

  // Compute final SKU (category SKU + product SKU)
  const finalSku = React.useMemo(() => {
    if (!selectedCategorySku || !formData.product_sku) return "";
    return `${selectedCategorySku}-${formData.product_sku}`;
  }, [selectedCategorySku, formData.product_sku]);

  // Handle basic form input changes
  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  // Handle variant field changes
  const handleVariantChange = (variantId, field, value) => {
    setVariants((prev) =>
      prev.map((variant) =>
        variant.id === variantId ? { ...variant, [field]: value } : variant
      )
    );
  };

  // Handle tier pricing changes for a specific variant
  const handleTierPriceChange = (variantId, tierIndex, field, value) => {
    setVariants((prev) =>
      prev.map((variant) => {
        if (variant.id === variantId) {
          const updatedTierPrices = [...variant.tier_prices];
          updatedTierPrices[tierIndex] = {
            ...updatedTierPrices[tierIndex],
            [field]: value,
          };
          return { ...variant, tier_prices: updatedTierPrices };
        }
        return variant;
      })
    );
  };

  // Add tier pricing row to a specific variant
  const addTierPricing = (variantId) => {
    setVariants((prev) =>
      prev.map((variant) => {
        if (variant.id === variantId) {
          return {
            ...variant,
            tier_prices: [
              ...variant.tier_prices,
              { min_quantity: "", max_quantity: "", price_per_unit: "" },
            ],
          };
        }
        return variant;
      })
    );
  };

  // Remove tier pricing row from a specific variant
  const removeTierPricing = (variantId, tierIndex) => {
    setVariants((prev) =>
      prev.map((variant) => {
        if (variant.id === variantId && variant.tier_prices.length > 1) {
          return {
            ...variant,
            tier_prices: variant.tier_prices.filter(
              (_, index) => index !== tierIndex
            ),
          };
        }
        return variant;
      })
    );
  };

  // Add new variant
  const addVariant = () => {
    setVariants((prev) => [
      ...prev,
      {
        id: Date.now(),
        mg: "",
        ml: "",
        quantity: "",
        floor_price: "",
        price: "",
        child_sku: "",
        tier_prices: [
          { min_quantity: "", max_quantity: "", price_per_unit: "" },
        ],
      },
    ]);
  };

  // Remove variant
  const removeVariant = (variantId) => {
    if (variants.length > 1) {
      setVariants((prev) => prev.filter((v) => v.id !== variantId));
    }
  };

  // Handle image file selection
  const handleImageChange = (e) => {
    const files = Array.from(e.target.files);
    const remainingSlots = 3 - images.length;

    if (remainingSlots <= 0) {
      toast.error("Maximum 3 images allowed");
      return;
    }

    const filesToAdd = files.slice(0, remainingSlots);

    // Validate file types
    const validTypes = ["image/jpeg", "image/jpg", "image/png", "image/webp"];
    const invalidFiles = filesToAdd.filter(
      (file) => !validTypes.includes(file.type)
    );

    if (invalidFiles.length > 0) {
      toast.error("Only JPG, PNG, and WEBP images are allowed");
      return;
    }

    // Add new images
    setImages((prev) => [...prev, ...filesToAdd]);

    // Create previews
    filesToAdd.forEach((file) => {
      const reader = new FileReader();
      reader.onloadend = () => {
        setImagePreviews((prev) => [...prev, reader.result]);
      };
      reader.readAsDataURL(file);
    });
  };

  // Remove image
  const removeImage = (index) => {
    setImages((prev) => prev.filter((_, i) => i !== index));
    setImagePreviews((prev) => prev.filter((_, i) => i !== index));
  };

  // Form validation with enhanced validation
  const validateForm = () => {
    // Validate product name
    const nameValidation = getAdminProductValidation('name');
    if (!formData.name.trim()) {
      toast.error("Product name is required");
      return false;
    }
    if (!nameValidation.validator(formData.name)) {
      toast.error(nameValidation.errorMessage);
      return false;
    }

    if (!formData.category_id) {
      toast.error("Please select a category");
      return false;
    }

    // Validate product SKU
    const skuValidation = getAdminProductValidation('product_sku');
    if (!formData.product_sku.trim()) {
      toast.error("Product SKU is required");
      return false;
    }
    if (!skuValidation.validator(formData.product_sku)) {
      toast.error(skuValidation.errorMessage);
      return false;
    }

    // Validate clinical fields (all required except description which can be optional)
    const requiredClinicalFields = [
      { field: 'mechanism_physiologic_application', maxLength: 1000 },
      { field: 'common_clinic_application', maxLength: 1000 },
      { field: 'clinic_overview', maxLength: 1000 },
      { field: 'potential_benefits', maxLength: 1000 },
      { field: 'why_clinic_use', maxLength: 1000 }
    ];

    // Validate required clinical fields
    for (const field of requiredClinicalFields) {
      const validation = getAdminProductValidation(field.field);
      if (!formData[field.field]?.trim()) {
        toast.error(`${field.field.replace(/_/g, ' ')} is required`);
        return false;
      }
      if (!validation.validator(formData[field.field])) {
        toast.error(validation.errorMessage);
        return false;
      }
    }

    // Validate description (optional but if provided must be valid)
    if (formData.description && !getAdminProductValidation('description').validator(formData.description)) {
      toast.error(getAdminProductValidation('description').errorMessage);
      return false;
    }

    // Validate variants
    for (let i = 0; i < variants.length; i++) {
      const variant = variants[i];

      // Validate MG
      const mgValidation = getAdminProductValidation('mg');
      if (!mgValidation.validator(variant.mg)) {
        toast.error(`Variant ${i + 1}: ${mgValidation.errorMessage}`);
        return false;
      }

      // Validate ML
      const mlValidation = getAdminProductValidation('ml');
      if (!mlValidation.validator(variant.ml)) {
        toast.error(`Variant ${i + 1}: ${mlValidation.errorMessage}`);
        return false;
      }

      // Validate quantity
      const quantityValidation = getAdminProductValidation('quantity');
      if (!quantityValidation.validator(variant.quantity)) {
        toast.error(`Variant ${i + 1}: ${quantityValidation.errorMessage}`);
        return false;
      }

      // Validate floor price
      const floorPriceValidation = getAdminProductValidation('floor_price');
      if (!floorPriceValidation.validator(variant.floor_price)) {
        toast.error(`Variant ${i + 1}: ${floorPriceValidation.errorMessage}`);
        return false;
      }

      // Validate price
      const priceValidation = getAdminProductValidation('price');
      if (!priceValidation.validator(variant.price)) {
        toast.error(`Variant ${i + 1}: ${priceValidation.errorMessage}`);
        return false;
      }

      // Validate tier pricing
      for (let j = 0; j < variant.tier_prices.length; j++) {
        const tier = variant.tier_prices[j];

        // Validate min quantity
        const minQtyValidation = getAdminProductValidation('min_quantity');
        if (!minQtyValidation.validator(tier.min_quantity)) {
          toast.error(`Variant ${i + 1}, Tier ${j + 1}: ${minQtyValidation.errorMessage}`);
          return false;
        }

        // Validate max quantity
        const maxQtyValidation = getAdminProductValidation('max_quantity');
        if (tier.max_quantity && !maxQtyValidation.validator(tier.max_quantity)) {
          toast.error(`Variant ${i + 1}, Tier ${j + 1}: ${maxQtyValidation.errorMessage}`);
          return false;
        }

        // Validate price per unit
        const pricePerUnitValidation = getAdminProductValidation('price_per_unit');
        if (!pricePerUnitValidation.validator(tier.price_per_unit)) {
          toast.error(`Variant ${i + 1}, Tier ${j + 1}: ${pricePerUnitValidation.errorMessage}`);
          return false;
        }

        // Validate tier range logic
        if (tier.max_quantity && Number(tier.max_quantity) <= Number(tier.min_quantity)) {
          toast.error(`Variant ${i + 1}, Tier ${j + 1
            }: Max quantity must be greater than min quantity`);
          return false;
        }
      }
    }

    if (images.length === 0) {
      toast.error("At least one product image is required");
      return false;
    }

    return true;
  };

  // Handle form submission
  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!validateForm()) {
      return;
    }

    setIsSubmitting(true);

    // Format product details for API
    const productDetail = variants.map((variant) => ({
      strength: `${parseInt(variant.mg)}mg-${parseInt(variant.ml)}ml`,
      quantity: variant.quantity.toString(),
      floor_price: parseFloat(variant.floor_price).toFixed(2),
      price: parseFloat(variant.price).toFixed(2),
      child_sku: variant.child_sku || "",
      tier_prices: variant.tier_prices.map((tier) => ({
        min_quantity: parseInt(tier.min_quantity),
        max_quantity:
          tier.max_quantity === "" || tier.max_quantity === null
            ? null
            : parseInt(tier.max_quantity),
        price_per_unit: parseFloat(tier.price_per_unit).toFixed(2),
      })),
    }));

    const productData = {
      name: formData.name,
      category_id: parseInt(formData.category_id),
      description: formData.description || "",
      sku: finalSku,
      mechanism_physiologic_application:
        formData.mechanism_physiologic_application || "",
      common_clinic_application: formData.common_clinic_application || "",
      clinic_overview: formData.clinic_overview || "",
      potential_benefits: formData.potential_benefits || "",
      why_clinic_use: formData.why_clinic_use || "",
      product_detail: productDetail,
      images: images,
    };

    // Use mutation hook - handles toast notifications and cache invalidation automatically
    createProductMutation.mutate(productData, {
      onSuccess: () => {
        // Redirect to products list after a short delay
        setTimeout(() => {
          router.push("/admin/products");
        }, 1500);
        setIsSubmitting(false);
      },
      onError: () => {
        setIsSubmitting(false);
      }
    });
  };

  // Handle cancel
  const handleCancel = () => {
    router.push("/admin/products");
  };

  return (
    <div className="min-h-screen bg-[#F8FAFB] p-4 md:p-8 lg:p-12 font-sans">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <header className="mb-8 flex items-center justify-between">
          <div className="flex items-center space-x-4">
            <button
              onClick={handleCancel}
              className="p-2 hover:bg-white rounded-lg transition-colors"
            >
              <ArrowLeft size={24} className="text-[#003B4A]" />
            </button>
            <h1 className="text-2xl font-bold text-[#003B4A]">
              Add New Product
            </h1>
          </div>
        </header>

        <form onSubmit={handleSubmit}>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            {/* Left Column: Basic Details & Variants */}
            <div className="lg:col-span-7 space-y-6">
              {/* Basic Details Card */}
              <section className="bg-white rounded-xl border border-gray-100 p-8 shadow-sm">
                <h2 className="text-lg font-bold text-[#1A1C1E] mb-6">
                  Basic Details
                </h2>
                <div className="space-y-6">
                  <div>
                    <label className="block text-sm font-semibold text-[#1A1C1E] mb-2">
                      Product Name <span className="text-red-500">*</span>
                    </label>
                    <input
                      type="text"
                      name="name"
                      value={formData.name}
                      onChange={handleInputChange}
                      onKeyDown={(e) => handleKeyboardInput(e, getAdminProductValidation('name').keyboardValidator, 50)}
                      onInput={(e) => handleCharacterLimit(e, 50)}
                      maxLength={50}
                      placeholder="e.g., PT-1412 (letters, numbers, spaces, hyphens, apostrophes, underscores, max 50 characters)"
                      className="w-full bg-[#F8FAFB] border border-gray-100 rounded-lg px-4 py-3 text-sm text-gray-900 focus:outline-none focus:ring-2 focus:ring-cyan-500/20 placeholder:text-gray-400"
                    />
                    {formData.name && (
                      <p className="text-xs text-gray-500 mt-1">
                        {formData.name.length}/50 characters
                      </p>
                    )}
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-[#1A1C1E] mb-2">
                      Category Name <span className="text-red-500">*</span>
                    </label>
                    <div className="relative">
                      <select
                        name="category_id"
                        value={formData.category_id}
                        onChange={handleInputChange}
                        className="w-full bg-[#F8FAFB] border border-gray-100 rounded-lg px-4 py-3 text-sm appearance-none focus:outline-none focus:ring-2 focus:ring-cyan-500/20 text-gray-900"
                      >
                        <option value="">Select Category</option>
                        {categoriesLoading ? (
                          <option disabled>Loading categories...</option>
                        ) : (
                          categories?.map((category) => (
                            <option key={category.id} value={category.id}>
                              {category.name}
                            </option>
                          ))
                        )}
                      </select>
                      <ChevronDown
                        className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none"
                        size={18}
                      />
                    </div>
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-[#1A1C1E] mb-2">
                      Product SKU <span className="text-red-500">*</span>
                    </label>
                    <input
                      type="text"
                      name="product_sku"
                      value={formData.product_sku}
                      onChange={handleInputChange}
                      onKeyDown={(e) => handleKeyboardInput(e, getAdminProductValidation('product_sku').keyboardValidator, 50)}
                      onInput={(e) => handleCharacterLimit(e, 50)}
                      maxLength={50}
                      placeholder="e.g., PEF (letters, numbers, hyphens, underscores only)"
                      className="w-full bg-[#F8FAFB] border border-gray-100 rounded-lg px-4 py-3 text-sm text-gray-900 focus:outline-none focus:ring-2 focus:ring-cyan-500/20 placeholder:text-gray-400"
                    />
                    {formData.product_sku && (
                      <p className="text-xs text-gray-500 mt-1">
                        {formData.product_sku.length}/50 characters
                      </p>
                    )}
                    <p className="text-xs text-gray-500 mt-1.5">
                      {selectedCategorySku ? (
                        <>
                          Final SKU will be:{" "}
                          <span className="font-semibold text-cyan-600">
                            {finalSku || `${selectedCategorySku}-YOUR_SKU`}
                          </span>
                        </>
                      ) : (
                        "Select a category first. Format: CATEGORY_SKU-PRODUCT_SKU (e.g., MEC-PEF)"
                      )}
                    </p>
                  </div>
                </div>
              </section>

              {/* Clinical Information */}
              <section className="bg-white rounded-xl border border-gray-100 p-8 shadow-sm">
                <h2 className="text-lg font-bold text-[#1A1C1E] mb-6">
                  Clinical Information
                </h2>
                <div className="space-y-6">
                  <div>
                    <label className="block text-sm font-semibold text-[#1A1C1E] mb-2">
                      Mechanism & Physiologic Application
                    </label>
                    <textarea
                      name="mechanism_physiologic_application"
                      value={formData.mechanism_physiologic_application}
                      onChange={handleInputChange}
                      placeholder="Enter mechanism and physiologic application..."
                      rows="4"
                      className="w-full bg-[#F8FAFB] border border-gray-100 rounded-lg px-4 py-3 text-sm text-gray-900 focus:outline-none focus:ring-2 focus:ring-cyan-500/20 resize-none placeholder:text-gray-400"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-[#1A1C1E] mb-2">
                      Common Clinical Application
                    </label>
                    <textarea
                      name="common_clinic_application"
                      value={formData.common_clinic_application}
                      onChange={handleInputChange}
                      placeholder="Enter common clinical application..."
                      rows="4"
                      className="w-full bg-[#F8FAFB] border border-gray-100 rounded-lg px-4 py-3 text-sm text-gray-900 focus:outline-none focus:ring-2 focus:ring-cyan-500/20 resize-none placeholder:text-gray-400"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-[#1A1C1E] mb-2">
                      Clinical Overview
                    </label>
                    <textarea
                      name="clinic_overview"
                      value={formData.clinic_overview}
                      onChange={handleInputChange}
                      placeholder="Enter clinical overview..."
                      rows="4"
                      className="w-full bg-[#F8FAFB] border border-gray-100 rounded-lg px-4 py-3 text-sm text-gray-900 focus:outline-none focus:ring-2 focus:ring-cyan-500/20 resize-none placeholder:text-gray-400"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-[#1A1C1E] mb-2">
                      Potential Benefits
                    </label>
                    <textarea
                      name="potential_benefits"
                      value={formData.potential_benefits}
                      onChange={handleInputChange}
                      placeholder="Enter potential benefits..."
                      rows="4"
                      className="w-full bg-[#F8FAFB] border border-gray-100 rounded-lg px-4 py-3 text-sm text-gray-900 focus:outline-none focus:ring-2 focus:ring-cyan-500/20 resize-none placeholder:text-gray-400"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-[#1A1C1E] mb-2">
                      Why Clinicians Use This
                    </label>
                    <textarea
                      name="why_clinic_use"
                      value={formData.why_clinic_use}
                      onChange={handleInputChange}
                      placeholder="Enter why clinicians use this..."
                      rows="4"
                      className="w-full bg-[#F8FAFB] border border-gray-100 rounded-lg px-4 py-3 text-sm text-gray-900 focus:outline-none focus:ring-2 focus:ring-cyan-500/20 resize-none placeholder:text-gray-400"
                    />
                  </div>
                </div>
              </section>

              {/* Variants Section */}
              <div className="space-y-4">
                {variants.map((variant, variantIndex) => (
                  <section
                    key={variant.id}
                    className="bg-white rounded-xl border border-gray-100 p-8 shadow-sm relative"
                  >
                    <h2 className="text-lg font-bold text-[#1A1C1E] mb-6">
                      MG-ML {variants.length > 1 ? `#${variantIndex + 1}` : ""}
                    </h2>

                    {/* MG, ML and Quantity */}
                    <div className="grid grid-cols-3 gap-4 mb-6">
                      <div>
                        <label className="block text-sm font-semibold text-[#1A1C1E] mb-2">
                          MG <span className="text-red-500">*</span>
                        </label>
                        <input
                          type="number"
                          placeholder="5"
                          onWheel={(e) => e.target.blur()}
                          value={variant.mg}
                          onChange={(e) =>
                            handleVariantChange(
                              variant.id,
                              "mg",
                              e.target.value
                            )
                          }
                          className="w-full bg-[#F8FAFB] border border-gray-100 rounded-lg px-4 py-3 text-sm text-gray-900 focus:outline-none focus:ring-2 focus:ring-cyan-500/20 placeholder:text-gray-400"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-semibold text-[#1A1C1E] mb-2">
                          ML <span className="text-red-500">*</span>
                        </label>
                        <input
                          type="number"
                          onWheel={(e) => e.target.blur()}
                          placeholder="3"
                          value={variant.ml}
                          onChange={(e) =>
                            handleVariantChange(
                              variant.id,
                              "ml",
                              e.target.value
                            )
                          }
                          className="w-full bg-[#F8FAFB] border border-gray-100 rounded-lg px-4 py-3 text-sm text-gray-900 focus:outline-none focus:ring-2 focus:ring-cyan-500/20 placeholder:text-gray-400"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-semibold text-[#1A1C1E] mb-2">
                          Quantity <span className="text-red-500">*</span>
                        </label>
                        <input
                          type="number"
                          placeholder="100"
                          onWheel={(e) => e.target.blur()}
                          value={variant.quantity}
                          onChange={(e) =>
                            handleVariantChange(
                              variant.id,
                              "quantity",
                              e.target.value
                            )
                          }
                          className="w-full bg-[#F8FAFB] border border-gray-100 rounded-lg px-4 py-3 text-sm text-gray-900 focus:outline-none focus:ring-2 focus:ring-cyan-500/20 placeholder:text-gray-400"
                        />
                      </div>
                    </div>
                    {variant.mg && variant.ml && (
                      <p className="text-xs text-gray-500 mb-4">
                        Strength will be:{" "}
                        <span className="font-semibold text-cyan-600">
                          {parseInt(variant.mg)}mg-{parseInt(variant.ml)}ml
                        </span>
                      </p>
                    )}

                    {/* Floor Price, Unit Price, and SKU */}
                    <div className="grid grid-cols-3 gap-4 mb-8">
                      <div>
                        <label className="block text-sm font-semibold text-[#1A1C1E] mb-2">
                          Floor Price <span className="text-red-500">*</span>
                        </label>
                        <input
                          type="number"
                          class="no-spinner"
                          step="0.01"
                          placeholder="45.00"
  onWheel={(e) => e.target.blur()}
                          value={variant.floor_price}
                          onChange={(e) =>
                            handleVariantChange(
                              variant.id,
                              "floor_price",
                              e.target.value
                            )
                          }
                          className="w-full bg-[#F8FAFB]  border border-gray-100 rounded-lg px-4 py-3 text-sm text-gray-900 focus:outline-none focus:ring-2 focus:ring-cyan-500/20 placeholder:text-gray-400" />
                        
                      </div>
                      <div>
                        <label className="block text-sm font-semibold text-[#1A1C1E] mb-2">
                          Unit Price <span className="text-red-500">*</span>
                        </label>
                        <input
                          type="number"
                          step="0.01"
                          placeholder="50.00"
                          onWheel={(e) => e.target.blur()}
                          value={variant.price}
                          onChange={(e) =>
                            handleVariantChange(
                              variant.id,
                              "price",
                              e.target.value
                            )
                          }
                          className="w-full bg-[#F8FAFB] border border-gray-100 rounded-lg px-4 py-3 text-sm text-gray-900 focus:outline-none focus:ring-2 focus:ring-cyan-500/20 placeholder:text-gray-400"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-semibold text-[#1A1C1E] mb-2">
                          SKU
                        </label>
                        <input
                          type="text"
                          placeholder="Enter SKU"
                          value={variant.child_sku}
                          onChange={(e) =>
                            handleVariantChange(
                              variant.id,
                              "child_sku",
                              e.target.value
                            )
                          }
                          className="w-full bg-[#F8FAFB] border border-gray-100 rounded-lg px-4 py-3 text-sm text-gray-900 focus:outline-none focus:ring-2 focus:ring-cyan-500/20 placeholder:text-gray-400"
                        />
                      </div>
                    </div>

                    {/* Tier Pricing */}
                    <div className="space-y-6">
                      <h3 className="text-sm font-bold text-[#1A1C1E]">
                        Tier Pricing
                      </h3>
                      {variant.tier_prices.map((tier, tierIndex) => (
                        <div
                          key={tierIndex}
                          className="bg-gray-50 border border-gray-100 rounded-lg p-4 relative"
                        >
                          {/* First Row: Min and Max Quantity */}
                          <div className="grid grid-cols-2 gap-4 mb-4">
                            <div>
                              <label className="block text-xs font-semibold text-gray-500 uppercase mb-2">
                                Min Qty <span className="text-red-500">*</span>
                              </label>
                              <input
                                type="number"
                                onWheel={(e) => e.target.blur()}
                                placeholder="1"
                                value={tier.min_quantity}
                                onChange={(e) =>
                                  handleTierPriceChange(
                                    variant.id,
                                    tierIndex,
                                    "min_quantity",
                                    e.target.value
                                  )
                                }
                                className="w-full bg-white border border-gray-100 rounded-lg px-4 py-3 text-sm text-gray-900 focus:outline-none focus:ring-2 focus:ring-cyan-500/20 placeholder:text-gray-400"
                              />
                            </div>
                            <div>
                              <label className="block text-xs font-semibold text-gray-500 uppercase mb-2">
                                Max Qty
                              </label>
                              <input
                                type="number"
                                onWheel={(e) => e.target.blur()}
                                placeholder="299"
                                value={
                                  tier.max_quantity === null
                                    ? ""
                                    : tier.max_quantity
                                }
                                onChange={(e) =>
                                  handleTierPriceChange(
                                    variant.id,
                                    tierIndex,
                                    "max_quantity",
                                    e.target.value === ""
                                      ? null
                                      : e.target.value
                                  )
                                }
                                className="w-full bg-white border border-gray-100 rounded-lg px-4 py-3 text-sm text-gray-900 focus:outline-none focus:ring-2 focus:ring-cyan-500/20 placeholder:text-gray-400"
                              />
                            </div>
                          </div>

                          {/* Second Row: Price Per Unit */}
                          <div>
                            <label className="block text-xs font-semibold text-gray-500 uppercase mb-2">
                              Price Per Unit{" "}
                              <span className="text-red-500">*</span>
                            </label>
                            <input
                              type="number"
                              step="0.01"
                              onWheel={(e) => e.target.blur()}
                              placeholder="50.00"
                              value={tier.price_per_unit}
                              onChange={(e) =>
                                handleTierPriceChange(
                                  variant.id,
                                  tierIndex,
                                  "price_per_unit",
                                  e.target.value
                                )
                              }
                              className="w-full bg-white border border-gray-100 rounded-lg px-4 py-3 text-sm text-gray-900 focus:outline-none focus:ring-2 focus:ring-cyan-500/20 placeholder:text-gray-400"
                            />
                          </div>

                          {/* Remove Button */}
                          {variant.tier_prices.length > 1 && (
                            <button
                              type="button"
                              onClick={() =>
                                removeTierPricing(variant.id, tierIndex)
                              }
                              className="absolute top-2 right-2 text-gray-400 hover:text-red-500 transition-colors"
                            >
                              <X size={18} />
                            </button>
                          )}
                        </div>
                      ))}

                      {/* Add Tier Button */}
                      <button
                        type="button"
                        onClick={() => addTierPricing(variant.id)}
                        className="flex items-center space-x-2 text-sm font-semibold text-cyan-500 hover:text-cyan-600 transition-colors"
                      >
                        <Plus size={18} />
                        <span>Add Tier Pricing</span>
                      </button>
                    </div>

                    {/* Remove Variant Button */}
                    {variants.length > 1 && (
                      <button
                        type="button"
                        onClick={() => removeVariant(variant.id)}
                        className="absolute top-4 right-4 text-gray-300 hover:text-red-500 transition-colors"
                      >
                        <X size={20} />
                      </button>
                    )}
                  </section>
                ))}

                {/* Add Another Variant */}
                <div className="flex justify-center">
                  <button
                    type="button"
                    onClick={addVariant}
                    className="flex items-center space-x-2 bg-white border border-gray-100 px-6 py-3 rounded-xl text-sm font-bold text-[#1A1C1E] shadow-sm hover:shadow-md transition-all active:scale-95"
                  >
                    <Plus size={18} />
                    <span>Add Another Variant</span>
                  </button>
                </div>
              </div>

              {/* Product Description */}
              <section className="bg-white rounded-xl border border-gray-100 p-8 shadow-sm">
                <h2 className="text-lg font-bold text-[#1A1C1E] mb-6">
                  Product Description
                </h2>
                <textarea
                  name="description"
                  value={formData.description}
                  onChange={handleInputChange}
                  placeholder="Enter product description..."
                  rows="6"
                  className="w-full bg-[#F8FAFB] border border-gray-100 rounded-lg px-4 py-3 text-sm text-gray-900 focus:outline-none focus:ring-2 focus:ring-cyan-500/20 resize-none placeholder:text-gray-400"
                />
              </section>

              {/* Action Buttons */}
              <div className="flex justify-end items-center space-x-4 pt-4">
                <button
                  type="button"
                  onClick={handleCancel}
                  className="px-8 py-3 bg-white border border-gray-100 rounded-lg text-sm font-bold text-[#003B4A] hover:bg-gray-50 transition-colors"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="px-8 py-3 bg-[#003B73] text-white rounded-lg text-sm font-bold shadow-lg shadow-blue-900/10 hover:bg-[#002e5a] transition-all disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {isSubmitting ? "Publishing..." : "Publish Product"}
                </button>
              </div>
            </div>

            {/* Right Column: Upload Media */}
            <div className="lg:col-span-5 space-y-6">
              <section className="bg-white rounded-xl border border-gray-100 p-8 shadow-sm">
                <h2 className="text-lg font-bold text-[#1A1C1E] mb-6">
                  Upload Media
                </h2>

                <div className="space-y-6">
                  <div>
                    <label className="block text-sm font-semibold text-[#1A1C1E] mb-4">
                      Product Images <span className="text-red-500">*</span>
                      <span className="text-gray-400 font-normal ml-2">
                        (Max 3 images)
                      </span>
                    </label>

                    {/* Dropzone Area */}
                    <div className="border border-gray-100 bg-[#F8FAFB] rounded-xl p-6">
                      <label className="border-2 border-dashed border-gray-200 rounded-xl bg-white p-12 flex flex-col items-center justify-center space-y-4 cursor-pointer hover:border-cyan-400 transition-colors group">
                        <input
                          type="file"
                          multiple
                          accept="image/jpeg,image/jpg,image/png,image/webp"
                          onChange={handleImageChange}
                          className="hidden"
                          disabled={images.length >= 3}
                        />
                        <div className="bg-cyan-500 text-white rounded-full p-1 group-hover:scale-110 transition-transform">
                          <Plus size={20} />
                        </div>
                        <span className="text-cyan-500 text-sm font-bold">
                          {images.length >= 3
                            ? "Maximum images reached"
                            : "Add Image"}
                        </span>
                      </label>

                      <div className="flex items-center justify-center mt-4">
                        <p className="text-xs text-gray-400">
                          {images.length} / 3 images uploaded
                        </p>
                      </div>
                    </div>
                  </div>

                  {/* Image Previews */}
                  {imagePreviews.length > 0 && (
                    <div className="grid grid-cols-3 gap-4">
                      {imagePreviews.map((preview, idx) => (
                        <div
                          key={idx}
                          className="aspect-square rounded-xl bg-[#F8FAFB] border border-gray-100 overflow-hidden relative group"
                        >
                          <img
                            src={preview}
                            alt={`Product ${idx + 1}`}
                            className="w-full h-full object-cover"
                          />
                          <div className="absolute inset-0 bg-black/5 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                            <button
                              type="button"
                              onClick={() => removeImage(idx)}
                              className="bg-white p-2 rounded-lg shadow-sm text-gray-400 hover:text-red-500 transition-colors"
                            >
                              <Trash2 size={16} />
                            </button>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              </section>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
};

export default AddProductForm;
