"use client";
/**
 * Login Component
 *
 * Handles user authentication for both:
 * - Sales Agents
 * - Service Providers
 *
 * Features:
 * - Form validation
 * - Loading states
 * - Error handling
 * - Admin approval checking
 */

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useLogin } from "@/lib/hooks/useAuth";
import { getFieldError, validateLoginForm } from "@/lib/utils/validation";
import { getAuthToken } from "@/lib/utils/auth";
import Image from "next/image";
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
  showPasswordToggle = false,
}) => {
  const [showPassword, setShowPassword] = useState(false);
  const inputType = showPasswordToggle
    ? showPassword
      ? "text"
      : "password"
    : type;
  const hasError = touched && error;

  return (
    <div className="space-y-1.5">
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
          placeholder={placeholder}
          className={`w-full bg-gray-50 border rounded-lg px-4 py-3.5 text-sm text-gray-900 placeholder-gray-400 focus:outline-none focus:bg-white transition-all duration-300 ${
            hasError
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
// MAIN LOGIN COMPONENT
// ============================================

const Login = () => {
  // Hooks
  const router = useRouter();
  const login = useLogin();

  // Form state
  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });

  // Validation state
  const [errors, setErrors] = useState({});
  const [touched, setTouched] = useState({});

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
   * Handle form submission
   */
  const handleSubmit = (e) => {
    e.preventDefault();

    // Validate form
    const { isValid, errors: validationErrors } = validateLoginForm(formData);

    if (!isValid) {
      setErrors(validationErrors);
      setTouched({ email: true, password: true });
      return;
    }

    // Submit login
    login.mutate(formData);
  };

  // ============================================
  // RENDER
  // ============================================

  return (
    <div className="w-full max-w-lg">
      {/* Header */}
      <Image
        src="/assets/web-logo.png"
        alt="Logo"
        width={200}
        height={200}
        className="py-10"
      />
      <div className="mb-10 text-center lg:text-left">
        <h1 className="text-4xl font-bold text-gray-900 mb-3">Welcome Back</h1>
        <p className="text-gray-500">
          Enter your details to access your account.
        </p>
      </div>

      {/* Form */}
      <form onSubmit={handleSubmit} className="space-y-6">
        {/* Email Field */}
        <InputField
          label="Email Address"
          type="email"
          name="email"
          placeholder="john@example.com"
          value={formData.email}
          onChange={handleChange}
          onBlur={handleBlur}
          error={errors.email}
          touched={touched.email}
        />

        {/* Password Field */}
        <div className="space-y-1.5">
          <div className="flex justify-between items-center">
            <label className="block text-xs font-bold text-gray-700 uppercase tracking-wide ml-1">
              Password
            </label>
            <Link
              href="/forgot-password"
              className="text-xs text-cyan-600 font-medium hover:text-cyan-700"
            >
              Forgot Password?
            </Link>
          </div>
          <InputField
            type="password"
            name="password"
            placeholder="Enter your password"
            value={formData.password}
            onChange={handleChange}
            onBlur={handleBlur}
            error={errors.password}
            touched={touched.password}
            showPasswordToggle={true}
          />
        </div>

        {/* Submit Button */}
        <button
          type="submit"
          disabled={login.isPending}
          className="w-full bg-[#0C3C7C] hover:cursor-pointer text-white rounded-lg py-4 font-bold text-sm tracking-widest uppercase hover:bg-gray-800 transition-all shadow-lg hover:shadow-xl active:scale-[0.99] flex items-center justify-center gap-3 disabled:bg-gray-400 disabled:cursor-not-allowed mt-10"
        >
          {login.isPending ? (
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
              Signing In...
            </>
          ) : (
            <>
              Sign In
              <ArrowRightIcon />
            </>
          )}
        </button>

        {/* Signup Link */}
        <div className="text-center">
          <span className="text-gray-500 text-sm">Don't have an account? </span>
          <Link
            href="/signup"
            className="text-cyan-600 hover:cursor-pointer font-bold text-sm hover:text-cyan-700 hover:underline transition-colors"
          >
            Sign up
          </Link>
        </div>
      </form>
    </div>
  );
};

export default Login;
