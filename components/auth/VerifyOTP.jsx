"use client";
/**
 * Verify OTP Component
 *
 * Handles OTP verification with:
 * - Individual input boxes for each digit
 * - Auto-focus on next input
 * - Resend functionality with 30-second timer
 * - Loading states
 */

import React, { useState, useRef, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { verifyOTP, forgotPassword } from "@/lib/api/authApi";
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
// MAIN VERIFY OTP COMPONENT
// ============================================

const VerifyOTP = ({ email, onSuccess, onBack }) => {
  const [otp, setOtp] = useState(["", "", "", ""]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");
  const [timer, setTimer] = useState(30);
  const [canResend, setCanResend] = useState(false);

  // Refs for OTP inputs
  const inputRefs = useRef([]);

  // ============================================
  // TIMER EFFECT
  // ============================================

  useEffect(() => {
    let interval;

    if (timer > 0) {
      interval = setInterval(() => {
        setTimer((prev) => {
          if (prev <= 1) {
            setCanResend(true);
            return 0;
          }
          return prev - 1;
        });
      }, 1000);
    }

    return () => clearInterval(interval);
  }, [timer]);

  // ============================================
  // HANDLERS
  // ============================================

  /**
   * Handle OTP input change
   */
  const handleChange = (index, value) => {
    // Only allow digits
    if (value && !/^\d$/.test(value)) return;

    const newOtp = [...otp];
    newOtp[index] = value;
    setOtp(newOtp);
    setError("");

    // Auto-focus next input
    if (value && index < 3) {
      inputRefs.current[index + 1]?.focus();
    }
  };

  /**
   * Handle backspace
   */
  const handleKeyDown = (index, e) => {
    if (e.key === "Backspace") {
      if (!otp[index] && index > 0) {
        // Move to previous input if current is empty
        inputRefs.current[index - 1]?.focus();
      } else {
        // Clear current input
        const newOtp = [...otp];
        newOtp[index] = "";
        setOtp(newOtp);
      }
    }
  };

  /**
   * Handle paste
   */
  const handlePaste = (e) => {
    e.preventDefault();
    const pastedData = e.clipboardData.getData("text").slice(0, 4);

    if (/^\d+$/.test(pastedData)) {
      const newOtp = pastedData.split("");
      while (newOtp.length < 4) newOtp.push("");
      setOtp(newOtp.slice(0, 4));

      // Focus last filled input
      const lastIndex = Math.min(pastedData.length - 1, 3);
      inputRefs.current[lastIndex]?.focus();
    }
  };

  /**
   * Handle form submission
   */
  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    const otpCode = otp.join("");

    if (otpCode.length !== 4) {
      setError("Please enter complete OTP");
      return;
    }

    setIsLoading(true);

    try {
      const response = await verifyOTP(email, otpCode);
      toast.success("OTP verified successfully!");

      // Call onSuccess callback with email
      if (onSuccess) {
        onSuccess(email);
      }
    } catch (err) {
      const errorMessage =
        err?.error || err?.message || "Invalid OTP. Please try again.";
      setError(errorMessage);
      toast.error(errorMessage);
    } finally {
      setIsLoading(false);
    }
  };

  /**
   * Handle resend OTP
   */
  const handleResend = async () => {
    if (!canResend) return;

    try {
      await forgotPassword(email);
      toast.success("OTP resent to your email!");

      // Reset timer
      setTimer(30);
      setCanResend(false);

      // Clear OTP inputs
      setOtp(["", "", "", ""]);
      setError("");

      // Focus first input
      inputRefs.current[0]?.focus();
    } catch (err) {
      const errorMessage =
        err?.error || err?.message || "Failed to resend OTP. Please try again.";
      toast.error(errorMessage);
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
        <h1 className="text-4xl font-bold text-gray-900 mb-3">Verify OTP</h1>
        <p className="text-gray-500">
          Enter the 4-digit code sent to{" "}
          <span className="font-semibold text-gray-900">{email}</span>
        </p>
      </div>

      {/* Form */}
      <form onSubmit={handleSubmit} className="space-y-6">
        {/* OTP Input Boxes */}
        <div className="space-y-1.5">
          <label className="block text-xs font-bold text-gray-700 uppercase tracking-wide ml-1">
            OTP Code
          </label>
          <div className="flex gap-3 justify-center lg:justify-start">
            {otp.map((digit, index) => (
              <input
                key={index}
                ref={(el) => (inputRefs.current[index] = el)}
                type="text"
                maxLength={1}
                value={digit}
                onChange={(e) => handleChange(index, e.target.value)}
                onKeyDown={(e) => handleKeyDown(index, e)}
                onPaste={handlePaste}
                className={`w-16 h-16 text-center text-2xl font-bold bg-gray-50 border rounded-lg focus:outline-none focus:bg-white transition-all duration-300 ${
                  error
                    ? "border-red-500 focus:border-red-500 focus:ring-1 focus:ring-red-500/20"
                    : "border-gray-200 focus:border-cyan-500 focus:ring-2 focus:ring-cyan-500/20"
                }`}
                disabled={isLoading}
              />
            ))}
          </div>
          {error && <p className="text-xs text-red-500 ml-1 mt-2">{error}</p>}
        </div>

        {/* Resend OTP */}
        <div className="text-center lg:text-left">
          <p className="text-sm text-gray-500">
            Didn't receive the code?{" "}
            <button
              type="button"
              onClick={handleResend}
              disabled={!canResend}
              className={`font-bold ${
                canResend
                  ? "text-cyan-600 hover:text-cyan-700 hover:underline cursor-pointer"
                  : "text-gray-400 cursor-not-allowed"
              } transition-colors`}
            >
              Resend {!canResend && `(${timer}s)`}
            </button>
          </p>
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
              Verifying...
            </>
          ) : (
            <>
              Verify OTP
              <ArrowRightIcon />
            </>
          )}
        </button>

        {/* Back Button */}
        <div className="text-center">
          <button
            type="button"
            onClick={onBack}
            className="text-cyan-600 hover:cursor-pointer font-bold text-sm hover:text-cyan-700 hover:underline transition-colors inline-flex items-center gap-2"
          >
            <ArrowLeftIcon />
            Back
          </button>
        </div>
      </form>
    </div>
  );
};

export default VerifyOTP;
