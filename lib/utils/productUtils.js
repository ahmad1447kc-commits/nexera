/**
 * Product Utilities
 *
 * Helper functions for transforming and working with product data
 */

import { API_BASE_URL } from '@/lib/api/config';

/**
 * Transform API product response to match expected format
 * - Converts image paths to full URLs
 * - Filters out product_detail items with quantity 0
 * - Determines stock status
 * - Structures data for frontend components
 *
 * @param {Array} apiProducts - Products from API response
 * @returns {Array} Transformed products
 */
export const transformProducts = (apiProducts) => {
  if (!apiProducts || !Array.isArray(apiProducts)) {
    return [];
  }

  return apiProducts.map((product) => {
    // Filter out product details with quantity 0
    const availableDetails = product.product_detail.filter(
      (detail) => parseInt(detail.quantity) > 0
    );

    // Determine stock status
    const stockStatus = availableDetails.length > 0 ? 'In stock' : 'Out of stock';

    // Get all available strength options
    const strengthOptions = availableDetails.map(
      (detail) => detail.strength
    );

    // Get price from first available detail (lowest price logic can be added)
    const price = availableDetails.length > 0
      ? parseFloat(availableDetails[0].unit_price)
      : 0;

    // Transform images to full URLs
    const images = product.images.map((img) => ({
      id: img.id,
      url: img.image.startsWith('http')
        ? img.image
        : `${API_BASE_URL}${img.image}`,
      created_at: img.created_at,
    }));

    // Get primary image (first image)
    const primaryImage = images.length > 0 ? images[0].url : '';

    return {
      id: product.id,
      name: product.name,
      category: product.category,
      categoryName: product.category_name,
      description: product.description || 'No description available.',
      sku: product.sku || '',
      mechanism_physiologic_application: product.mechanism_physiologic_application || '',
      common_clinic_application: product.common_clinic_application || '',
      clinic_overview: product.clinic_overview || '',
      potential_benefits: product.potential_benefits || '',
      why_clinic_use: product.why_clinic_use || '',
      features: product.features || [],
      price: price,
      stockStatus: stockStatus,
      image: primaryImage,
      images: images,
      strengthOptions: strengthOptions,
      productDetails: availableDetails, // Store full details for later use
      created_at: product.created_at,
      updated_at: product.updated_at,
    };
  });
};

/**
 * Transform single product API response
 *
 * @param {Object} apiProduct - Single product from API response
 * @returns {Object} Transformed product
 */
export const transformSingleProduct = (apiProduct) => {
  if (!apiProduct) {
    return null;
  }

  // Filter out product details with quantity 0
  const availableDetails = apiProduct.product_detail.filter(
    (detail) => parseInt(detail.quantity) > 0
  );

  // Determine stock status
  const stockStatus = availableDetails.length > 0 ? 'In stock' : 'Out of stock';

  // Get all available strength options
  const strengthOptions = availableDetails.map(
    (detail) => detail.strength
  );

  // Transform images to full URLs
  const images = apiProduct.images.map((img) => ({
    id: img.id,
    url: img.image.startsWith('http')
      ? img.image
      : `${API_BASE_URL}${img.image}`,
    created_at: img.created_at,
  }));

  // Get primary image (first image)
  const primaryImage = images.length > 0 ? images[0].url : '';

  return {
    id: apiProduct.id,
    name: apiProduct.name,
    category: apiProduct.category,
    categoryName: apiProduct.category_name,
    description: apiProduct.description || 'No description available.',
    sku: apiProduct.sku || '',
    mechanism_physiologic_application: apiProduct.mechanism_physiologic_application || '',
    common_clinic_application: apiProduct.common_clinic_application || '',
    clinic_overview: apiProduct.clinic_overview || '',
    potential_benefits: apiProduct.potential_benefits || '',
    why_clinic_use: apiProduct.why_clinic_use || '',
    features: apiProduct.features || [],
    stockStatus: stockStatus,
    image: primaryImage,
    images: images,
    strengthOptions: strengthOptions,
    productDetails: availableDetails, // Array of { quantity, strength, unit_price }
    created_at: apiProduct.created_at,
    updated_at: apiProduct.updated_at,
  };
};

/**
 * Get product detail by strength
 *
 * @param {Array} productDetails - Array of product details
 * @param {string} strength - Selected strength
 * @returns {Object|null} Product detail object or null
 */
export const getProductDetailByStrength = (productDetails, strength) => {
  if (!productDetails || !Array.isArray(productDetails)) {
    return null;
  }
  return productDetails.find((detail) => detail.strength === strength) || null;
};

/**
 * Transform approved products API response
 * - Maps approved_product_details to standard productDetails
 * - Handles nested image structure
 *
 * @param {Array} apiProducts - Approved products from API
 * @returns {Array} Transformed products
 */
export const transformApprovedProducts = (apiProducts) => {
  if (!apiProducts || !Array.isArray(apiProducts)) {
    return [];
  }

  return apiProducts.map((item) => {
    // API returns the product object nested with approved details
    // Filter out approved details with quantity 0
    const approvedDetails = (item.approved_product_details || []).filter(
      (detail) => parseInt(detail.quantity) > 0
    );

    // Map approved details to match standardized format { strength, quantity, price, unit_price }
    // For special pricing: price = original price, unit_price = special/requested price
    const standardizedDetails = approvedDetails.map((detail) => ({
      ...detail, // Capture ALL properties from API (robustness fix)
      strength: detail.strength,
      quantity: detail.quantity,
      price: detail.price ? parseFloat(detail.price) : null, // Original price (if exists)
      unit_price: detail.requested_price ? parseFloat(detail.requested_price) : parseFloat(detail.price), // Special price or fallback to price
      tier_prices: detail.tier_prices || detail.tierPrices || detail.tiers || [],
      child_sku: detail.child_sku || ''
    }));

    const stockStatus = standardizedDetails.length > 0 ? 'In stock' : 'Out of stock';
    const strengthOptions = standardizedDetails.map((detail) => detail.strength);
    const price = item.requested_price // Prioritize requested_price for the main product object
      ? parseFloat(item.requested_price)
      : (standardizedDetails.length > 0 ? parseFloat(standardizedDetails[0].unit_price) : 0);

    // Transform images
    // Assume images might be at top level for approved products too, or we need to handle if not present
    const images = (item.images || []).map((img) => ({
      id: img.id,
      url: img.image.startsWith('http')
        ? img.image
        : `${API_BASE_URL}${img.image}`,
      created_at: img.created_at,
    }));

    const primaryImage = images.length > 0 ? images[0].url : '';

    return {
      id: item.id,
      name: item.name,
      category: item.category,
      categoryName: item.category_name,
      description: item.description || 'No description available.',
      sku: item.sku || '',
      mechanism_physiologic_application: item.mechanism_physiologic_application || '',
      common_clinic_application: item.common_clinic_application || '',
      clinic_overview: item.clinic_overview || '',
      potential_benefits: item.potential_benefits || '',
      why_clinic_use: item.why_clinic_use || '',
      features: item.features || [],
      price: price,
      stockStatus: stockStatus,
      image: primaryImage,
      images: images,
      strengthOptions: strengthOptions,
      productDetails: standardizedDetails,
      created_at: item.created_at,
      updated_at: item.updated_at,
    };
  });
};

/**
 * Transform ISP special pricing products
 * Maps /api/admin-isp-product/ response to standard product format
 */
export const transformISPSpecialProducts = (apiProducts) => {
  if (!apiProducts || !Array.isArray(apiProducts)) {
    return [];
  }

  return apiProducts.map((item) => {
    // item structure from API:
    // { id, product, product_name, product_image, requested_price, product_object: [{ strength, quantity, price }] }

    const details = item.product_object || [];
    const specialPrice = parseFloat(item.requested_price || 0);

    // Map to standard details
    const standardizedDetails = details.map(detail => ({
      strength: detail.strength,
      quantity: detail.quantity, // This represents the package size or stock quantity for this variant
      unit_price: specialPrice, // Ensure unit_price IS the special price
      price: specialPrice,      // Override standard price with special price for UI consistency
      tier_prices: detail.tier_prices || detail.tierPrices || detail.tiers || [] // Map tier prices if available
    }));

    const stockStatus = 'In stock'; // Assume special pricing items are in stock
    const strengthOptions = standardizedDetails.map(d => d.strength);

    // Image handling - use placeholder if missing
    const imageUrl = item.product_image
      ? (item.product_image.startsWith('http') ? item.product_image : `${API_BASE_URL}${item.product_image}`)
      : 'https://placehold.co/400x400?text=No+Image'; // Fallback

    return {
      id: item.product, // Use product ID (item.product in response) for linking/cart
      specialPricingId: item.id,
      name: item.product_name,
      image: imageUrl,
      price: specialPrice,
      stockStatus: stockStatus,
      strengthOptions: strengthOptions,
      productDetails: standardizedDetails,
      category: 0,
      description: '',
      sku: '',
    };
  });
};
