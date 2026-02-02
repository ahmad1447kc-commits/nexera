"use client"
import React, { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { useSelector } from 'react-redux';
import { selectUser } from '@/store/slices/authSlice';

const OrderSuccessPage = () => {
    const router = useRouter();
    const user = useSelector(selectUser);
    const [orderDetails, setOrderDetails] = useState(null);

    useEffect(() => {
        // Check if user came from order placement
        // We could pass order details via query params or state
        const checkoutData = localStorage.getItem('last_order_behalf');
        if (checkoutData) {
            setOrderDetails(JSON.parse(checkoutData));
            // Clean up
            localStorage.removeItem('last_order_behalf');
        }
    }, []);

    const handleContinueShopping = () => {
        router.push('/shop');
    };

    return (
        <section className="w-full bg-[#fcfcfc] min-h-screen pt-32 pb-24 px-4 md:px-8">
            <div className="max-w-[800px] mx-auto">
                <div className="bg-white rounded-2xl p-12 border border-gray-100 shadow-lg text-center">
                    {/* Success Icon */}
                    <div className="mb-8 flex justify-center">
                        <div className="w-24 h-24 bg-green-100 rounded-full flex items-center justify-center">
                            <svg xmlns="http://www.w3.org/2000/svg" width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-green-600">
                                <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/>
                                <polyline points="22 4 12 14.01 9 11.01"/>
                            </svg>
                        </div>
                    </div>

                    {/* Success Message */}
                    <h1 className="text-4xl font-bold text-gray-900 mb-4">
                        Order Placed Successfully!
                    </h1>

                    {orderDetails && orderDetails.behalf && orderDetails.serviceProviderName ? (
                        <p className="text-lg text-gray-600 mb-8">
                            Thank you for placing an order on behalf of{' '}
                            <span className="font-bold text-blue-900">{orderDetails.serviceProviderName}</span>
                        </p>
                    ) : (
                        <p className="text-lg text-gray-600 mb-8">
                            Thank you for your order!
                        </p>
                    )}

                    <div className="bg-blue-50 border border-blue-100 rounded-xl p-6 mb-8 text-left">
                        <div className="flex items-start gap-3">
                            <div className="flex-shrink-0 mt-1">
                                <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-blue-600">
                                    <circle cx="12" cy="12" r="10"/>
                                    <line x1="12" y1="16" x2="12" y2="12"/>
                                    <line x1="12" y1="8" x2="12.01" y2="8"/>
                                </svg>
                            </div>
                            <div className="flex-1">
                                <p className="text-sm text-gray-700 leading-relaxed">
                                    Your order has been successfully placed and is being processed.
                                    You will receive a confirmation email shortly with your order details and tracking information.
                                </p>
                            </div>
                        </div>
                    </div>

                    {/* Order Details */}
                    <div className="mb-8 text-left">
                        <h3 className="text-lg font-bold text-gray-900 mb-4">What's Next?</h3>
                        <ul className="space-y-3">
                            <li className="flex items-center gap-3 text-sm text-gray-700">
                                <div className="w-6 h-6 bg-blue-100 rounded-full flex items-center justify-center flex-shrink-0">
                                    <span className="text-blue-900 font-bold text-xs">1</span>
                                </div>
                                <span>Order confirmation email will be sent to your registered email</span>
                            </li>
                            <li className="flex items-center gap-3 text-sm text-gray-700">
                                <div className="w-6 h-6 bg-blue-100 rounded-full flex items-center justify-center flex-shrink-0">
                                    <span className="text-blue-900 font-bold text-xs">2</span>
                                </div>
                                <span>Our team will process your order within 24-48 hours</span>
                            </li>
                            <li className="flex items-center gap-3 text-sm text-gray-700">
                                <div className="w-6 h-6 bg-blue-100 rounded-full flex items-center justify-center flex-shrink-0">
                                    <span className="text-blue-900 font-bold text-xs">3</span>
                                </div>
                                <span>You can track your order status in the Orders section</span>
                            </li>
                        </ul>
                    </div>

                    {/* Action Buttons */}
                    <div className="flex flex-col sm:flex-row gap-4 justify-center">
                        {/* <button
                            onClick={handleContinueShopping}
                            className="bg-[#0f3460] text-white px-8 py-4 rounded-lg font-bold text-sm tracking-wider uppercase hover:bg-[#0a2342] transition-colors shadow-lg shadow-blue-900/10"
                        >
                            Continue Shopping
                        </button> */}
                        <button
                            onClick={() => router.push('/admin/orders')}
                            className="bg-white border-2 border-[#0f3460] text-[#0f3460] px-8 py-4 rounded-lg font-bold text-sm tracking-wider uppercase hover:bg-[#0f3460] hover:text-white transition-colors"
                        >
                            View Orders
                        </button>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default OrderSuccessPage;
