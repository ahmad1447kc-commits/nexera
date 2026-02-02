"use client";

import React from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import Image from 'next/image';

// --- Icons & Illustrations ---
const SuccessIllustration = ({ className }) => (
    <div className={`relative flex items-center justify-center ${className}`}>
        <svg viewBox="0 0 200 200" className="absolute w-full h-full opacity-20 text-blue-200" fill="currentColor">
            <path d="M44.7,-76.4C58.8,-69.2,71.8,-59.1,79.6,-46.5C87.4,-33.9,90,-18.9,89.1,-4.3C88.2,10.3,83.8,24.5,76.5,37.6C69.2,50.7,59,62.7,46.5,70.8C34,78.9,19.2,83.1,4.2,81.2C-10.8,79.3,-25.9,71.3,-39.7,62.7C-53.5,54.1,-66,44.9,-73.8,32.7C-81.6,20.5,-84.7,5.3,-83.1,-9.5C-81.5,-24.3,-75.2,-38.7,-65.4,-49.6C-55.6,-60.5,-42.3,-67.9,-29.3,-75.7C-16.3,-83.5,-3.6,-91.7,10.2,-87.4C24,-83.1,30.6,-83.6,44.7,-76.4Z" transform="translate(100 100)" />
        </svg>
        <div className="relative z-10">
            <div className="absolute -top-12 left-1/2 -translate-x-1/2 w-28 h-36 bg-white rounded-xl shadow-lg border border-gray-100 p-4">
                <div className="w-8 h-8 bg-gray-100 rounded-md mb-4"></div>
                <div className="space-y-2">
                    <div className="h-2 bg-gray-100 rounded w-full"></div>
                    <div className="h-2 bg-gray-100 rounded w-full"></div>
                    <div className="h-2 bg-gray-100 rounded w-2/3"></div>
                </div>
            </div>
            <div className="relative mt-12">
                <svg width="140" height="90" viewBox="0 0 140 90" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <rect width="140" height="90" rx="12" fill="#0C3C7C" />
                    <path d="M0 12C0 5.37258 5.37258 0 12 0H128C134.627 0 140 5.37258 140 12V45L70 90L0 45V12Z" fill="#0C3C7C" />
                    <path d="M0 90L50 45M140 90L90 45" stroke="white" strokeWidth="2" strokeOpacity="0.2" />
                </svg>
            </div>
            <div className="absolute -top-4 -right-4 w-16 h-16 bg-green-500 rounded-full border-4 border-white shadow-xl flex items-center justify-center">
                <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth="4">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                </svg>
            </div>
        </div>
    </div>
);

// --- Main Component ---
const EmailVerificationSuccess = () => {
    const router = useRouter();
    const searchParams = useSearchParams();

    // Get email and type from URL params
    const email = searchParams.get('email') || 'your email';
    const type = searchParams.get('type') || 'signup'; // 'signup' or 'login'

    const handleReturnHome = () => {
        router.push('/login');
    };

    // Determine heading and content based on type
    const getContent = () => {
        if (type === 'login') {
            return {
                heading: "Thank you for registering with NeXera Bio.",
                imageComponent: (
                    <Image 
                        src="/assets/admin-approval.png" 
                        alt="Admin Approval"
                        width={100}
                        height={100}
                        className="w-48 h-auto"
                        priority
                    />
                ),
                message: "Your account has been received and is currently pending approval. Once your information has been reviewed and approved, you will receive a confirmation email with next steps and portal access within 24 hours."
            };
        }

        // Default to signup flow
        return {
            heading: "Verification Email Sent",
            imageComponent: <SuccessIllustration className="w-64 h-54" />,
            message: "Please check your inbox to verify your email address."
        };
    };

    const content = getContent();

    return (
        <div className="min-h-screen bg-white flex flex-col items-center justify-center selection:bg-blue-100 relative overflow-hidden">
            {/* Subtle Background Accents */}
            <div className="fixed inset-0 pointer-events-none">
                <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[800px] bg-blue-50/40 rounded-full blur-[120px] -translate-y-1/2"></div>
                <div className="absolute bottom-0 right-0 w-[400px] h-[400px] bg-indigo-50/30 rounded-full blur-[100px] translate-x-1/4 translate-y-1/4"></div>
            </div>

            <main className="relative z-10 w-full flex justify-center py-12">
                <div className="w-full max-w-2xl px-6 pt-20 pb-2 text-center flex flex-col items-center animate-in fade-in duration-700">
                    {/* Header Illustration */}
                    <div className="mb-8">
                        {content.imageComponent}
                    </div>

                    {/* Main Heading */}
                    <h1 className="text-4xl font-extrabold text-gray-800 mb-6 tracking-tight">
                        {content.heading}
                    </h1>

                    {/* Message */}
                    <div className="max-w-lg mb-12">
                        <p className="text-lg text-gray-600 leading-relaxed">
                            {content.message}
                        </p>
                    </div>

                    {/* Single Action Button */}
                    <button
                        onClick={handleReturnHome}
                        className="w-full max-w-xs bg-[#0C3C7C] hover:bg-blue-700 text-white font-bold py-5 px-8 rounded-xl text-xl transition-all shadow-xl hover:shadow-blue-200 active:scale-95 flex items-center justify-center space-x-3"
                    >
                        <span>Return to login</span>
                    </button>
                </div>
            </main>

            {/* Minimal Footer */}
            <div className="relative z-10 pb-8 text-gray-300 text-xs font-medium uppercase tracking-widest flex items-center space-x-2">
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                </svg>
                <span>Secure Verification System</span>
            </div>
        </div>
    );
};

export default EmailVerificationSuccess;