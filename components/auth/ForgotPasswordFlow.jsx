"use client"
/**
 * Forgot Password Flow Container
 *
 * Manages the complete password reset flow:
 * 1. Enter email (ForgotPassword)
 * 2. Verify OTP (VerifyOTP)
 * 3. Set new password (ResetPassword)
 */

import React, { useState } from 'react';
import ForgotPassword from './ForgotPassword';
import VerifyOTP from './VerifyOTP';
import ResetPassword from './ResetPassword';

const ForgotPasswordFlow = () => {
  const [step, setStep] = useState(1); // 1: Email, 2: OTP, 3: Reset Password
  const [email, setEmail] = useState('');

  // Handle successful email submission
  const handleEmailSuccess = (userEmail) => {
    setEmail(userEmail);
    setStep(2);
  };

  // Handle successful OTP verification
  const handleOTPSuccess = (userEmail) => {
    setEmail(userEmail);
    setStep(3);
  };

  // Handle back navigation
  const handleBack = () => {
    setStep((prev) => Math.max(1, prev - 1));
  };

  return (
    <>
      {step === 1 && <ForgotPassword onSuccess={handleEmailSuccess} />}
      {step === 2 && (
        <VerifyOTP email={email} onSuccess={handleOTPSuccess} onBack={handleBack} />
      )}
      {step === 3 && <ResetPassword email={email} />}
    </>
  );
};

export default ForgotPasswordFlow;
