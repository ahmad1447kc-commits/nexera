"use client";
/**
 * Reset Password Component
 *
 * Handles password reset with:
 * - New password and confirm password fields
 * - Password visibility toggle
 * - Password strength validation
 * - Loading states
 */

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import Image from "next/image";
import { resetPassword } from "@/lib/api/authApi";
import toast from "react-hot-toast";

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
// PASSWORD INPUT COMPONENT
// ============================================

const PasswordInput = ({ label, value, onChange, error, placeholder }) => {
  const [showPassword, setShowPassword] = useState(false);

  return (
    <div className="space-y-1.5">
      <label className="block text-xs font-bold text-gray-700 uppercase tracking-wide ml-1">
        {label}
      </label>
      <div className="relative group">
        <input
          type={showPassword ? "text" : "password"}
          value={value}
          onChange={onChange}
          placeholder={placeholder}
          className={`w-full bg-gray-50 border rounded-lg px-4 py-3.5 text-sm text-gray-900 placeholder-gray-400 focus:outline-none focus:bg-white transition-all duration-300 ${
            error
              ? "border-red-500 focus:border-red-500 focus:ring-1 focus:ring-red-500/20"
              : "border-gray-200 focus:border-cyan-500 focus:ring-1 focus:ring-cyan-500/20"
          }`}
        />
        <button
          type="button"
          onClick={() => setShowPassword(!showPassword)}
          className="absolute right-3 top-1/2 -translate-y-1/2 p-1 hover:bg-gray-100 rounded-md transition-colors"
        >
          {showPassword ? <EyeOffIcon /> : <EyeIcon />}
        </button>
      </div>
      {error && <p className="text-xs text-red-500 ml-1 mt-1">{error}</p>}
    </div>
  );
};

// ============================================
// MAIN RESET PASSWORD COMPONENT
// ============================================

const ResetPassword = ({ email }) => {
  const router = useRouter();
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [errors, setErrors] = useState({});

  // ============================================
  // VALIDATION
  // ============================================

  const validateForm = () => {
    const newErrors = {};

    if (!newPassword) {
      newErrors.newPassword = "Password is required";
    } else if (newPassword.length < 8) {
      newErrors.newPassword = "Password must be at least 8 characters";
    }

    if (!confirmPassword) {
      newErrors.confirmPassword = "Please confirm your password";
    } else if (newPassword !== confirmPassword) {
      newErrors.confirmPassword = "Passwords do not match";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  // ============================================
  // HANDLERS
  // ============================================

  /**
   * Handle form submission
   */
  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!validateForm()) {
      return;
    }

    setIsLoading(true);

    try {
      await resetPassword(email, newPassword, confirmPassword);
      toast.success("Password reset successfully!");

      // Redirect to login page after short delay
      setTimeout(() => {
        router.push("/login");
      }, 1500);
    } catch (err) {
      const errorMessage =
        err?.error ||
        err?.message ||
        "Failed to reset password. Please try again.";
      toast.error(errorMessage);
      setErrors({ submit: errorMessage });
    } finally {
      setIsLoading(false);
    }
  };

  // ============================================
  // RENDER
  // ============================================

  return (
    <div className="w-full max-w-lg">
      {/* Logo */}
      <Image
        src="/assets/web-logo.png"
        alt="Logo"
        width={200}
        height={200}
        className="py-10"
      />

      {/* Header */}
      <div className="mb-10 text-center lg:text-left">
        <h1 className="text-4xl font-bold text-gray-900 mb-3">
          Set New Password
        </h1>
        <p className="text-gray-500">
          Enter your new password below. Make sure it's strong and secure.
        </p>
      </div>

      {/* Form */}
      <form onSubmit={handleSubmit} className="space-y-6">
        {/* New Password Field */}
        <PasswordInput
          label="New Password"
          value={newPassword}
          onChange={(e) => {
            setNewPassword(e.target.value);
            setErrors({});
          }}
          error={errors.newPassword}
          placeholder="Enter new password"
        />

        {/* Confirm Password Field */}
        <PasswordInput
          label="Confirm Password"
          value={confirmPassword}
          onChange={(e) => {
            setConfirmPassword(e.target.value);
            setErrors({});
          }}
          error={errors.confirmPassword}
          placeholder="Re-enter new password"
        />

        {/* Submit Error */}
        {errors.submit && (
          <p className="text-xs text-red-500 ml-1">{errors.submit}</p>
        )}

        {/* Submit Button */}
        <button
          type="submit"
          disabled={isLoading}
          className="w-full bg-[#0C3C7C] hover:cursor-pointer text-white rounded-lg py-4 font-bold text-sm tracking-widest uppercase hover:bg-gray-800 transition-all shadow-lg hover:shadow-xl active:scale-[0.99] flex items-center justify-center gap-3 disabled:bg-gray-400 disabled:cursor-not-allowed mt-10"
        >
          {isLoading ? (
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
              Resetting Password...
            </>
          ) : (
            <>
              Reset Password
              <ArrowRightIcon />
            </>
          )}
        </button>
      </form>
    </div>
  );
};

export default ResetPassword;
