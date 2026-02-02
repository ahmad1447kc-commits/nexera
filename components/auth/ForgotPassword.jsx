"use client";
/**
 * Forgot Password Component
 *
 * Handles password reset request by sending OTP to user's email
 *
 * Features:
 * - Email validation
 * - Loading states
 * - Error handling
 */

import React, { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { forgotPassword } from "@/lib/api/authApi";
import toast from "react-hot-toast";

// ============================================
// ICONS
// ============================================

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

const ArrowLeftIcon = () => (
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
    <line x1="19" y1="12" x2="5" y2="12" />
    <polyline points="12 19 5 12 12 5" />
  </svg>
);

// ============================================
// MAIN FORGOT PASSWORD COMPONENT
// ============================================

const ForgotPassword = ({ onSuccess }) => {
  const [email, setEmail] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");

  // ============================================
  // HANDLERS
  // ============================================

  /**
   * Handle form submission
   */
  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    // Validate email
    if (!email || !email.includes("@")) {
      setError("Please enter a valid email address");
      return;
    }

    setIsLoading(true);

    try {
      await forgotPassword(email);
      toast.success("OTP sent to your email!");

      // Call onSuccess callback with email
      if (onSuccess) {
        onSuccess(email);
      }
    } catch (err) {
      // Handle error from API response
      const errorMessage =
        err?.error || err?.message || "Failed to send OTP. Please try again.";
      setError(errorMessage);
      toast.error(errorMessage);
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
          Forgot Password?
        </h1>
        <p className="text-gray-500">
          Enter your email address and we'll send you an OTP to reset your
          password.
        </p>
      </div>

      {/* Form */}
      <form onSubmit={handleSubmit} className="space-y-6">
        {/* Email Field */}
        <div className="space-y-1.5">
          <label
            htmlFor="email"
            className="block text-xs font-bold text-gray-700 uppercase tracking-wide ml-1"
          >
            Email Address
          </label>
          <input
            type="email"
            id="email"
            value={email}
            onChange={(e) => {
              setEmail(e.target.value);
              setError("");
            }}
            placeholder="john@example.com"
            className={`w-full bg-gray-50 border rounded-lg px-4 py-3.5 text-sm text-gray-900 placeholder-gray-400 focus:outline-none focus:bg-white transition-all duration-300 ${
              error
                ? "border-red-500 focus:border-red-500 focus:ring-1 focus:ring-red-500/20"
                : "border-gray-200 focus:border-cyan-500 focus:ring-1 focus:ring-cyan-500/20"
            }`}
          />
          {error && <p className="text-xs text-red-500 ml-1 mt-1">{error}</p>}
        </div>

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
              Sending OTP...
            </>
          ) : (
            <>
              Send OTP
              <ArrowRightIcon />
            </>
          )}
        </button>

        {/* Back to Login Link */}
        <div className="text-center">
          <Link
            href="/login"
            className="text-cyan-600 hover:cursor-pointer font-bold text-sm hover:text-cyan-700 hover:underline transition-colors inline-flex items-center gap-2"
          >
            <ArrowLeftIcon />
            Back to Login
          </Link>
        </div>
      </form>
    </div>
  );
};

export default ForgotPassword;
