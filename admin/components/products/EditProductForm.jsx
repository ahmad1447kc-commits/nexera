"use client";

import React, { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { Plus, Trash2, ChevronDown, X, ArrowLeft, Eye } from "lucide-react";
import { useCategories } from "@/lib/hooks/useCategories";
import { useUpdateProduct } from "@/lib/hooks/useProductMutations";
import { deleteProductImage } from "@/admin/lib/api/adminApi";
import toast from "react-hot-toast";
import { getAdminProductValidation, handleKeyboardInput, handleCharacterLimit } from "@/lib/utils/validation";

const EditProductForm = ({ product }) => {
  const router = useRouter();
  const { data: categories, isLoading: categoriesLoading } = useCategories();
  const updateProductMutation = useUpdateProduct();

  // Loading states
  const [isSubmitting, setIsSubmitting] = useState(false);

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

  // Variants state
  const [variants, setVariants] = useState([]);

  // Images state
  const [images, setImages] = useState([]);
  const [imagePreviews, setImagePreviews] = useState([]);
  const [existingImages, setExistingImages] = useState([]);
  const [viewImage, setViewImage] = useState(null); // URL of image to view in modal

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

  // Initialize form data from product prop
  useEffect(() => {
    if (!product) {
      router.push("/admin/products");
      return;
    }

    // Extract product SKU from full SKU (remove category prefix)
    const extractProductSku = (fullSku, categoryId) => {
      if (!fullSku) return "";
      // If we have categories, find the category SKU and remove it
      if (categories && categoryId) {
        const cat = categories.find((c) => c.id === categoryId);
        if (cat && cat.sku && fullSku.startsWith(cat.sku + "-")) {
          return fullSku.substring(cat.sku.length + 1);
        }
      }
      // If no match, check if there's a hyphen and return the part after it
      const hyphenIndex = fullSku.indexOf("-");
      return hyphenIndex > 0 ? fullSku.substring(hyphenIndex + 1) : fullSku;
    };

    // Set basic form data
    setFormData({
      name: product.name || "",
      category_id: product.category || "",
      description: product.description || "",
      product_sku: extractProductSku(product.sku, product.category),
      mechanism_physiologic_application:
        product.mechanism_physiologic_application || "",
      common_clinic_application: product.common_clinic_application || "",
      clinic_overview: product.clinic_overview || "",
      potential_benefits: product.potential_benefits || "",
      why_clinic_use: product.why_clinic_use || "",
    });

    // Get product details (variants)
    const productDetails = product.productDetails || [];

    // Helper function to parse strength into mg and ml
    const parseStrength = (strength) => {
      if (!strength) return { mg: "", ml: "" };
      // Expected format: "5mg-3ml"
      const match = strength.match(/(\d+)mg-(\d+)ml/i);
      if (match) {
        return { mg: match[1], ml: match[2] };
      }
      return { mg: "", ml: "" };
    };

    // Set variants from productDetails
    if (productDetails && productDetails.length > 0) {
      const formattedVariants = productDetails.map((detail, index) => {
        const { mg, ml } = parseStrength(detail.strength);
        return {
          id: Date.now() + index,
          mg: mg,
          ml: ml,
          quantity: detail.quantity || "",
          floor_price: detail.floor_price || detail.floorPrice || "",
          price: detail.price || "",
          child_sku: detail.child_sku || "",
          tier_prices: detail.tier_prices ||
            detail.tierPrices || [
              { min_quantity: "", max_quantity: "", price_per_unit: "" },
            ],
        };
      });

      setVariants(formattedVariants);
    } else {
      setVariants([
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
    }

    // Set existing images
    const productImages = product.images || [];

    if (productImages && productImages.length > 0) {
      setExistingImages(productImages);
      // Images might be objects with 'url' field or direct URLs
      const previews = productImages.map((img) => {
        if (typeof img === "string") return img;
        return img.url || img.image || "";
      });

      setImagePreviews(previews);
    }
  }, [product, router, categories]);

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

  // Handle tier pricing changes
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

  // Add tier pricing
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

  // Remove tier pricing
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

  // Add variant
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
    const totalImages = existingImages.length + images.length;
    const remainingSlots = 3 - totalImages;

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
  const removeImage = async (index) => {
    const isExistingImage = index < existingImages.length;

    if (isExistingImage) {
      const imageToDelete = existingImages[index];

      // If image has an ID, call the delete API
      if (imageToDelete.id) {
        try {
          await deleteProductImage({
            product_id: product.id,
            product_image_id: imageToDelete.id
          });
          toast.success("Image deleted successfully");

          // Update local state after successful API call
          setExistingImages((prev) => prev.filter((_, i) => i !== index));
          setImagePreviews((prev) => prev.filter((_, i) => i !== index));
        } catch (error) {
          console.error("Error deleting image:", error);
          toast.error("Failed to delete image");
        }
      } else {
        // Fallback for existing images without ID (shouldn't typically happen if data is consistent)
        setExistingImages((prev) => prev.filter((_, i) => i !== index));
        setImagePreviews((prev) => prev.filter((_, i) => i !== index));
      }
    } else {
      // It's a newly added file, just remove from state
      const newImageIndex = index - existingImages.length;
      setImages((prev) => prev.filter((_, i) => i !== newImageIndex));
      setImagePreviews((prev) => prev.filter((_, i) => i !== index));
    }
  };

  // Form validation
  const validateForm = () => {
    if (!formData.name.trim()) {
      toast.error("Product name is required");
      return false;
    }

    if (!formData.category_id) {
      toast.error("Please select a category");
      return false;
    }

    if (!formData.product_sku.trim()) {
      toast.error("Product SKU is required");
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

      if (!variant.mg || variant.mg <= 0) {
        toast.error(`Variant ${i + 1}: Valid MG value is required`);
        return false;
      }

      if (!variant.ml || variant.ml <= 0) {
        toast.error(`Variant ${i + 1}: Valid ML value is required`);
        return false;
      }

      if (!variant.quantity || variant.quantity <= 0) {
        toast.error(`Variant ${i + 1}: Valid quantity is required`);
        return false;
      }

      if (!variant.floor_price || variant.floor_price <= 0) {
        toast.error(`Variant ${i + 1}: Valid floor price is required`);
        return false;
      }

      if (!variant.price || variant.price <= 0) {
        toast.error(`Variant ${i + 1}: Valid price is required`);
        return false;
      }

      // Validate tier pricing
      for (let j = 0; j < variant.tier_prices.length; j++) {
        const tier = variant.tier_prices[j];

        if (!tier.min_quantity || tier.min_quantity <= 0) {
          toast.error(
            `Variant ${i + 1}, Tier ${j + 1}: Valid min quantity is required`
          );
          return false;
        }

        if (
          tier.max_quantity !== "" &&
          tier.max_quantity !== null &&
          Number(tier.max_quantity) <= Number(tier.min_quantity)
        ) {
          toast.error(
            `Variant ${i + 1}, Tier ${j + 1
            }: Max quantity must be greater than min quantity`
          );
          return false;
        }

        if (!tier.price_per_unit || tier.price_per_unit <= 0) {
          toast.error(
            `Variant ${i + 1}, Tier ${j + 1}: Valid price is required`
          );
          return false;
        }
      }
    }

    if (existingImages.length === 0 && images.length === 0) {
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
      images: images, // Only new images
    };

    // Use mutation hook - handles toast notifications and cache invalidation automatically
    updateProductMutation.mutate(
      { productId: product.id, productData },
      {
        onSuccess: () => {
          // Redirect to products list
          setTimeout(() => {
            router.push("/admin/products");
          }, 1500);
          setIsSubmitting(false);
        },
        onError: () => {
          setIsSubmitting(false);
        }
      }
    );
  };

  // Handle cancel
  const handleCancel = () => {
    router.push("/admin/products");
  };

  if (!product) {
    return (
      <div className="min-h-screen bg-[#F8FAFB] p-4 md:p-8 lg:p-12 font-sans flex items-center justify-center">
        <div className="text-center">
          <p className="text-gray-600">No product data available</p>
        </div>
      </div>
    );
  }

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
            <h1 className="text-2xl font-bold text-[#003B4A]">Edit Product</h1>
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
                      placeholder="e.g., PT-1412 (letters, numbers, spaces, hyphens, apostrophes, underscores, and common special characters, max 50 characters)"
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
                          placeholder="3"
                          onWheel={(e) => e.target.blur()}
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
                          step="0.01"
                          onWheel={(e) => e.target.blur()}
                          placeholder="45.00"
                          value={variant.floor_price}
                          onChange={(e) =>
                            handleVariantChange(
                              variant.id,
                              "floor_price",
                              e.target.value
                            )
                          }
                          className="w-full bg-[#F8FAFB] border border-gray-100 rounded-lg px-4 py-3 text-sm text-gray-900 focus:outline-none focus:ring-2 focus:ring-cyan-500/20 placeholder:text-gray-400"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-semibold text-[#1A1C1E] mb-2">
                          Unit Price <span className="text-red-500">*</span>
                        </label>
                        <input
                          type="number"
                          step="0.01"
                          onWheel={(e) => e.target.blur()}
                          placeholder="50.00"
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
                                placeholder="1"
                                onWheel={(e) => e.target.blur()}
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
                  {isSubmitting ? "Updating..." : "Update Product"}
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
                      <label
                        className={`border-2 border-dashed border-gray-200 rounded-xl bg-white p-12 flex flex-col items-center justify-center space-y-4 ${existingImages.length + images.length < 3
                          ? "cursor-pointer hover:border-cyan-400"
                          : "cursor-not-allowed opacity-50"
                          } transition-colors group`}
                      >
                        <input
                          type="file"
                          multiple
                          accept="image/jpeg,image/jpg,image/png,image/webp"
                          onChange={handleImageChange}
                          className="hidden"
                          disabled={existingImages.length + images.length >= 3}
                        />
                        <div className="bg-cyan-500 text-white rounded-full p-1 group-hover:scale-110 transition-transform">
                          <Plus size={20} />
                        </div>
                        <span className="text-cyan-500 text-sm font-bold">
                          {existingImages.length + images.length >= 3
                            ? "Maximum images reached"
                            : "Add Image"}
                        </span>
                      </label>

                      <div className="flex items-center justify-center mt-4">
                        <p className="text-xs text-gray-400">
                          {existingImages.length + images.length} / 3 images
                          uploaded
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
                          <div className="absolute inset-0 bg-black/5 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-2">
                            <button
                              type="button"
                              onClick={() => setViewImage(preview)}
                              className="bg-white p-2 rounded-lg shadow-sm text-gray-400 hover:text-blue-500 transition-colors"
                              title="View Image"
                            >
                              <Eye size={16} />
                            </button>
                            <button
                              type="button"
                              onClick={() => removeImage(idx)}
                              className="bg-white p-2 rounded-lg shadow-sm text-gray-400 hover:text-red-500 transition-colors"
                              title="Delete Image"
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

        {/* View Image Modal */}
        {viewImage && (
          <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm p-4 animate-fadeIn">
            <div className="relative max-w-4xl w-full max-h-[90vh] flex items-center justify-center">
              <button
                onClick={() => setViewImage(null)}
                className="absolute -top-12 right-0 text-white/80 hover:text-white transition-colors"
              >
                <X size={32} />
              </button>
              <img
                src={viewImage}
                alt="Product Preview"
                className="max-w-full max-h-[85vh] object-contain rounded-lg shadow-2xl"
              />
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default EditProductForm;
