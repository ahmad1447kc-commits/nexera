/**
 * Pricing Utility Functions
 *
 * Handles tier-based pricing calculations for products
 * Compatible with new API structure where each product_detail has tier_prices
 */
//comment
/**
 * Get the applicable tier price for a given quantity
 * @param {Array} tierPrices - Array of tier price objects with min_quantity, max_quantity, price_per_unit
 * @param {number} quantity - Selected quantity
 * @param {number} basePrice - Base price from product_detail.price (for quantities below first tier)
 * @returns {number} - Price per unit based on tier
 */
export const getTierPrice = (tierPrices, quantity, basePrice = null) => {
  if (!tierPrices || tierPrices.length === 0) {
    return basePrice || 0;
  }

  // Find the applicable tier
  const applicableTier = tierPrices.find(tier => {
    const minQty = parseInt(tier.min_quantity) || 0;
    const maxQty = tier.max_quantity ? parseInt(tier.max_quantity) : null;

    // If max_quantity is null, this is the highest tier (unlimited)
    if (maxQty === null || maxQty === undefined) {
      return quantity >= minQty;
    }

    return quantity >= minQty && quantity <= maxQty;
  });

  if (applicableTier) {
    return parseFloat(applicableTier.price_per_unit);
  }

  // Sort tiers by min_quantity to check if quantity is below or above tier ranges
  const sortedTiers = [...tierPrices].sort((a, b) =>
    parseInt(a.min_quantity) - parseInt(b.min_quantity)
  );

  const firstTierMinQty = parseInt(sortedTiers[0].min_quantity);

  // If quantity is BELOW the first tier's minimum, use the base price
  if (quantity < firstTierMinQty && basePrice !== null) {
    return basePrice;
  }

  // If quantity EXCEEDS all tier ranges, use the last tier's price (best discount)
  return parseFloat(sortedTiers[sortedTiers.length - 1].price_per_unit);
};

/**
 * Get the tier information for a given quantity
 * @param {Array} tierPrices - Array of tier price objects
 * @param {number} quantity - Selected quantity
 * @returns {Object} - Tier information with price and range
 */
export const getTierInfo = (tierPrices, quantity) => {
  if (!tierPrices || tierPrices.length === 0) {
    return null;
  }

  const applicableTier = tierPrices.find(tier => {
    const minQty = parseInt(tier.min_quantity) || 0;
    const maxQty = tier.max_quantity ? parseInt(tier.max_quantity) : null;

    if (maxQty === null || maxQty === undefined) {
      return quantity >= minQty;
    }

    return quantity >= minQty && quantity <= maxQty;
  });

  if (applicableTier) {
    return {
      price: parseFloat(applicableTier.price_per_unit),
      minQuantity: parseInt(applicableTier.min_quantity),
      maxQuantity: applicableTier.max_quantity ? parseInt(applicableTier.max_quantity) : null,
      isActive: true
    };
  }

  // If no tier matches (quantity exceeds all tier ranges),
  // return the highest/last tier info (best discount for bulk purchases)
  const sortedTiers = [...tierPrices].sort((a, b) =>
    parseInt(a.min_quantity) - parseInt(b.min_quantity)
  );

  const lastTier = sortedTiers[sortedTiers.length - 1];

  return {
    price: parseFloat(lastTier.price_per_unit),
    minQuantity: parseInt(lastTier.min_quantity),
    maxQuantity: lastTier.max_quantity ? parseInt(lastTier.max_quantity) : null,
    isActive: true,
    exceedingMaxTier: true // Flag to indicate this is beyond the highest defined tier
  };
};

/**
 * Calculate savings compared to base price
 * @param {number} basePrice - Base price (first tier price)
 * @param {number} currentPrice - Current tier price
 * @param {number} quantity - Selected quantity
 * @returns {Object} - Savings information
 */
export const calculateSavings = (basePrice, currentPrice, quantity) => {
  const savingsPerUnit = basePrice - currentPrice;
  const totalSavings = savingsPerUnit * quantity;
  const savingsPercentage = basePrice > 0 ? ((savingsPerUnit / basePrice) * 100) : 0;

  return {
    savingsPerUnit: parseFloat(savingsPerUnit.toFixed(2)),
    totalSavings: parseFloat(totalSavings.toFixed(2)),
    savingsPercentage: parseFloat(savingsPercentage.toFixed(1)),
    hasSavings: savingsPerUnit > 0
  };
};

/**
 * Calculate total price based on tier pricing
 * @param {Array} tierPrices - Array of tier price objects
 * @param {number} quantity - Selected quantity
 * @param {number} basePrice - Base price from product_detail.price (for quantities below first tier)
 * @returns {number} - Total price
 */
export const calculateTierTotal = (tierPrices, quantity, basePrice = null) => {
  const tierPrice = getTierPrice(tierPrices, quantity, basePrice);
  return tierPrice * quantity;
};

/**
 * Format tier range for display
 * @param {number} minQty - Minimum quantity
 * @param {number} maxQty - Maximum quantity (can be null for unlimited)
 * @returns {string} - Formatted range string
 */
export const formatTierRange = (minQty, maxQty) => {
  if (maxQty === null || maxQty === undefined) {
    return `${minQty}+`;
  }
  return `${minQty}-${maxQty}`;
};

/**
 * Check if quantity qualifies for next tier discount
 * @param {Array} tierPrices - Array of tier price objects
 * @param {number} currentQuantity - Current selected quantity
 * @returns {Object|null} - Next tier info or null if at highest tier
 */
export const getNextTierInfo = (tierPrices, currentQuantity) => {
  if (!tierPrices || tierPrices.length === 0) {
    return null;
  }

  // Sort tiers by min_quantity
  const sortedTiers = [...tierPrices].sort((a, b) =>
    parseInt(a.min_quantity) - parseInt(b.min_quantity)
  );

  // Find current tier index
  const currentTierIndex = sortedTiers.findIndex(tier => {
    const minQty = parseInt(tier.min_quantity) || 0;
    const maxQty = tier.max_quantity ? parseInt(tier.max_quantity) : null;

    if (maxQty === null || maxQty === undefined) {
      return currentQuantity >= minQty;
    }

    return currentQuantity >= minQty && currentQuantity <= maxQty;
  });

  // If there's a next tier
  if (currentTierIndex !== -1 && currentTierIndex < sortedTiers.length - 1) {
    const nextTier = sortedTiers[currentTierIndex + 1];
    const unitsToNextTier = parseInt(nextTier.min_quantity) - currentQuantity;

    return {
      minQuantity: parseInt(nextTier.min_quantity),
      price: parseFloat(nextTier.price_per_unit),
      unitsToNextTier: Math.max(0, unitsToNextTier)
    };
  }

  return null;
};

/**
 * Get base price from tier prices (first tier price)
 * @param {Array} tierPrices - Array of tier price objects
 * @returns {number} - Base price
 */
export const getBasePrice = (tierPrices) => {
  if (!tierPrices || tierPrices.length === 0) {
    return 0;
  }

  // Sort tiers by min_quantity and get the first one
  const sortedTiers = [...tierPrices].sort((a, b) =>
    parseInt(a.min_quantity) - parseInt(b.min_quantity)
  );

  return parseFloat(sortedTiers[0].price_per_unit);
};

/**
 * Check if quantity is in a discounted tier (not the base/first tier)
 * @param {Array} tierPrices - Array of tier price objects
 * @param {number} quantity - Selected quantity
 * @param {number} basePrice - Base price from product_detail.price
 * @returns {boolean} - True if in a discounted tier
 */
export const isInDiscountedTier = (tierPrices, quantity, basePrice) => {
  if (!tierPrices || tierPrices.length === 0 || !basePrice) {
    return false;
  }

  // Get current tier price
  const currentPrice = getTierPrice(tierPrices, quantity, basePrice);

  // If current price is less than base price, we're in a discounted tier
  return currentPrice < basePrice;
};
