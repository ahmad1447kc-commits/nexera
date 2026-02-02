"use client"
import React from 'react';
import { CardNumberElement, CardExpiryElement, CardCvcElement } from '@stripe/react-stripe-js';

/**
 * Stripe Card Input Component
 * 
 * Uses Stripe's native UI with built-in autofill and card brand detection
 */

const StripeCardInput = () => {
    // Stripe element options - minimal styling to show native Stripe UI
    const elementOptions = {
        style: {
            base: {
                fontSize: '16px',
                color: '#0b1120',
                fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',
                '::placeholder': {
                    color: '#94a3b8',
                },
                iconColor: '#0f3460',
            },
            invalid: {
                color: '#ef4444',
                iconColor: '#ef4444',
            },
        },
    };

    const labelClasses = "block text-xs font-semibold text-gray-700 mb-2 uppercase tracking-wide";

    return (
        <div className="space-y-5">
            {/* Card Number - Stripe shows card brand icon and autofill */}
            <div>
                <label htmlFor="cardNumber" className={labelClasses}>Card Number</label>
                <div className="w-full bg-white border border-gray-200 rounded-lg px-4 py-3.5 focus-within:border-[#0f3460] focus-within:ring-2 focus-within:ring-[#0f3460]/10 transition-all">
                    <CardNumberElement
                        id="cardNumber"
                        options={elementOptions}
                    />
                </div>
            </div>

            {/* Expiry and CVC Row */}
            <div className="grid grid-cols-2 gap-5">
                {/* Card Expiry */}
                <div>
                    <label htmlFor="cardExpiry" className={labelClasses}>Expiration</label>
                    <div className="w-full bg-white border border-gray-200 rounded-lg px-4 py-3.5 focus-within:border-[#0f3460] focus-within:ring-2 focus-within:ring-[#0f3460]/10 transition-all">
                        <CardExpiryElement
                            id="cardExpiry"
                            options={elementOptions}
                        />
                    </div>
                </div>

                {/* Card CVC */}
                <div>
                    <label htmlFor="cardCvc" className={labelClasses}>CVV</label>
                    <div className="w-full bg-white border border-gray-200 rounded-lg px-4 py-3.5 focus-within:border-[#0f3460] focus-within:ring-2 focus-within:ring-[#0f3460]/10 transition-all">
                        <CardCvcElement
                            id="cardCvc"
                            options={elementOptions}
                        />
                    </div>
                </div>
            </div>

            {/* Security Notice */}
            <div className="flex items-center gap-2.5 pt-3">
                <div className="text-gray-400">
                    <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <rect x="3" y="11" width="18" height="11" rx="2" ry="2" />
                        <path d="M7 11V7a5 5 0 0 1 10 0v4" />
                    </svg>
                </div>
                <span className="text-xs text-gray-500">
                    Your payment information is encrypted and secure via Stripe
                </span>
            </div>
        </div>
    );
};

export default StripeCardInput;
