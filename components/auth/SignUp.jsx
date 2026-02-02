"use client";
/**
 * Signup Component (Sales Agent Registration)
 *
 * Handles sales agent registration with:
 * - Complete form validation
 * - Real-time error feedback
 * - Loading states
 * - Terms agreement
 * - Admin approval messaging
 */

import React, { useState, useEffect, useRef, useMemo } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import Image from "next/image";
import PhoneInput from "react-phone-input-2";
import "react-phone-input-2/lib/style.css";
import { useSignup } from "@/lib/hooks/useAuth";
import {
  getFieldError,
  validateSignupForm,
  getKeyboardHandlers,
  getFieldCharacterLimit,
  getFieldPlaceholder,
} from "@/lib/utils/validation";
import { getAuthToken } from "@/lib/utils/auth";
import { getStateAndCityPicklist } from "@/data/data";

// ============================================
// ICONS
// ============================================

const EyeIcon = () => (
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
    className="text-gray-400"
  >
    <path d="M2 12s3-7 10-7 10 7 10 7-3 7-10 7-10-7-10-7Z" />
    <circle cx="12" cy="12" r="3" />
  </svg>
);

const EyeOffIcon = () => (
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
    className="text-gray-400"
  >
    <path d="M9.88 9.88a3 3 0 1 0 4.24 4.24" />
    <path d="M10.73 5.08A10.43 10.43 0 0 1 12 5c7 0 10 7 10 7a13.16 13.16 0 0 1-1.9 3.23" />
    <path d="M17.73 17.73A10.5 10.5 0 0 1 12 19c-7 0-10-7-10-7a16 16 0 0 1 2.7-3.69" />
    <line x1="2" y1="2" x2="22" y2="22" />
  </svg>
);

const ArrowRightIcon = () => (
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
  >
    <path d="M5 12h14" />
    <path d="m12 5 7 7-7 7" />
  </svg>
);

const CheckIcon = () => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="14"
    height="14"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="3"
    strokeLinecap="round"
    strokeLinejoin="round"
    className="text-white"
  >
    <polyline points="20 6 9 17 4 12" />
  </svg>
);

// ============================================
// INPUT FIELD COMPONENT
// ============================================

const InputField = ({
  label,
  type = "text",
  name,
  value,
  onChange,
  onBlur,
  placeholder,
  error,
  touched,
  fullWidth = true,
  showPasswordToggle = false,
}) => {
  const [showPassword, setShowPassword] = useState(false);
  const inputType = showPasswordToggle
    ? showPassword
      ? "text"
      : "password"
    : type;
  const hasError = touched && error;

  // Get keyboard handlers and field properties
  const maxLength = getFieldCharacterLimit(name);

  // Only apply keyboard handlers to non-phone fields (phone is handled by react-phone-input-2 library)
  const handlers =
    name === "phone_number" ? {} : getKeyboardHandlers(name, maxLength);
  const fieldPlaceholder = getFieldPlaceholder(name) || placeholder;

  return (
    <div className={`space-y-1.5 ${fullWidth ? "col-span-2" : "col-span-1"}`}>
      {label && (
        <label
          htmlFor={name}
          className="block text-xs font-bold text-gray-700 uppercase tracking-wide ml-1"
        >
          {label}
        </label>
      )}
      <div className="relative group">
        <input
          type={inputType}
          id={name}
          name={name}
          value={value}
          onChange={onChange}
          onBlur={onBlur}
          placeholder={fieldPlaceholder}
          maxLength={maxLength}
          {...handlers}
          className={`w-full bg-gray-50 border rounded-lg px-4 py-3.5 text-sm text-gray-900 placeholder-gray-400 focus:outline-none focus:bg-white transition-all duration-300 ${hasError
            ? "border-red-500 focus:border-red-500 focus:ring-1 focus:ring-red-500/20"
            : "border-gray-200 focus:border-cyan-500 focus:ring-1 focus:ring-cyan-500/20"
            }`}
        />
        {showPasswordToggle && (
          <button
            type="button"
            onClick={() => setShowPassword(!showPassword)}
            className="absolute right-3 top-1/2 -translate-y-1/2 p-1 hover:bg-gray-100 rounded-md transition-colors"
          >
            {showPassword ? <EyeOffIcon /> : <EyeIcon />}
          </button>
        )}
      </div>
      {hasError && <p className="text-xs text-red-500 ml-1 mt-1">{error}</p>}
    </div>
  );
};

// ============================================
// MAIN SIGNUP COMPONENT
// ============================================

const SignUp = () => {
  // Hooks
  const router = useRouter();
  const signup = useSignup();

  // State and City data
  const stateAndCityData = useMemo(() => getStateAndCityPicklist(), []);
  const statesList = useMemo(() => Object.keys(stateAndCityData), [stateAndCityData]);
  const [citiesList, setCitiesList] = useState([]);

  // Role state
  const [userRole, setUserRole] = useState("service_provider"); // 'sales_agent' or 'service_provider'

  // Form state
  const [formData, setFormData] = useState({
    first_name: "",
    last_name: "",
    email: "",
    phone: "",
    country: "United States",
    street: "",
    city: "",
    state: "",
    password: "",
    // Service Provider specific fields
    provider_name: "",
    group: "",
    npi_type: "",
    npin: "",
    personal_npin: "",
    ein: "",
    zip_code: "",
    // Distributor specific fields
    company_name: "",
  });

  // Validation state
  const [errors, setErrors] = useState({});
  const [touched, setTouched] = useState({});
  const [agreeToTerms, setAgreeToTerms] = useState(false);

  // ============================================
  // AUTHENTICATION CHECK
  // ============================================

  /**
   * Check if user is already logged in
   * If yes, redirect to account page
   */
  useEffect(() => {
    const token = getAuthToken();
    if (token) {
      router.replace("/account");
    }
  }, [router]);

  // ============================================
  // HANDLERS
  // ============================================

  /**
   * Handle phone change
   */
  const handlePhoneChange = (value) => {
    setFormData((prev) => ({
      ...prev,
      phone: value,
    }));

    if (errors.phone) {
      setErrors((prev) => ({
        ...prev,
        phone: "",
      }));
    }
  };

  /**
   * Handle input change
   */
  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));

    // Clear error when user starts typing
    if (errors[name]) {
      setErrors((prev) => ({
        ...prev,
        [name]: "",
      }));
    }
  };

  /**
   * Handle email change with real-time validation
   */
  const handleEmailChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));

    // Real-time validation for email
    if (value.trim()) {
      const error = getFieldError(name, value);
      setErrors((prev) => ({
        ...prev,
        email: error || "",
      }));
    } else {
      // Clear error if field is empty
      setErrors((prev) => ({
        ...prev,
        email: "",
      }));
    }
  };

  /**
   * Handle input blur - validate field
   */
  const handleBlur = (e) => {
    const { name, value } = e.target;

    setTouched((prev) => ({
      ...prev,
      [name]: true,
    }));

    // Validate field and set error
    const error = getFieldError(name, value);
    if (error) {
      setErrors((prev) => ({
        ...prev,
        [name]: error,
      }));
    }
  };

  /**
   * Handle state selection change - update cities list
   */
  const handleStateChange = (e) => {
    const selectedState = e.target.value;

    setFormData((prev) => ({
      ...prev,
      state: selectedState,
      // city: "", // Reset city when state changes
    }));

    // Update cities list based on selected state
    // if (selectedState && stateAndCityData[selectedState]) {
    //   setCitiesList(stateAndCityData[selectedState]);
    // } else {
    //   setCitiesList([]);
    // }

    // Clear errors
    if (errors.state) {
      setErrors((prev) => ({ ...prev, state: "" }));
    }
    if (errors.city) {
      setErrors((prev) => ({ ...prev, city: "" }));
    }
  };

  /**
   * Handle city selection change
   */
  const handleCityChange = (e) => {
    const selectedCity = e.target.value;

    setFormData((prev) => ({
      ...prev,
      city: selectedCity,
    }));

    if (errors.city) {
      setErrors((prev) => ({ ...prev, city: "" }));
    }
  };

  /**
   * Handle terms checkbox change
   */
  const handleTermsChange = (e) => {
    setAgreeToTerms(e.target.checked);
    if (errors.terms) {
      setErrors((prev) => ({
        ...prev,
        terms: "",
      }));
    }
  };

  /**
   * Validate service provider specific fields
   */
  const validateServiceProviderFields = () => {
    const newErrors = {};

    if (!formData.provider_name.trim())
      newErrors.provider_name = "Provider name is required";
    if (!formData.group.trim())
      newErrors.group = "Clinic/Practice name is required";
    if (!formData.npi_type || formData.npi_type.trim() === "")
      newErrors.npi_type = "NPI type is required";

    // Conditional NPI validation based on type
    if (formData.npi_type === "Individual Provider") {
      if (!formData.personal_npin || formData.personal_npin.trim() === "")
        newErrors.personal_npin = "Individual NPI is required";
    } else if (formData.npi_type === "Organization/Group") {
      if (!formData.npin || formData.npin.trim() === "")
        newErrors.npin = "NPI is required";
    }

    if (!formData.ein || formData.ein.trim() === "")
      newErrors.ein = "EIN is required";
    if (!formData.zip_code.trim())
      newErrors.zip_code = "Zip code is required";

    return newErrors;
  };

  /**
   * Handle form submission
   */
  const handleSubmit = (e) => {
    e.preventDefault();

    // Validate form
    const { isValid, errors: validationErrors } = validateSignupForm(
      formData,
      agreeToTerms,
    );

    // Additional validation for service providers
    let serviceProviderErrors = {};
    if (userRole === "service_provider") {
      serviceProviderErrors = validateServiceProviderFields();
    }

    const allErrors = { ...validationErrors, ...serviceProviderErrors };

    if (!isValid || Object.keys(serviceProviderErrors).length > 0) {
      setErrors(allErrors);

      // Mark all fields as touched
      const allTouched = {};
      Object.keys(formData).forEach((key) => {
        allTouched[key] = true;
      });
      setTouched(allTouched);

      return;
    }

    // Prepare submission data
    const submitData = { ...formData, role: userRole };

    // Remove service provider fields if signing up as sales agent
    if (userRole === "sales_agent") {
      delete submitData.provider_name;
      delete submitData.group;
      delete submitData.npi_type;
      delete submitData.npin;
      delete submitData.personal_npin;
      // delete submitData.ein;
      // delete submitData.zip_code;
    } else {
      // Remove distributor fields if signing up as service provider
      delete submitData.company_name;
    }

    // Submit signup
    signup.mutate(submitData);
  };

  // ============================================
  // RENDER
  // ============================================

  return (
    <div className="w-full bg-white max-w-lg">
      {/* Logo */}
      <Image
        src="/assets/web-logo.png"
        alt="Logo"
        width={200}
        height={200}
        className="py-5"
      />

      {/* Header */}
      <div className="mb-4 text-center lg:text-left">
        <h1 className="text-4xl font-bold text-gray-900 mb-3">
          Create Account
        </h1>
        <p className="text-gray-500">
          Please fill in the details to get started.
        </p>
      </div>

      {/* Role Selection */}
      <div className="mb-8">
        <label className="block text-xs font-bold text-gray-700 uppercase tracking-wide mb-4">
          Account Type
        </label>
        <div className="flex gap-5 flex-start">
          <label className="flex items-start justify-start cursor-pointer">
            <input
              type="radio"
              name="role"
              value="service_provider"
              checked={userRole === "service_provider"}
              onChange={(e) => setUserRole(e.target.value)}
              className="w-4 h-4 text-cyan-600 border-gray-300 focus:ring-cyan-500"
            />
            <span className="ml-3 text-sm font-medium text-gray-900">
              Service Provider
            </span>
          </label>
          <label className="flex items-start cursor-pointer">
            <input
              type="radio"
              name="role"
              value="sales_agent"
              checked={userRole === "sales_agent"}
              onChange={(e) => setUserRole(e.target.value)}
              className="w-4 h-4 text-cyan-600 border-gray-300 focus:ring-cyan-500"
            />
            <span className="ml-3 text-sm font-medium text-gray-900">
              Distributor
            </span>
          </label>

        </div>
      </div>

      {/* Form */}
      <form onSubmit={handleSubmit} className="animate-fadeIn">
        <div className="grid grid-cols-2 gap-x-6 gap-y-6">
          {/* Name Fields */}
          <InputField
            label="First Name *"
            name="first_name"
            placeholder="Jhon"
            fullWidth={false}
            value={formData.first_name}
            onChange={handleChange}
            onBlur={handleBlur}
            error={errors.first_name}
            touched={touched.first_name}
          />
          <InputField
            label="Last Name *"
            name="last_name"
            placeholder="Doe"
            fullWidth={false}
            value={formData.last_name}
            onChange={handleChange}
            onBlur={handleBlur}
            error={errors.last_name}
            touched={touched.last_name}
          />


          {/* Contact Fields */}
          <InputField
            label="Email *"
            type="email"
            name="email"
            placeholder="john@example.com"
            value={formData.email}
            onChange={handleEmailChange}
            onBlur={handleBlur}
            error={errors.email}
            touched={touched.email}
            fullWidth={userRole === "sales_agent"}
          />

          <div className="space-y-1.5 col-span-2 sm:col-span-1">
            <label className="block text-xs font-bold text-gray-700 uppercase tracking-wide ml-1">
              Phone *
            </label>
            <div className="phone-input-container">
              <PhoneInput
                country={"us"}
                onlyCountries={["us"]}
                disableDropdown={true}
                countryCodeEditable={false}
                value={formData.phone}
                onChange={handlePhoneChange}
                onBlur={() =>
                  handleBlur({
                    target: { name: "phone", value: formData.phone },
                  })
                }
                inputProps={{
                  name: "phone_number",
                  required: true,
                  className: `w-full bg-gray-50 border rounded-lg px-4 py-3.5 pl-12 text-sm text-gray-900 placeholder-gray-400 focus:outline-none focus:bg-white transition-all duration-300 ${touched.phone && errors.phone
                    ? "border-red-500"
                    : "border-gray-200"
                    }`,
                }}
                buttonProps={{
                  className: "bg-transparent border-none",
                }}
                containerClass="!w-full"
                inputStyle={{ width: "100%", height: "48px" }}
                buttonStyle={{
                  background: "transparent",
                  border: "none",
                  left: "8px",
                }}
              />
            </div>
            {touched.phone && errors.phone && (
              <p className="text-xs text-red-500 ml-1 mt-1">{errors.phone}</p>
            )}
          </div>
          {userRole === "service_provider" && (
            <div>
              <InputField
                label="Clinic/Practice Name *"
                name="group"
                placeholder="Enter clinic/practice name"
                value={formData.group}
                onChange={handleChange}
                onBlur={handleBlur}
                error={errors.group}
                touched={touched.group}
              />
            </div>



          )}

          {userRole === "service_provider" && (
            <div>



              <InputField
                label="Provider Name *"
                name="provider_name"
                placeholder="Enter provider name"
                value={formData.provider_name}
                onChange={handleChange}
                onBlur={handleBlur}
                error={errors.provider_name}
                touched={touched.provider_name}
              />
            </div>
          )}
          {/* Country Dropdown */}
          {/* <div className="col-span-2 space-y-1.5">
            <label className="block text-xs font-bold text-gray-700 uppercase tracking-wide ml-1">
              Country
            </label>
            <div className="relative">
              <select
                name="country"
                value={formData.country}
                onChange={handleChange}
                className="w-full bg-gray-50 border border-gray-200 rounded-lg px-4 py-3.5 text-sm text-gray-900 focus:outline-none focus:bg-white focus:border-cyan-500 focus:ring-1 focus:ring-cyan-500/20 appearance-none cursor-pointer transition-all"
              >
                <option value="United States">United States</option>
              </select>
              <div className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none text-gray-500">
                <svg
                  width="12"
                  height="12"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="m6 9 6 6 6-6" />
                </svg>
              </div>
            </div>
          </div> */}

          {/* Address Fields */}
          <InputField
            label="Street Address *"
            name="street"
            placeholder="Street 12"
            value={formData.street}
            onChange={handleChange}
            onBlur={handleBlur}
            error={errors.street}
            touched={touched.street}
          />

          {/* City Input Field */}
          <InputField
            label="City *"
            name="city"
            placeholder="Enter city name"
            fullWidth={false}
            value={formData.city}
            onChange={handleChange}
            onBlur={handleBlur}
            error={errors.city}
            touched={touched.city}
          />
          {/* State Dropdown */}
          <div className="col-span-1 space-y-1.5">
            <label className="block text-xs font-bold text-gray-700 uppercase tracking-wide ml-1">
              State *
            </label>
            <div className="relative">
              <select
                name="state"
                value={formData.state}
                onChange={handleStateChange}
                onBlur={handleBlur}
                className={`w-full bg-gray-50 border rounded-lg px-4 py-3.5 text-sm text-gray-900 focus:outline-none focus:bg-white focus:border-cyan-500 focus:ring-1 focus:ring-cyan-500/20 appearance-none cursor-pointer transition-all ${touched.state && errors.state
                  ? "border-red-500"
                  : "border-gray-200"
                  }`}
              >
                <option value="">Select State...</option>
                {statesList.map((state) => (
                  <option key={state} value={state}>
                    {state}
                  </option>
                ))}
              </select>
              <div className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none text-gray-500">
                <svg
                  width="12"
                  height="12"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="m6 9 6 6 6-6" />
                </svg>
              </div>
            </div>
            {touched.state && errors.state && (
              <p className="text-xs text-red-500 ml-1 mt-1">{errors.state}</p>
            )}
          </div>

          <InputField
            label="Zip Code *"
            name="zip_code"
            placeholder="90001"
            fullWidth={false}
            value={formData.zip_code}
            onChange={handleChange}
            onBlur={handleBlur}
            error={errors.zip_code}
            touched={touched.zip_code}
          />




          {/* Zip Code - Distributor Only
          {userRole === "sales_agent" && (
            <InputField
              label="Zip Code"
              name="zip_code"
              placeholder="Enter zip code"
              fullWidth={false}
              value={formData.zip_code}
              onChange={handleChange}
              onBlur={handleBlur}
              error={errors.zip_code}
              touched={touched.zip_code}
            />
          )} */}

          {/* EIN - Distributor Only */}


          {/* Company Name - Distributor Only */}
          {userRole === "sales_agent" && (
            <InputField
              label="Company Name *"
              name="company_name"
              placeholder="Enter company name"
              value={formData.company_name}
              onChange={handleChange}
              onBlur={handleBlur}
              error={errors.company_name}
              touched={touched.company_name}
            />
          )}

          {userRole === "sales_agent" && (
            <InputField
              label="EIN Number *"
              name="ein"
              placeholder="Employer Identification Number"
              fullWidth={false}
              value={formData.ein}
              onChange={handleChange}
              onBlur={handleBlur}
              error={errors.ein}
              touched={touched.ein}
            />
          )}


          {/* Service Provider Professional Fields */}
          {userRole === "service_provider" && (
            <>
              {/* <InputField
                label="Provider Name *"
                name="provider_name"
                placeholder="Enter provider name"
                value={formData.provider_name}
                onChange={handleChange}
                onBlur={handleBlur}
                error={errors.provider_name}
                touched={touched.provider_name}
              /> */}


              {/* NPI Type Dropdown */}
              <div className="col-span-2 space-y-1.5">
                <label className="block text-xs font-bold text-gray-700 uppercase tracking-wide ml-1">
                  NPI Type *
                </label>
                <div className="relative">
                  <select
                    name="npi_type"
                    value={formData.npi_type}
                    onChange={handleChange}
                    onBlur={handleBlur}
                    className={`w-full bg-gray-50 border rounded-lg px-4 py-3.5 text-sm text-gray-900 focus:outline-none focus:bg-white focus:border-cyan-500 focus:ring-1 focus:ring-cyan-500/20 appearance-none cursor-pointer transition-all ${touched.npi_type && errors.npi_type
                      ? "border-red-500"
                      : "border-gray-200"
                      }`}
                  >
                    <option value="">Select NPI type...</option>
                    <option value="Individual Provider">Individual Provider</option>
                    <option value="Organization/Group">Organization/Group</option>
                  </select>
                  <div className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none text-gray-500">
                    <svg
                      width="12"
                      height="12"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <path d="m6 9 6 6 6-6" />
                    </svg>
                  </div>
                </div>
                {touched.npi_type && errors.npi_type && (
                  <p className="text-xs text-red-500 ml-1 mt-1">{errors.npi_type}</p>
                )}
              </div>

              {/* Conditional NPI Fields */}
              {formData.npi_type === "Individual Provider" && (
                <InputField
                  label="Individual NPI *"
                  name="personal_npin"
                  placeholder="Individual NPI"
                  fullWidth={false}
                  value={formData.personal_npin}
                  onChange={handleChange}
                  onBlur={handleBlur}
                  error={errors.personal_npin}
                  touched={touched.personal_npin}
                />
              )}

              {formData.npi_type === "Organization/Group" && (
                <InputField
                  label="Group NPI *"
                  name="npin"
                  placeholder="National Provider Identifier"
                  fullWidth={false}
                  value={formData.npin}
                  onChange={handleChange}
                  onBlur={handleBlur}
                  error={errors.npin}
                  touched={touched.npin}
                />
              )}

              <InputField
                label="EIN *"
                name="ein"
                placeholder="Employer Identification Number"
                fullWidth={false}
                value={formData.ein}
                onChange={handleChange}
                onBlur={handleBlur}
                error={errors.ein}
                touched={touched.ein}
              />


            </>
          )}

          {/* Password Field */}
          <InputField
            label="Password *"
            type="password"
            name="password"
            placeholder="Create a password"
            value={formData.password}
            onChange={handleChange}
            onBlur={handleBlur}
            error={errors.password}
            touched={touched.password}
            showPasswordToggle={true}
          />

          {/* Terms Agreement */}
          <div className="col-span-2 pt-2">
            <label className="flex items-start gap-3 group">
              <div className="relative flex items-center justify-center w-5 h-5 border-2 border-gray-300 rounded bg-white group-hover:border-cyan-500 transition-colors mt-0.5 flex-shrink-0">
                <input
                  type="checkbox"
                  checked={agreeToTerms}
                  onChange={(e) => {
                    setAgreeToTerms(e.target.checked);
                    if (errors.terms) {
                      setErrors((prev) => ({ ...prev, terms: "" }));
                    }
                  }}
                  className="peer sr-only"
                />
                <div className={`w-full h-full flex items-center justify-center rounded transition-all ${agreeToTerms ? 'bg-cyan-600' : ''}`}>
                  {agreeToTerms && (
                    <svg
                      className="w-3 h-3 text-white"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                      strokeWidth="3"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        d="M5 13l4 4L19 7"
                      />
                    </svg>
                  )}
                </div>
              </div>
              <span className="text-sm text-gray-500 leading-snug">
                I agree to the{" "}
                <Link
                  href="/terms"
                  className="text-gray-900 underline hover:text-cyan-600 transition-colors"
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={(e) => e.stopPropagation()}
                >
                  Terms of Service
                </Link>{" "}
                and{" "}
                <Link
                  href="/privacy-policy"
                  className="text-gray-900 underline hover:text-cyan-600 transition-colors"
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={(e) => e.stopPropagation()}
                >
                  Privacy Policy
                </Link>
                .
              </span>
            </label>
            {errors.terms && (
              <p className="text-xs text-red-500 ml-8 mt-1">
                {errors.terms}
              </p>
            )}
          </div>
        </div >

        {/* Submit Button */}
        < button
          type="submit"
          disabled={signup.isPending}
          className="w-full bg-[#0C3C7C] hover:cursor-pointer text-white rounded-lg py-4 font-bold text-sm tracking-widest uppercase hover:bg-gray-800 transition-all shadow-lg hover:shadow-xl active:scale-[0.99] flex items-center justify-center gap-3 disabled:bg-gray-400 disabled:cursor-not-allowed mt-10"
        >
          {
            signup.isPending ? (
              <>
                <svg
                  className="animate-spin h-5 w-5"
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
                Creating Account...
              </>
            ) : (
              <>
                Create Account
                <ArrowRightIcon />
              </>
            )
          }
        </button >

        {/* Login Link */}
        < div className="text-center mt-6" >
          <span className="text-gray-500 text-sm">
            Already have an account?{" "}
          </span>
          <Link
            href="/login"
            className="text-cyan-600 hover:cursor-pointer font-bold text-sm hover:text-cyan-700 hover:underline transition-colors"
          >
            Log in
          </Link>
        </div >
      </form >
    </div >
  );
};

export default SignUp;
