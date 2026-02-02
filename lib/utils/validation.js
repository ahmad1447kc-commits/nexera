/**
 * Validation Utility Functions
 *
 * This file contains all form validation logic:
 * - Email validation
 * - Password strength validation
 * - Phone number validation
 * - Required field validation
 * - Form-level validation
 */

// ============================================
// FIELD VALIDATORS
// ============================================

import { parsePhoneNumberFromString } from 'libphonenumber-js';

/**
 * Validate email format
 * @param {string} email - Email address to validate
 * @returns {boolean} True if valid email format
 */
export const isValidEmail = (email) => {
  if (!email) return false;

  // Check character limit (100 characters max)
  const trimmedEmail = email.trim();
  if (trimmedEmail.length > 100) return false;

  // Check for blocked HTML characters
  if (!blockHTMLTags(trimmedEmail)) return false;

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(trimmedEmail);
};

/**
 * Validate password strength
 * Requirements:
 * - Minimum 8 characters
 * - At least 1 uppercase letter
 * - At least 1 lowercase letter
 * - At least 1 number
 * - At least 1 special character
 *
 * @param {string} password - Password to validate
 * @returns {boolean} True if password meets all requirements
 */
export const isValidPassword = (password) => {
  if (!password) return false;

  const minLength = password.length >= 8;
  const hasUppercase = /[A-Z]/.test(password);
  const hasLowercase = /[a-z]/.test(password);
  const hasNumber = /[0-9]/.test(password);
  const hasSpecial = /[!@#$%^&*(),.?":{}|<>]/.test(password);

  return minLength && hasUppercase && hasLowercase && hasNumber && hasSpecial;
};

/**
 * Validate phone number format (USA only)
 * Uses libphonenumber-js for robust validation
 *
 * @param {string} phone - Phone number to validate
 * @returns {boolean} True if valid USA phone format
 */
export const isValidPhone = (phone) => {
  if (!phone) return false;

  // Check character limit (20 characters max)
  const trimmedPhone = phone.trim();
  if (trimmedPhone.length > 20) return false;

  // Check for blocked HTML characters
  if (!blockHTMLTags(trimmedPhone)) return false;

  // Force +1 for USA validation
  const cleanDigits = phone.replace(/\D/g, '');
  const phoneToParse = phone.startsWith('+') ? phone : `+1${cleanDigits}`;
  const phoneNumber = parsePhoneNumberFromString(phoneToParse);

  // Return true only if valid AND it's a US number
  return phoneNumber ? (phoneNumber.isValid() && phoneNumber.country === 'US') : false;
};

/**
 * Validate required field (not empty)
 * @param {string} value - Value to validate
 * @returns {boolean} True if value exists and not empty
 */
export const isRequired = (value) => {
  if (typeof value === 'string') {
    return value.trim().length > 0;
  }
  return !!value;
};

/**
 * USA States list for validation
 */
const USA_STATES = [
  'AL', 'AK', 'AZ', 'AR', 'CA', 'CO', 'CT', 'DE', 'FL', 'GA',
  'HI', 'ID', 'IL', 'IN', 'IA', 'KS', 'KY', 'LA', 'ME', 'MD',
  'MA', 'MI', 'MN', 'MS', 'MO', 'MT', 'NE', 'NV', 'NH', 'NJ',
  'NM', 'NY', 'NC', 'ND', 'OH', 'OK', 'OR', 'PA', 'RI', 'SC',
  'SD', 'TN', 'TX', 'UT', 'VT', 'VA', 'WA', 'WV', 'WI', 'WY',
  'DC', 'PR', 'VI', 'GU', 'AS', 'MP'
];

const USA_STATE_NAMES = [
  'Alabama', 'Alaska', 'Arizona', 'Arkansas', 'California', 'Colorado',
  'Connecticut', 'Delaware', 'Florida', 'Georgia', 'Hawaii', 'Idaho',
  'Illinois', 'Indiana', 'Iowa', 'Kansas', 'Kentucky', 'Louisiana',
  'Maine', 'Maryland', 'Massachusetts', 'Michigan', 'Minnesota',
  'Mississippi', 'Missouri', 'Montana', 'Nebraska', 'Nevada',
  'New Hampshire', 'New Jersey', 'New Mexico', 'New York',
  'North Carolina', 'North Dakota', 'Ohio', 'Oklahoma', 'Oregon',
  'Pennsylvania', 'Rhode Island', 'South Carolina', 'South Dakota',
  'Tennessee', 'Texas', 'Utah', 'Vermont', 'Virginia', 'Washington',
  'West Virginia', 'Wisconsin', 'Wyoming', 'District of Columbia',
  'Puerto Rico', 'Virgin Islands', 'Guam', 'American Samoa',
  'Northern Mariana Islands'
];

/**
 * Validate USA state format
 * Accepts full state names or 2-letter abbreviations
 * @param {string} state - State to validate
 * @returns {boolean} True if valid state format
 */
export const isValidState = (state) => {
  if (!state) return false;
  const trimmedState = state.trim();

  // Check character limit (50 characters max)
  if (trimmedState.length > 50) return false;

  // Check for blocked HTML characters
  if (!blockHTMLTags(trimmedState)) return false;

  const upperState = trimmedState.toUpperCase();
  const lowerState = trimmedState.toLowerCase();

  // Check if it's a valid 2-letter state code
  if (USA_STATES.includes(upperState)) {
    return true;
  }

  // Check if it's a valid full state name (case-insensitive)
  return USA_STATE_NAMES.some(name => name.toLowerCase() === lowerState);
};

/**
 * Validate USA city format
 * Accepts letters, spaces, hyphens, and apostrophes
 * @param {string} city - City to validate
 * @returns {boolean} True if valid city format
 */
export const isValidCity = (city) => {
  if (!city) return false;
  const trimmedCity = city.trim();

  // Check character limit (50 characters max)
  if (trimmedCity.length > 50) return false;

  // Check for blocked HTML characters
  if (!blockHTMLTags(trimmedCity)) return false;

  // Allow letters, spaces, hyphens, apostrophes (2-50 characters)
  const cityRegex = /^[a-zA-Z\s\-']{2,50}$/;
  return cityRegex.test(trimmedCity);
};

// ============================================
// KEYBOARD VALIDATION FUNCTIONS
// ============================================

/**
 * Allow only alphabetic characters, spaces, hyphens, and apostrophes
 * Used for name fields
 * @param {string} value - Input value to validate
 * @returns {boolean} True if contains only allowed characters
 */
export const allowOnlyAlphabets = (value) => {
  if (!value) return true;
  const alphabetRegex = /^[a-zA-Z\s\-']*$/;
  return alphabetRegex.test(value);
};

/**
 * Allow only numeric characters, spaces, and dashes
 * Used for phone, zip code, and numeric fields
 * @param {string} value - Input value to validate
 * @returns {boolean} True if contains only allowed characters
 */
export const allowOnlyNumbers = (value) => {
  if (!value) return true;
  const numberRegex = /^[0-9\s\-]*$/;
  return numberRegex.test(value);
};

/**
 * Allow alphanumeric characters, spaces, hyphens, apostrophes, and common punctuation
 * Used for address fields
 * @param {string} value - Input value to validate
 * @returns {boolean} True if contains only allowed characters
 */
export const allowOnlyAlphanumeric = (value) => {
  if (!value) return true;
  const alphanumericRegex = /^[a-zA-Z0-9\s\-',.#]*$/;
  return alphanumericRegex.test(value);
};

/**
 * Allow only characters suitable for phone input
 * Used for phone number fields
 * @param {string} value - Input value to validate
 * @returns {boolean} True if contains only allowed characters
 */
export const allowOnlyPhoneChars = (value) => {
  if (!value) return true;
  const phoneRegex = /^[0-9\s\-\(\)]*$/;
  return phoneRegex.test(value);
};

/**
 * Block HTML/SVG tags and dangerous characters
 * Blocks <, > characters universally
 * @param {string} value - Input value to validate
 * @returns {boolean} True if contains no blocked characters
 */
export const blockHTMLTags = (value) => {
  if (!value) return true;
  // Block < and > characters, but allow "
  const blockedRegex = /[<>]/;
  return !blockedRegex.test(value);
};

/**
 * Validate character limit for input fields
 * @param {string} value - Input value to check
 * @param {number} maxLength - Maximum allowed characters
 * @returns {boolean} True if within character limit
 */
export const validateCharacterLimit = (value, maxLength) => {
  if (!value) return true;
  return value.length <= maxLength;
};

/**
 * Handle keyboard input to prevent invalid characters
 * @param {Event} e - Keyboard event
 * @param {Function} validator - Character validation function
 * @param {number} maxLength - Maximum character limit
 */
export const handleKeyboardInput = (e, validator, maxLength) => {
  const { key, target } = e;
  const currentValue = target.value;

  // Allow control keys
  if (key.length === 1) {
    const newValue = currentValue + key;

    // Check character limit
    if (maxLength && newValue.length > maxLength) {
      e.preventDefault();
      return;
    }

    // Check character validation
    if (!validator(newValue)) {
      e.preventDefault();
    }
  }
};

/**
 * Handle character limit enforcement
 * @param {Event} e - Input event
 * @param {number} maxLength - Maximum character limit
 */
export const handleCharacterLimit = (e, maxLength) => {
  if (maxLength) {
    const { target } = e;
    if (target.value.length > maxLength) {
      target.value = target.value.slice(0, maxLength);
    }
  }
};

// ============================================
// ENHANCED FIELD VALIDATORS WITH CHARACTER LIMITS
// ============================================

/**
 * Validate name field with character limits and keyboard restrictions
 * USA international standard: Letters, spaces, hyphens, apostrophes only
 * Maximum 50 characters
 * @param {string} name - Name to validate
 * @returns {boolean} True if valid name format
 */
export const isValidName = (name) => {
  if (!name) return false;
  const trimmedName = name.trim();

  // Check character limit (50 characters max)
  if (trimmedName.length > 50) return false;

  // Check for blocked HTML characters
  if (!blockHTMLTags(trimmedName)) return false;

  // Allow letters, spaces, hyphens, apostrophes only
  const nameRegex = /^[a-zA-Z\s\-']+$/;
  return nameRegex.test(trimmedName);
};

/**
 * Validate address field with character limits
 * USA international standard: Alphanumeric with common address characters
 * Maximum 100 characters
 * @param {string} address - Address to validate
 * @returns {boolean} True if valid address format
 */
export const isValidAddress = (address) => {
  if (!address) return false;
  const trimmedAddress = address.trim();

  // Check character limit (100 characters max)
  if (trimmedAddress.length > 100) return false;

  // Check for blocked HTML characters
  if (!blockHTMLTags(trimmedAddress)) return false;

  // Allow alphanumeric, spaces, hyphens, apostrophes, commas, periods, and hash
  const addressRegex = /^[a-zA-Z0-9\s\-',.#]+$/;
  return addressRegex.test(trimmedAddress);
};

/**
 * Enhanced phone validation with character limits
 * USA international standard: Phone number format
 * Maximum 20 characters
 * @param {string} phone - Phone number to validate
 * @returns {boolean} True if valid phone format
 */
export const isValidPhoneInput = (phone) => {
  if (!phone) return false;
  const trimmedPhone = phone.trim();

  // Check character limit (20 characters max)
  if (trimmedPhone.length > 20) return false;

  // Check for blocked HTML characters
  if (!blockHTMLTags(trimmedPhone)) return false;

  // Allow digits, spaces, hyphens, parentheses
  const phoneRegex = /^[0-9\s\-\(\)]+$/;
  return phoneRegex.test(trimmedPhone);
};

/**
 * Enhanced city validation with character limits
 * USA international standard: Letters, spaces, hyphens, apostrophes
 * Maximum 50 characters
 * @param {string} city - City to validate
 * @returns {boolean} True if valid city format
 */
export const isValidCityEnhanced = (city) => {
  if (!city) return false;
  const trimmedCity = city.trim();

  // Check character limit (50 characters max)
  if (trimmedCity.length > 50) return false;

  // Check for blocked HTML characters
  if (!blockHTMLTags(trimmedCity)) return false;

  // Allow letters, spaces, hyphens, apostrophes
  const cityRegex = /^[a-zA-Z\s\-']+$/;
  return cityRegex.test(trimmedCity);
};

/**
 * Enhanced state validation with character limits
 * USA international standard: State names or abbreviations
 * Maximum 50 characters
 * @param {string} state - State to validate
 * @returns {boolean} True if valid state format
 */
export const isValidStateEnhanced = (state) => {
  if (!state) return false;
  const trimmedState = state.trim();

  // Check character limit (50 characters max)
  if (trimmedState.length > 50) return false;

  // Check for blocked HTML characters
  if (!blockHTMLTags(trimmedState)) return false;

  // Check against valid state list (case-insensitive)
  const upperState = trimmedState.toUpperCase();
  const lowerState = trimmedState.toLowerCase();

  if (USA_STATES.includes(upperState)) return true;

  return USA_STATE_NAMES.some(name => name.toLowerCase() === lowerState);
};

/**
 * Enhanced zip code validation with character limits
 * USA international standard: 5-digit or ZIP+4 format
 * Maximum 10 characters
 * @param {string} zipCode - Zip code to validate
 * @returns {boolean} True if valid zip code format
 */
export const isValidZipCodeEnhanced = (zipCode) => {
  if (!zipCode) return false;
  const trimmedZipCode = zipCode.trim();

  // Check character limit (10 characters max)
  if (trimmedZipCode.length > 10) return false;

  // Check for blocked HTML characters
  if (!blockHTMLTags(trimmedZipCode)) return false;

  // USA zip code: 5 digits or 5+4 format
  const zipCodeRegex = /^\d{5}(-\d{4})?$/;
  return zipCodeRegex.test(trimmedZipCode);
};

// ============================================
// INPUT COMPONENT UTILITIES
// ============================================

/**
 * Get keyboard validation handler for a specific field type
 * @param {string} fieldType - Type of field (name, address, phone, email, etc.)
 * @param {number} maxLength - Maximum character limit
 * @returns {Object} Keyboard handlers for the field
 */
export const getKeyboardHandlers = (fieldType, maxLength) => {
  let validator = null;

  switch (fieldType) {
    case 'name':
    case 'first_name':
    case 'last_name':
    case 'sur_name':
      validator = allowOnlyAlphabets;
      break;
    case 'provider_name':
      validator = allowOnlyAlphabets;
      break;
    case 'company_name':
      validator = allowOnlyAlphanumeric;
      break;
    case 'address':
    case 'street':
    case 'address_line1':
    case 'billing_address_line1':
    case 'delivery_address_line1':
      validator = allowOnlyAlphanumeric;
      break;
    case 'phone':
    case 'phone_number':
      validator = allowOnlyPhoneChars;
      break;
    case 'zip_code':
    case 'zip_code':
    case 'billing_postcode':
    case 'delivery_postcode':
      validator = allowOnlyNumbers;
      break;
    case 'city':
    case 'billing_city':
    case 'delivery_city':
      validator = allowOnlyAlphabets;
      break;
    case 'state':
    case 'billing_state':
    case 'delivery_state':
      validator = allowOnlyAlphabets;
      break;
    case 'email':
      // Email allows alphanumeric plus @ and .
      validator = (value) => /^[a-zA-Z0-9@\.\s\-]*$/.test(value);
      break;
    case 'npin':
    case 'personal_npin':
    case 'ein':
      validator = allowOnlyNumbers;
      break;
    case 'group':
      validator = allowOnlyAlphanumeric;
      break;
    default:
      validator = () => true; // Allow all characters
  }

  return {
    onKeyDown: (e) => handleKeyboardInput(e, validator, maxLength),
    onInput: (e) => handleCharacterLimit(e, maxLength),
    onPaste: (e) => {
      // Prevent pasting if it would exceed character limit
      const pastedText = e.clipboardData.getData('text');
      const { target } = e;
      if (maxLength && (target.value.length + pastedText.length) > maxLength) {
        e.preventDefault();
      }
    }
  };
};

/**
 * Get field-specific character limits
 * @param {string} fieldName - Name of the field
 * @returns {number} Maximum character limit for the field
 */
export const getFieldCharacterLimit = (fieldName) => {
  const limits = {
    // Name fields
    'first_name': 50,
    'last_name': 50,
    'name': 50,
    'sur_name': 50,

    // Email
    'email': 100,

    // Phone
    'phone': 20,
    'phone_number': 20,

    // Address fields
    'street': 100,
    'address_line1': 100,
    'billing_address_line1': 100,
    'delivery_address_line1': 100,

    // City/State
    'city': 50,
    'billing_city': 50,
    'delivery_city': 50,
    'state': 50,
    'billing_state': 50,
    'delivery_state': 50,

    // Zip codes
    'zip_code': 10,
    'zip_code': 10,
    'billing_postcode': 10,
    'delivery_postcode': 10,

    // Service Provider fields
    'provider_name': 100,
    'npin': 20,
    'personal_npin': 20,
    'npi_type': 50,
    'ein': 10,
    'date_of_birth': 20,
    'group': 50,

    // Distributor fields
    'company_name': 100,

    // Password
    'password': 128,

    // Default
    'default': 255
  };

  return limits[fieldName] || limits.default;
};

/**
 * Get field-specific placeholder text
 * @param {string} fieldName - Name of the field
 * @returns {string} Placeholder text for the field
 */
export const getFieldPlaceholder = (fieldName) => {
  const placeholders = {
    'first_name': 'Enter first name ',
    'last_name': 'Enter last name ',
    'name': 'Enter first name ',
    'sur_name': 'Enter last name ',
    'email': 'Enter email address ',
    'phone': 'Enter phone number',
    'phone_number': 'Enter phone number ',
    'street': 'Enter street address',
    'address_line1': 'Enter address',
    'billing_address_line1': 'Enter billing address',
    'delivery_address_line1': 'Enter delivery address',
    'city': 'Enter city name',
    'billing_city': 'Enter city name',
    'delivery_city': 'Enter city name',
    'state': 'Enter state ',
    'billing_state': 'Enter state ',
    'delivery_state': 'Enter state',
    'zip_code': 'Enter zip code ',
    'zip_code': 'Enter zip code',
    'billing_postcode': 'Enter zip code',
    'delivery_postcode': 'Enter zip code ',
    'password': 'Create a password',

    // Service Provider fields
    'provider_name': 'Enter provider name',
    'npin': 'National Provider Identifier',
    'personal_npin': 'Individual NPIN',
    'npi_type': 'Select NPI type',
    'ein': 'Employer Identification Number',
    'date_of_birth': 'Date of birth',
    'group': 'Group name (Clinic)',

    // Distributor fields
    'company_name': 'Enter company name',

    // Admin Product Fields
    'product_name': 'Enter product name (letters, numbers, spaces, hyphens, apostrophes, underscores, max 50 characters)',
    'product_sku': 'Enter product SKU (letters, numbers, hyphens, underscores, max 50 characters)',
    'category_sku': 'Enter category SKU (letters and numbers only, no spaces or special characters, max 20 characters)',
    'description': 'Enter product description (max 500 characters)',
    'mechanism_physiologic_application': 'Enter mechanism of physiologic application (max 1000 characters)',
    'common_clinic_application': 'Enter common clinic application (max 1000 characters)',
    'clinic_overview': 'Enter clinic overview (max 1000 characters)',
    'potential_benefits': 'Enter potential benefits (max 1000 characters)',
    'why_clinic_use': 'Enter why clinic use (max 1000 characters)',
    'mg': 'Enter MG value (numbers only)',
    'ml': 'Enter ML value (numbers only)',
    'quantity': 'Enter quantity (numbers only)',
    'floor_price': 'Enter floor price (numbers only)',
    'price': 'Enter price (numbers only)',
    'min_quantity': 'Enter minimum quantity (numbers only)',
    'max_quantity': 'Enter maximum quantity (numbers only)',
    'price_per_unit': 'Enter price per unit (numbers only)'
  };

  return placeholders[fieldName] || '';
};

/**
 * Validate product name field
 * @param {string} name - Product name to validate
 * @returns {boolean} True if valid product name
 */
export const isValidProductName = (name) => {
  if (!name) return false;
  const trimmedName = name.trim();

  // Check character limit (50 characters max)
  if (trimmedName.length > 50) return false;

  // Check for blocked HTML characters
  if (!blockHTMLTags(trimmedName)) return false;

  // Allow letters, numbers, spaces, hyphens, apostrophes, underscores, and common special characters
  // Allowed: + * / | & % ( ) [ ] { } = ! ? : ; , .
  const nameRegex = /^[a-zA-Z0-9\s\-_'"+*/|&%()[\]{}=!?:;,.]+$/;
  return nameRegex.test(trimmedName);
};

/**
 * Validate product SKU field
 * @param {string} sku - Product SKU to validate
 * @returns {boolean} True if valid SKU
 */
export const isValidProductSKU = (sku) => {
  if (!sku) return false;
  const trimmedSKU = sku.trim();

  // Check character limit (50 characters max)
  if (trimmedSKU.length > 50) return false;

  // Check for blocked HTML characters
  if (!blockHTMLTags(trimmedSKU)) return false;

  // Allow letters, numbers, hyphens, underscores
  const skuRegex = /^[a-zA-Z0-9\-_]+$/;
  return skuRegex.test(trimmedSKU);
};

/**
 * Validate clinical information fields
 * @param {string} text - Clinical text to validate
 * @param {number} maxLength - Maximum character limit (500 or 1000)
 * @returns {boolean} True if valid clinical text
 */
export const isValidClinicalText = (text, maxLength = 1000) => {
  if (!text) return true; // Allow empty clinical fields
  const trimmedText = text.trim();

  // Check character limit
  if (trimmedText.length > maxLength) return false;

  // Check for blocked HTML characters
  if (!blockHTMLTags(trimmedText)) return false;

  // Allow alphanumeric, punctuation, and common symbols except < > @
  // This allows a wide range of characters for medical/scientific notation including #
  const clinicalRegex = /^[^<>@]+$/;
  return clinicalRegex.test(trimmedText);
};

/**
 * Validate numeric fields (MG, ML, quantity, prices)
 * @param {string} value - Numeric value to validate
 * @returns {boolean} True if valid numeric value
 */
export const isValidNumericValue = (value) => {
  if (!value) return false;
  const trimmedValue = value.trim();

  // Check character limit (10 characters max)
  if (trimmedValue.length > 10) return false;

  // Check for blocked HTML characters
  if (!blockHTMLTags(trimmedValue)) return false;

  // Allow numbers and decimal points only
  const numericRegex = /^[0-9.]+$/;
  return numericRegex.test(trimmedValue);
};

/**
 * Validate numeric range for quantities and prices
 * @param {string} value - Value to validate
 * @param {number} min - Minimum value
 * @param {number} max - Maximum value
 * @returns {boolean} True if valid numeric range
 */
export const isValidNumericRange = (value, min = 0, max = 999999) => {
  if (!isValidNumericValue(value)) return false;

  const numValue = parseFloat(value);
  return numValue >= min && numValue <= max;
};

/**
 * Validate NPIN (National Provider Identifier)
 * @param {string} npin - NPIN to validate
 * @returns {boolean} True if valid NPIN
 */
export const isValidNPIN = (npin) => {
  if (!npin) return false;
  const trimmedNPIN = npin.trim();

  // Check character limit (20 characters max)
  if (trimmedNPIN.length > 20) return false;

  // Check for blocked HTML characters
  if (!blockHTMLTags(trimmedNPIN)) return false;

  // Allow numbers only (no spaces, no special characters)
  const npinRegex = /^[0-9]+$/;
  return npinRegex.test(trimmedNPIN);
};

/**
 * Validate EIN (Employer Identification Number)
 * @param {string} ein - EIN to validate
 * @returns {boolean} True if valid EIN
 */
export const isValidEIN = (ein) => {
  if (!ein) return false;
  const trimmedEIN = ein.trim();

  // Check character limit (10 characters max)
  if (trimmedEIN.length > 10) return false;

  // Check for blocked HTML characters
  if (!blockHTMLTags(trimmedEIN)) return false;

  // Allow numbers only (no spaces, no special characters)
  const einRegex = /^[0-9]+$/;
  return einRegex.test(trimmedEIN);
};

/**
 * Validate date of birth and ensure age >= 18
 * @param {string} dateOfBirth - Date of birth to validate
 * @returns {boolean} True if valid date and age >= 18
 */
export const isValidDateOfBirth = (dateOfBirth) => {
  if (!dateOfBirth) return false;
  const trimmedDOB = dateOfBirth.trim();

  // Check for blocked HTML characters
  if (!blockHTMLTags(trimmedDOB)) return false;

  // Parse the date - handle multiple formats (MM/DD/YYYY or YYYY-MM-DD)
  let parsedDate;

  // Try MM/DD/YYYY format first
  const mmddyyyyRegex = /^(\d{2})\/(\d{2})\/(\d{4})$/;
  const mmddyyyyMatch = trimmedDOB.match(mmddyyyyRegex);
  if (mmddyyyyMatch) {
    parsedDate = new Date(parseInt(mmddyyyyMatch[3]), parseInt(mmddyyyyMatch[1]) - 1, parseInt(mmddyyyyMatch[2]));
  } else {
    // Try YYYY-MM-DD format (from date input)
    const yyyymmddRegex = /^(\d{4})-(\d{2})-(\d{2})$/;
    const yyyymmddMatch = trimmedDOB.match(yyyymmddRegex);
    if (yyyymmddMatch) {
      parsedDate = new Date(parseInt(yyyymmddMatch[1]), parseInt(yyyymmddMatch[2]) - 1, parseInt(yyyymmddMatch[3]));
    } else {
      return false;
    }
  }

  // Check if date is valid
  if (isNaN(parsedDate.getTime())) {
    return false;
  }

  // Check if date is in the future
  const now = new Date();
  if (parsedDate > now) {
    return false;
  }

  // Calculate age and check if >= 18
  const age = now.getFullYear() - parsedDate.getFullYear();
  const monthDiff = now.getMonth() - parsedDate.getMonth();
  if (monthDiff < 0 || (monthDiff === 0 && now.getDate() < parsedDate.getDate())) {
    return age - 1; // Not yet had birthday this year
  }

  return age >= 18;
};

/**
 * Validate group/clinic name
 * @param {string} groupName - Group name to validate
 * @returns {boolean} True if valid group name
 */
export const isValidGroupName = (groupName) => {
  if (!groupName) return false;
  const trimmedName = groupName.trim();

  // Check character limit (50 characters max)
  if (trimmedName.length > 50) return false;

  // Check for blocked HTML characters
  if (!blockHTMLTags(trimmedName)) return false;

  // Allow letters, numbers, spaces, hyphens, apostrophes
  const nameRegex = /^[a-zA-Z0-9\s\-']+$/;
  return nameRegex.test(trimmedName);
};


/**
 * Validate provider name
 * @param {string} providerName - Provider name to validate
 * @returns {boolean} True if valid provider name
 */
export const isValidProviderName = (providerName) => {
  if (!providerName) return false;
  const trimmedName = providerName.trim();

  // Check character limit (100 characters max)
  if (trimmedName.length > 100) return false;

  // Check for blocked HTML characters
  if (!blockHTMLTags(trimmedName)) return false;

  // Allow letters, spaces, hyphens, apostrophes, periods, commas
  const nameRegex = /^[a-zA-Z\s\-'.,]+$/;
  return nameRegex.test(trimmedName);
};

/**
 * Validate company name
 * @param {string} companyName - Company name to validate
 * @returns {boolean} True if valid company name
 */
export const isValidCompanyName = (companyName) => {
  if (!companyName) return false;
  const trimmedName = companyName.trim();

  // Check character limit (100 characters max)
  if (trimmedName.length > 100) return false;

  // Check for blocked HTML characters
  if (!blockHTMLTags(trimmedName)) return false;

  // Allow alphanumeric, spaces, hyphens, apostrophes, periods, commas, ampersands
  const nameRegex = /^[a-zA-Z0-9\s\-'.,&]+$/;
  return nameRegex.test(trimmedName);
};

/**
 * Validate NPI type selection
 * @param {string} npiType - NPI type to validate
 * @returns {boolean} True if valid NPI type
 */
export const isValidNPIType = (npiType) => {
  if (!npiType) return false;
  const trimmedType = npiType.trim();

  // Check for blocked HTML characters
  if (!blockHTMLTags(trimmedType)) return false;

  // Valid NPI types
  const validTypes = ['Individual Provider', 'Organization/Group'];
  return validTypes.includes(trimmedType);
};

/**
 * Validate category SKU field (alphanumeric only, no spaces)
 * @param {string} sku - Category SKU to validate
 * @returns {boolean} True if valid category SKU
 */
export const isValidCategorySKU = (sku) => {
  if (!sku) return true; // Allow empty SKU
  const trimmedSKU = sku.trim();

  // Check character limit (20 characters max)
  if (trimmedSKU.length > 20) return false;

  // Check for blocked HTML characters
  if (!blockHTMLTags(trimmedSKU)) return false;

  // Allow only letters and numbers (no spaces, no special characters)
  const skuRegex = /^[a-zA-Z0-9]+$/;
  return skuRegex.test(trimmedSKU);
};

// ============================================
// ENHANCED EMAIL VALIDATION (RFC 5322 COMPLIANT)
// ============================================

/**
 * Get detailed email validation error message
 * Provides real-time feedback for email input
 * Prevents invalid formats like .com.com, consecutive dots, etc.
 * 
 * @param {string} email - Email to validate
 * @returns {string|null} Error message or null if valid
 */
export const getEmailValidationError = (email) => {
  if (!email || email.trim() === '') {
    return 'Email is required';
  }

  const trimmedEmail = email.trim();

  // Character limit
  if (trimmedEmail.length > 100) {
    return 'Email must be less than 100 characters';
  }

  // Block HTML tags
  if (!blockHTMLTags(trimmedEmail)) {
    return 'Email contains invalid characters (< or >)';
  }

  // Must contain @
  if (!trimmedEmail.includes('@')) {
    return 'Email must contain @ symbol';
  }

  // Split into local and domain
  const parts = trimmedEmail.split('@');
  if (parts.length !== 2) {
    return 'Email must have exactly one @ symbol';
  }

  const [local, domain] = parts;

  // Validate local part (before @)
  if (!local) {
    return 'Email must have a username before @';
  }
  if (local.length > 64) {
    return 'Username part is too long (max 64 characters)';
  }
  if (local.startsWith('.')) {
    return 'Email cannot start with a dot';
  }
  if (local.endsWith('.')) {
    return 'Email cannot have a dot before @';
  }
  if (/\.\./.test(local)) {
    return 'Email cannot have consecutive dots';
  }
  if (!/^[a-zA-Z0-9._%+-]+$/.test(local)) {
    return 'Email contains invalid characters before @';
  }

  // Validate domain part (after @)
  if (!domain) {
    return 'Email must have a domain after @';
  }
  if (domain.length > 253) {
    return 'Domain part is too long';
  }
  if (domain.startsWith('.')) {
    return 'Domain cannot start with a dot';
  }
  if (domain.endsWith('.')) {
    return 'Domain cannot end with a dot';
  }
  if (/\.\./.test(domain)) {
    return 'Domain cannot have consecutive dots';
  }

  // Must have at least one dot in domain
  if (!domain.includes('.')) {
    return 'Email must have a valid domain (e.g., .com, .net)';
  }

  // Validate TLD
  const domainParts = domain.split('.');
  const tld = domainParts[domainParts.length - 1];

  if (tld.length < 2) {
    return 'Domain extension must be at least 2 characters';
  }
  if (!/^[a-zA-Z]+$/.test(tld)) {
    return 'Domain extension must contain only letters';
  }

  // Check for repeated TLD (e.g., .com.com, .net.net, .org.org)
  // Common TLDs to check for repetition
  const commonTLDs = ['com', 'net', 'org', 'edu', 'gov', 'mil', 'int', 'co', 'io', 'ai', 'app'];
  const tldLower = tld.toLowerCase();

  // Count how many times the TLD appears in domain parts
  if (commonTLDs.includes(tldLower)) {
    const tldCount = domainParts.filter(part => part.toLowerCase() === tldLower).length;
    if (tldCount > 1) {
      return `Invalid domain format (repeated .${tldLower})`;
    }
  }

  // Also check if second-to-last part is a common TLD (catches cases like domain.com.net)
  if (domainParts.length >= 2) {
    const secondToLast = domainParts[domainParts.length - 2].toLowerCase();
    if (commonTLDs.includes(secondToLast) && secondToLast !== 'co') {
      // 'co' is allowed as it's used in domains like .co.uk
      return 'Invalid domain format (multiple extensions detected)';
    }
  }

  // Validate each domain part
  for (const part of domainParts) {
    if (!part) {
      return 'Domain has empty parts';
    }
    if (part.length > 63) {
      return 'Domain part is too long';
    }
    if (!/^[a-zA-Z0-9-]+$/.test(part)) {
      return 'Domain contains invalid characters';
    }
    if (part.startsWith('-') || part.endsWith('-')) {
      return 'Domain parts cannot start or end with hyphen';
    }
  }

  return null; // No error - email is valid
};

/**
 * Enhanced email validation with RFC 5322 compliance
 * Prevents invalid formats like .com.com, consecutive dots, etc.
 * 
 * @param {string} email - Email to validate
 * @returns {boolean} True if valid email format
 */
export const isValidEmailEnhanced = (email) => {
  // Use the detailed validation function
  const error = getEmailValidationError(email);
  return error === null;
};

/**
 * Get admin product field validation rules
 * @param {string} fieldName - Name of the field
 * @returns {Object} Validation rules for the field
 */
export const getAdminProductValidation = (fieldName) => {
  const validations = {
    'name': {
      validator: isValidProductName,
      maxLength: 50,
      keyboardValidator: (value) => /^[a-zA-Z0-9\s\-_'"+*/|&%()[\]{}=!?:;,.]*$/.test(value),
      errorMessage: 'Product name must be 1-50 characters (most special characters allowed except < >)'
    },
    'product_sku': {
      validator: isValidProductSKU,
      maxLength: 50,
      keyboardValidator: (value) => /^[a-zA-Z0-9\-_]*$/.test(value),
      errorMessage: 'SKU must be 1-50 characters (letters, numbers, hyphens, underscores only)'
    },
    'category_sku': {
      validator: isValidCategorySKU,
      maxLength: 20,
      keyboardValidator: (value) => /^[a-zA-Z0-9]*$/.test(value),
      errorMessage: 'Category SKU must be 1-20 characters (letters and numbers only, no spaces or special characters)'
    },
    'description': {
      validator: (value) => isValidClinicalText(value, 500),
      maxLength: 500,
      keyboardValidator: (value) => /^[^<>@]*$/.test(value),
      errorMessage: 'Description must be 1-500 characters (< > @ not allowed)'
    },
    'mechanism_physiologic_application': {
      validator: (value) => isValidClinicalText(value, 1000),
      maxLength: 1000,
      keyboardValidator: (value) => /^[^<>@]*$/.test(value),
      errorMessage: 'Mechanism Physiologic Application must be 1-1000 characters (< > @ not allowed)'
    },
    'common_clinic_application': {
      validator: (value) => isValidClinicalText(value, 1000),
      maxLength: 1000,
      keyboardValidator: (value) => /^[^<>@]*$/.test(value),
      errorMessage: 'Common Clinic Application must be 1-1000 characters (< > @ not allowed)'
    },
    'clinic_overview': {
      validator: (value) => isValidClinicalText(value, 1000),
      maxLength: 1000,
      keyboardValidator: (value) => /^[^<>@]*$/.test(value),
      errorMessage: 'Clinic Overview must be 1-1000 characters (< > @ not allowed)'
    },
    'potential_benefits': {
      validator: (value) => isValidClinicalText(value, 1000),
      maxLength: 1000,
      keyboardValidator: (value) => /^[^<>@]*$/.test(value),
      errorMessage: 'Potential Benefits be 1-1000 characters (< > @ not allowed)'
    },
    'why_clinic_use': {
      validator: (value) => isValidClinicalText(value, 1000),
      maxLength: 1000,
      keyboardValidator: (value) => /^[^<>@]*$/.test(value),
      errorMessage: 'Why Clinicians Use This must be 1-1000 characters (< > @ not allowed)'
    },
    'mg': {
      validator: (value) => isValidNumericRange(value, 0.1, 10000),
      maxLength: 10,
      keyboardValidator: (value) => /^[0-9.]*$/.test(value),
      errorMessage: 'MG value must be a positive number (0.1-10000)'
    },
    'ml': {
      validator: (value) => isValidNumericRange(value, 0.1, 10000),
      maxLength: 10,
      keyboardValidator: (value) => /^[0-9.]*$/.test(value),
      errorMessage: 'ML value must be a positive number (0.1-10000)'
    },
    'quantity': {
      validator: (value) => isValidNumericRange(value, 1, 999999),
      maxLength: 10,
      keyboardValidator: (value) => /^[0-9]*$/.test(value),
      errorMessage: 'Quantity must be a positive number (1-999999)'
    },
    'floor_price': {
      validator: (value) => isValidNumericRange(value, 0.01, 999999),
      maxLength: 10,
      keyboardValidator: (value) => /^[0-9.]*$/.test(value),
      errorMessage: 'Floor price must be a positive number (0.01-999999)'
    },
    'price': {
      validator: (value) => isValidNumericRange(value, 0.01, 999999),
      maxLength: 10,
      keyboardValidator: (value) => /^[0-9.]*$/.test(value),
      errorMessage: 'Price must be a positive number (0.01-999999)'
    },
    'min_quantity': {
      validator: (value) => isValidNumericRange(value, 1, 999999),
      maxLength: 10,
      keyboardValidator: (value) => /^[0-9]*$/.test(value),
      errorMessage: 'Min quantity must be a positive number (1-999999)'
    },
    'max_quantity': {
      validator: (value) => isValidNumericRange(value, 1, 999999),
      maxLength: 10,
      keyboardValidator: (value) => /^[0-9]*$/.test(value),
      errorMessage: 'Max quantity must be a positive number (1-999999)'
    },
    'price_per_unit': {
      validator: (value) => isValidNumericRange(value, 0.01, 999999),
      maxLength: 10,
      keyboardValidator: (value) => /^[0-9.]*$/.test(value),
      errorMessage: 'Price per unit must be a positive number (0.01-999999)'
    }
  };

  return validations[fieldName] || {
    validator: () => true,
    maxLength: 255,
    keyboardValidator: () => true,
    errorMessage: 'Invalid input'
  };
};

/**
 * Format phone number to USA format
 * Converts input to (XXX) XXX-XXXX format
 * @param {string} phone - Phone number input
 * @returns {string} Formatted phone number
 */
export const formatPhoneNumber = (phone) => {
  if (!phone) return '';

  // Remove all non-digit characters
  const cleaned = phone.replace(/\D/g, '');

  // Handle country code +1
  let digits = cleaned;
  if (digits.startsWith('1') && digits.length === 11) {
    digits = digits.substring(1);
  }

  // Format as (XXX) XXX-XXXX
  if (digits.length <= 3) {
    return digits;
  } else if (digits.length <= 6) {
    return `(${digits.slice(0, 3)}) ${digits.slice(3)}`;
  } else {
    return `(${digits.slice(0, 3)}) ${digits.slice(3, 6)}-${digits.slice(6, 10)}`;
  }
};

/**
 * Format zip code to USA format
 * Handles 5-digit and ZIP+4 formats
 * @param {string} zipCode - Zip code input
 * @returns {string} Formatted zip code
 */
export const formatZipCode = (zipCode) => {
  if (!zipCode) return '';

  // Remove all non-digit characters
  const cleaned = zipCode.replace(/\D/g, '');

  // Format as XXXXX or XXXXX-XXXX
  if (cleaned.length <= 5) {
    return cleaned;
  } else {
    return `${cleaned.slice(0, 5)}-${cleaned.slice(5, 9)}`;
  }
};

// ============================================
// ERROR MESSAGE GENERATORS
// ============================================

/**
 * Get error message for a specific field
 * @param {string} fieldName - Name of the field
 * @param {string} value - Current value of the field
 * @returns {string} Error message or empty string if valid
 */
export const getFieldError = (fieldName, value) => {
  // Check if required field is empty
  if (!isRequired(value)) {
    return 'This field is required';
  }

  // Field-specific validations with enhanced validation
  switch (fieldName) {
    case 'email':
      const emailError = getEmailValidationError(value);
      if (emailError) {
        return emailError;
      }
      break;

    case 'password':
      if (!isValidPassword(value)) {
        return 'Password must be 8+ characters with uppercase, lowercase, number, and special character';
      }
      break;

    case 'phone':
    case 'phone_number':
      if (!isValidPhoneInput(value)) {
        return 'Please enter a valid phone number (digits, spaces, dashes, parentheses only)';
      }
      break;

    case 'first_name':
    case 'last_name':
    case 'name':
    case 'sur_name':
      if (!isValidName(value)) {
        return 'Please enter a valid name (letters, spaces, hyphens, apostrophes only, max 50 characters)';
      }
      break;

    case 'street':
    case 'address_line1':
    case 'billing_address_line1':
    case 'delivery_address_line1':
      if (!isValidAddress(value)) {
        return 'Please enter a valid address (alphanumeric, spaces, hyphens, apostrophes, commas, periods, hash only, max 100 characters)';
      }
      break;

    case 'zip_code':
    case 'billing_postcode':
    case 'delivery_postcode':
      if (!isValidZipCodeEnhanced(value)) {
        return 'Please enter a valid zip code (e.g., 12345 or 12345-6789, max 10 characters)';
      }
      break;

    case 'state':
    case 'billing_state':
    case 'delivery_state':
      if (!isValidStateEnhanced(value)) {
        return 'Please enter a valid state (e.g., CA or California, max 50 characters)';
      }
      break;

    case 'city':
    case 'billing_city':
    case 'delivery_city':
      if (!isValidCityEnhanced(value)) {
        return 'Please enter a valid city name (letters, spaces, hyphens, apostrophes only, max 50 characters)';
      }
      break;
    case 'npin':
      if (!isValidNPIN(value)) {
        return 'Please enter a valid NPIN (numbers only, max 20 characters)';
      }
      break;
    case 'personal_npin':
      if (!isValidNPIN(value)) {
        return 'Please enter a valid Individual NPIN (numbers only, max 20 characters)';
      }
      break;
    case 'ein':
      if (!isValidEIN(value)) {
        return 'Please enter a valid EIN (9 digits only)';
      }
      break;
    case 'date_of_birth':
      if (!isValidDateOfBirth(value)) {
        return 'You must be at least 18 years old';
      }
      break;
    case 'group':
      if (!isValidGroupName(value)) {
        return 'Please enter a valid group name (letters, spaces, hyphens, max 50 characters)';
      }
      break;
    case 'fulfillment':
      if (!value || value.trim() === '') {
        return 'Fulfillment method is required';
      }
      break;
    default:
      break;
  }

  return '';
};

// ============================================
// FORM VALIDATORS
// ============================================

/**
 * Validate login form
 * @param {Object} formData - Login form data
 * @param {string} formData.email - Email address
 * @param {string} formData.password - Password
 * @returns {Object} { isValid: boolean, errors: Object }
 */
export const validateLoginForm = (formData) => {
  const errors = {};
  let isValid = true;

  // Email validation
  if (!formData.email?.trim()) {
    errors.email = 'Email is required';
    isValid = false;
  } else if (!isValidEmail(formData.email)) {
    errors.email = 'Please enter a valid email address';
    isValid = false;
  }
  //password
  // Password validation
  if (!formData.password) {
    errors.password = 'Password is required';
    isValid = false;
  }

  return { isValid, errors };
};

/**
 * Validate signup form (Sales Agent)
 * @param {Object} formData - Signup form data
 * @param {boolean} agreeToTerms - Terms agreement checkbox
 * @returns {Object} { isValid: boolean, errors: Object }
 */
export const validateSignupForm = (formData, agreeToTerms) => {
  const errors = {};
  let isValid = true;

  // Required fields (all except address line 2)
  const requiredFields = [
    'first_name',
    'last_name',
    'email',
    'phone',
    'street',
    'city',
    'state',
    'password',
  ];

  // Check all required fields
  requiredFields.forEach((field) => {
    if (!formData[field]?.trim()) {
      errors[field] = 'This field is required';
      isValid = false;
    }
  });

  // Email validation
  if (formData.email && !isValidEmail(formData.email)) {
    errors.email = 'Please enter a valid email address';
    isValid = false;
  }

  // Password validation
  if (formData.password && !isValidPassword(formData.password)) {
    errors.password =
      'Password must be 8+ characters with uppercase, lowercase, number, and special character';
    isValid = false;
  }

  // Phone validation - handled by react-phone-input-2 library
  // No additional validation needed as the library provides proper formatting and validation

  // Terms agreement
  if (!agreeToTerms) {
    errors.terms = 'You must agree to the terms and conditions';
    isValid = false;
  }

  return { isValid, errors };
};

/**
 * Get password strength level
 * @param {string} password - Password to check
 * @returns {Object} { level: string, percentage: number, message: string }
 */
export const getPasswordStrength = (password) => {
  if (!password) {
    return { level: 'none', percentage: 0, message: 'Enter a password' };
  }

  let strength = 0;
  const checks = {
    length: password.length >= 8,
    uppercase: /[A-Z]/.test(password),
    lowercase: /[a-z]/.test(password),
    number: /[0-9]/.test(password),
    special: /[!@#$%^&*(),.?":{}|<>]/.test(password),
  };

  // Count passed checks
  Object.values(checks).forEach((passed) => {
    if (passed) strength++;
  });

  // Determine strength level
  if (strength <= 2) {
    return { level: 'weak', percentage: 33, message: 'Weak password' };
  } else if (strength === 3 || strength === 4) {
    return { level: 'medium', percentage: 66, message: 'Medium strength' };
  } else {
    return { level: 'strong', percentage: 100, message: 'Strong password' };
  }
};

/**
 * Validate USA zip code format
 * Accepts 5-digit or 9-digit (ZIP+4) format
 * Examples: 12345, 12345-6789
 * @param {string} zipCode - Zip code to validate
 * @returns {boolean} True if valid zip code format
 */
export const isValidZipCode = (zipCode) => {
  if (!zipCode) return false;

  const trimmedZipCode = zipCode.trim();

  // Check character limit (10 characters max)
  if (trimmedZipCode.length > 10) return false;

  // Check for blocked HTML characters
  if (!blockHTMLTags(trimmedZipCode)) return false;

  // USA zip code: 5 digits or 5+4 format
  const zipCodeRegex = /^\d{5}(-\d{4})?$/;
  return zipCodeRegex.test(trimmedZipCode);
};

/**
 * Validate postcode/zip code format
 * @param {string} postcode - Postcode to validate
 * @returns {boolean} True if valid postcode format
 */
export const isValidPostcode = (postcode) => {
  if (!postcode) return false;
  // For USA, use enhanced zip code validation
  return isValidZipCodeEnhanced(postcode);
};

/**
 * Validate checkout form
 * @param {Object} formData - Checkout form data
 * @returns {Object} { isValid: boolean, errors: Object }
 */
export const validateCheckoutForm = (formData) => {
  const errors = {};
  let isValid = true;

  // Personal Information
  if (!formData.name?.trim()) {
    errors.name = 'Name is required';
    isValid = false;
  }

  if (!formData.sur_name?.trim()) {
    errors.sur_name = 'last name is required';
    isValid = false;
  }

  if (!formData.email?.trim()) {
    errors.email = 'Email is required';
    isValid = false;
  } else if (!isValidEmail(formData.email)) {
    errors.email = 'Please enter a valid email address';
    isValid = false;
  }

  // Phone validation - handled by react-phone-input-2 library
  // The library provides proper formatting and validation, so we only check if value exists
  if (!formData.phone_number?.trim()) {
    errors.phone_number = 'Phone number is required';
    isValid = false;
  }
  // Note: Additional phone format validation is handled by the react-phone-input-2 library

  // Billing Information
  if (!formData.billing_country?.trim()) {
    errors.billing_country = 'Billing country is required';
    isValid = false;
  }

  if (!formData.billing_city?.trim()) {
    errors.billing_city = 'Billing city is required';
    isValid = false;
  }

  if (!formData.billing_state?.trim()) {
    errors.billing_state = 'Billing state/province is required';
    isValid = false;
  }

  if (!formData.billing_postcode?.trim()) {
    errors.billing_postcode = 'Billing postcode is required';
    isValid = false;
  } else if (!isValidPostcode(formData.billing_postcode)) {
    errors.billing_postcode = 'Please enter a valid postcode';
    isValid = false;
  }

  if (!formData.billing_address_line1?.trim()) {
    errors.billing_address_line1 = 'Billing address is required';
    isValid = false;
  }

  // Delivery Information (only if not same as billing)
  if (!formData.sameAsBilling) {
    if (!formData.delivery_country?.trim()) {
      errors.delivery_country = 'Delivery country is required';
      isValid = false;
    }

    if (!formData.delivery_city?.trim()) {
      errors.delivery_city = 'Delivery city is required';
      isValid = false;
    }

    if (!formData.delivery_state?.trim()) {
      errors.delivery_state = 'Delivery state/province is required';
      isValid = false;
    }

    if (!formData.delivery_postcode?.trim()) {
      errors.delivery_postcode = 'Delivery postcode is required';
      isValid = false;
    } else if (!isValidPostcode(formData.delivery_postcode)) {
      errors.delivery_postcode = 'Please enter a valid postcode';
      isValid = false;
    }

    if (!formData.delivery_address_line1?.trim()) {
      errors.delivery_address_line1 = 'Delivery address is required';
      isValid = false;
    }
  }

  return { isValid, errors };
};

/**
 * Validate credit card number using Luhn algorithm
 * @param {string} cardNumber - Card number to validate
 * @returns {boolean} True if valid card number
 */
export const isValidCardNumber = (cardNumber) => {
  if (!cardNumber) return false;

  // Remove spaces and hyphens
  const cleanNumber = cardNumber.replace(/[\s-]/g, '');

  // Check if it's all digits and has valid length (13-19 digits)
  if (!/^\d{13,19}$/.test(cleanNumber)) return false;

  // Luhn algorithm
  let sum = 0;
  let isEven = false;

  for (let i = cleanNumber.length - 1; i >= 0; i--) {
    let digit = parseInt(cleanNumber[i]);

    if (isEven) {
      digit *= 2;
      if (digit > 9) digit -= 9;
    }

    sum += digit;
    isEven = !isEven;
  }

  return sum % 10 === 0;
};

/**
 * Validate expiration date (MM/YY format)
 * @param {string} expirationDate - Expiration date to validate
 * @returns {boolean} True if valid and not expired
 */
export const isValidExpirationDate = (expirationDate) => {
  if (!expirationDate) return false;

  // Check format MM/YY
  const regex = /^(0[1-9]|1[0-2])\/([0-9]{2})$/;
  if (!regex.test(expirationDate)) return false;

  const [month, year] = expirationDate.split('/');
  const expiry = new Date(2000 + parseInt(year), parseInt(month));
  const now = new Date();

  return expiry > now;
};

/**
 * Validate CVV code
 * @param {string} cvv - CVV code to validate
 * @returns {boolean} True if valid CVV (3-4 digits)
 */
export const isValidCVV = (cvv) => {
  if (!cvv) return false;
  return /^[0-9]{3,4}$/.test(cvv);
};

/**
 * Validate payment form
 * @param {Object} formData - Payment form data
 * @param {string} paymentMethod - Payment method ('card' or 'cod')
 * @returns {Object} { isValid: boolean, errors: Object }
 */
export const validatePaymentForm = (formData, paymentMethod) => {
  const errors = {};
  let isValid = true;

  // Only validate card details if payment method is card
  if (paymentMethod === 'card' || paymentMethod === 'payment_with_card') {
    if (!formData.cardNumber?.trim()) {
      errors.cardNumber = 'Card number is required';
      isValid = false;
    } else if (!isValidCardNumber(formData.cardNumber)) {
      errors.cardNumber = 'Please enter a valid card number';
      isValid = false;
    }

    if (!formData.expirationDate?.trim()) {
      errors.expirationDate = 'Expiration date is required';
      isValid = false;
    } else if (!isValidExpirationDate(formData.expirationDate)) {
      errors.expirationDate = 'Please enter a valid expiration date (MM/YY)';
      isValid = false;
    }

    if (!formData.cvv?.trim()) {
      errors.cvv = 'CVV is required';
      isValid = false;
    } else if (!isValidCVV(formData.cvv)) {
      errors.cvv = 'Please enter a valid CVV (3-4 digits)';
      isValid = false;
    }

    if (!formData.cardholderName?.trim()) {
      errors.cardholderName = 'Cardholder name is required';
      isValid = false;
    }
  }

  return { isValid, errors };
};
