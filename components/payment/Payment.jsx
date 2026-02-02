"use client"
import React, { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useSelector, useDispatch } from 'react-redux';
import toast from 'react-hot-toast';
import Link from 'next/link';
import { Elements, useStripe, useElements } from '@stripe/react-stripe-js';
import { stripePromise } from '@/lib/stripe/config';
import StripeCardInput from '@/components/payment/StripeCardInput';
import { selectCartItems, selectSubtotal, selectTotal, selectShippingCost, clearCart } from '@/store/slices/cartSlice';
import { selectUser } from '@/store/slices/authSlice';
import { selectBehalfMode, selectServiceProvider, clearBehalfMode } from '@/store/slices/behalfSlice';
import { useCreateOrder, useAuthorizePayment, useAuthorizeOnBehalfPayment } from '@/lib/hooks/useOrder';
// import { useTransactionDetails } from '@/lib/hooks/usePayment'; // DISABLED: Saved cards not supported with Stripe yet
//dfdf
// --- Icons ---

const CheckCircleFilledIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="#10b981" stroke="none">
        <path d="M12 0C5.37 0 0 5.37 0 12s5.37 12 12 12 12-5.37 12-12S18.63 0 12 0zm-2 17l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z" />
    </svg>
);

const MessageIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
    </svg>
);

const PhoneIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
    </svg>
);

const MoreIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="12" cy="12" r="1" />
        <circle cx="19" cy="12" r="1" />
        <circle cx="5" cy="12" r="1" />
    </svg>
);

const LockIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <rect x="3" y="11" width="18" height="11" rx="2" ry="2" />
        <path d="M7 11V7a5 5 0 0 1 10 0v4" />
    </svg>
);

const CardIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <rect x="1" y="4" width="22" height="16" rx="2" ry="2" />
        <line x1="1" y1="10" x2="23" y2="10" />
    </svg>
);

const CalendarIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#94a3b8" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <rect x="3" y="4" width="18" height="18" rx="2" ry="2" />
        <line x1="16" y1="2" x2="16" y2="6" />
        <line x1="8" y1="2" x2="8" y2="6" />
        <line x1="3" y1="10" x2="21" y2="10" />
    </svg>
);
//abcdef
const CvvIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#94a3b8" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <rect x="3" y="11" width="18" height="11" rx="2" ry="2" />
        <path d="M7 11V7a5 5 0 0 1 10 0v4" />
    </svg>
);

// Payment Form Component (wrapped with Stripe Elements)
const PaymentForm = () => {
    const router = useRouter();
    const dispatch = useDispatch();
    const stripe = useStripe();
    const elements = useElements();

    // Redux selectors
    const items = useSelector(selectCartItems);
    const subtotal = useSelector(selectSubtotal);
    const shippingCost = useSelector(selectShippingCost);
    const total = useSelector(selectTotal);
    const user = useSelector(selectUser);
    const isBehalfMode = useSelector(selectBehalfMode);
    const serviceProvider = useSelector(selectServiceProvider);

    // Order API hooks
    const createOrderMutation = useCreateOrder();
    const authorizePaymentMutation = useAuthorizePayment();
    const authorizeOnBehalfPaymentMutation = useAuthorizeOnBehalfPayment();

    // Payment Form State
    const [checkoutData, setCheckoutData] = useState(null);

    // Loading state for sequential API calls
    const [isProcessing, setIsProcessing] = useState(false);

    // DISABLED: Saved cards functionality (Authorize.Net)
    // const getPaymentUserId = () => { ... };
    // const paymentUser = getPaymentUserId();
    // const { data: transactionData, isLoading: isLoadingCards } = useTransactionDetails(...);

    // Load checkout data from localStorage
    useEffect(() => {
        const data = localStorage.getItem('checkout_data');
        if (data) {
            setCheckoutData(JSON.parse(data));
        } else {
            // If no checkout data, redirect back to checkout
            toast.error('Please complete checkout information first');
            router.push('/cart/checkout');
        }
    }, [router]);

    // REMOVED: Card input formatting (handled by Stripe CardElement)

    const handlePlaceOrder = async () => {
        if (!stripe || !elements) {
            toast.error('Stripe is not loaded yet. Please try again.');
            return;
        }

        if (!checkoutData) {
            toast.error('Checkout data not found');
            return;
        }

        if (!user) {
            toast.error('User not authenticated');
            router.push('/login');
            return;
        }

        setIsProcessing(true);

        try {
            // Step 1: Create Stripe token from card element
            const { token, error } = await stripe.createToken(elements.getElement('cardNumber'));

            if (error) {
                toast.error(error.message);
                setIsProcessing(false);
                return;
            }

            if (!token) {
                toast.error('Failed to create payment token');
                setIsProcessing(false);
                return;
            }
            // Step 2: Transform cart items to product_detail format
            const product_detail = items.map(item => ({
                product_id: parseInt(item.productId) || parseInt(item.id),
                strength: item.strength,
                quantity: item.quantity,
                unit_price: String(item.unitPrice || item.price),
                child_sku: item.child_sku || ''
            }));

            // Step 3: Build order payload
            const orderPayload = {
                product_detail,
                name: checkoutData.name,
                sur_name: checkoutData.sur_name,
                email: checkoutData.email,
                country_code: checkoutData.country_code,
                phone_number: checkoutData.phone_number,
                billing_country: checkoutData.billing_country,
                billing_city: checkoutData.billing_city,
                billing_state: checkoutData.billing_state,
                billing_postcode: checkoutData.billing_postcode,
                billing_address_line1: checkoutData.billing_address_line1,
                billing_address_line2: checkoutData.billing_address_line2 || '',
                delivery_country: checkoutData.delivery_country,
                delivery_city: checkoutData.delivery_city,
                delivery_state: checkoutData.delivery_state,
                delivery_postcode: checkoutData.delivery_postcode,
                delivery_address_line1: checkoutData.delivery_address_line1,
                delivery_address_line2: checkoutData.delivery_address_line2 || '',
                clinic_practice: checkoutData.group || '',
                payment_type: 'payment_with_card'
            };

            // Add role and behalf data based on user type and behalf mode
            const userId = user.id || user.user_id;

            if (user.role === 'sales_agent') {
                if (isBehalfMode && serviceProvider) {
                    // Sales agent placing order on behalf of service provider
                    orderPayload.sale_agent_id = userId;
                    orderPayload.sale_agent_role = 'sales_agent';
                    orderPayload.service_provider_id = serviceProvider.id || serviceProvider.provider_id || serviceProvider.user_id;
                    orderPayload.service_provider_role = 'service_provider';
                    orderPayload.behalf = true;
                } else {
                    // Sales agent placing order for themselves
                    orderPayload.sale_agent_id = userId;
                    orderPayload.sale_agent_role = 'sales_agent';
                    orderPayload.behalf = false;
                }
            } else if (user.role === 'service_provider') {
                // Service provider placing order for themselves
                orderPayload.service_provider_id = userId;
                orderPayload.service_provider_role = 'service_provider';
                orderPayload.behalf = false;
            }

            // Step 4: Create order
            const orderResponse = await createOrderMutation.mutateAsync(orderPayload);
            const orderId = orderResponse.data?.id;
            const orderType = orderResponse.order_type;

            if (!orderId) {
                throw new Error('Failed to get order ID from response');
            }

            // Step 5: Authorize payment with Stripe token
            const paymentPayload = {
                order_id: orderId,
                payment_method: 'stripe',
                stripe_token: token.id
            };

            // Check order_type and call appropriate payment endpoint
            if (orderType === "on_behalf_of_service_provider") {
                await authorizeOnBehalfPaymentMutation.mutateAsync(paymentPayload);
                // POST /api/order-on-behalf-authorize-payment/
            } else {
                await authorizePaymentMutation.mutateAsync(paymentPayload);
                // POST /api/order-authorize-payment/
            }

            // Store order behalf info for success page
            if (isBehalfMode && serviceProvider) {
                localStorage.setItem('last_order_behalf', JSON.stringify({
                    behalf: true,
                    serviceProviderName: `${serviceProvider.first_name} ${serviceProvider.last_name}`
                }));
            } else {
                localStorage.setItem('last_order_behalf', JSON.stringify({
                    behalf: false
                }));
            }

            // Clear cart
            dispatch(clearCart());

            // Clear behalf mode
            dispatch(clearBehalfMode());

            // Clear checkout data
            localStorage.removeItem('checkout_data');

            // Navigate to success page
            router.push('/order-success');
        } catch (error) {
            console.error('Payment error:', error);
            const errorMessage = error?.response?.data?.message ||
                error?.message ||
                error?.error ||
                'Payment failed. Please try again.';
            toast.error(errorMessage);
        } finally {
            setIsProcessing(false);
        }
    };

    // REMOVED: Styling helpers (no longer needed with Stripe CardElement)

    // REMOVED: Card brand icons and saved card components (not needed for Stripe integration)

    return (
        <section className="w-full bg-[#f6f7f9] min-h-screen pt-32 pb-24 px-4 md:px-8">
            <div className="max-w-[1400px] mx-auto">

                {/* Header & Steps */}
                <div className="mb-12">
                    <h1 className="text-4xl font-bold text-[#0b1120] mb-6">Check Out</h1>

                    {/* Stepper */}
                    <div className="flex items-center gap-8 text-[10px] md:text-xs font-bold tracking-widest uppercase select-none">

                        {/* Step 1: Shopping Cart */}
                        <div className="flex items-center gap-2 text-green-500">
                            <CheckCircleFilledIcon />
                            <span>Shopping Cart</span>
                        </div>

                        {/* Step 2: Order Details - COMPLETED */}
                        <div
                            className="flex items-center gap-2 text-green-500 cursor-pointer"
                        >
                            <CheckCircleFilledIcon />
                            <span>Order Details</span>
                        </div>

                        {/* Step 3: Payment - ACTIVE */}
                        <div className="flex items-center gap-2 text-gray-900">
                            <div className="w-4 h-4 rounded-full border-[3px] border-[#0f3460]"></div>
                            <span>Payment</span>
                        </div>
                    </div>
                </div>

                <div className="flex flex-col lg:flex-row gap-12 lg:gap-16 items-start">

                    {/* LEFT COLUMN: Payment Form */}
                    <div className="flex-1 w-full space-y-6 animate-fadeIn">

                        {/* Stripe Card Input */}
                        <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
                            <div className="px-6 py-5 border-b border-gray-100 bg-gray-50/50">
                                <h2 className="text-xl font-semibold text-gray-900">Payment Information</h2>
                                <p className="text-sm text-gray-500 mt-1">Enter your card details securely via Stripe</p>
                            </div>

                            <div className="p-6">
                                <StripeCardInput />
                            </div>
                        </div>

                    </div>


                    {/* RIGHT COLUMN: Sticky Sidebar */}
                    <div className="w-full lg:w-[420px] flex-shrink-0 sticky top-32">

                        {/* Order Summary Card */}
                        <div className="bg-white rounded-xl p-8 border border-gray-100 shadow-sm mb-6">
                            <h3 className="text-2xl font-medium text-gray-900 mb-8">Order Summary</h3>

                            <div className="space-y-4 mb-8">
                                <div className="flex justify-between text-gray-500 text-sm">
                                    <span>Items ({items.length})</span>
                                    <span className="text-gray-900 font-medium">${subtotal.toFixed(2)}</span>
                                </div>
                                <div className="flex justify-between text-gray-500 text-sm">
                                    <span>Delivery</span>
                                    <span className="font-medium text-gray-900">$ {shippingCost.toFixed(2)}</span>
                                </div>
                                <div className="flex justify-between text-gray-500 text-sm">
                                    <span>Tax Amount</span>
                                    <span className="font-medium text-gray-900">Included</span>
                                </div>
                            </div>

                            {/* Promo Code */}
                            {/* <div className="mb-8">
                                <label className={labelClasses}>Add Promo Code</label>
                                <div className="flex gap-2">
                                    <input
                                        type="text"
                                        className="flex-1 bg-white border border-gray-200 rounded-lg px-4 py-3 text-sm focus:outline-none focus:border-gray-400"
                                    />
                                    <button className="bg-[#0f3460] text-white px-6 py-3 rounded-lg font-medium text-sm hover:bg-[#0a2342] transition-colors shadow-sm">
                                        Apply
                                    </button>
                                </div>
                            </div> */}

                            <div className="border-t border-gray-100 pt-6 mb-8 flex justify-between items-center">
                                <span className="text-gray-500 text-sm">Total</span>
                                <span className="text-2xl font-bold text-gray-900">${total.toFixed(2)}</span>
                            </div>

                            <button
                                onClick={handlePlaceOrder}
                                disabled={isProcessing}
                                className="w-full bg-[#0f3460] hover:cursor-pointer text-white py-4 rounded-lg font-bold text-sm tracking-widest uppercase hover:bg-[#0a2342] transition-colors shadow-lg shadow-blue-900/10 flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
                            >
                                {isProcessing ? (
                                    <>
                                        <svg className="animate-spin h-5 w-5" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                                            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                                            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                                        </svg>
                                        Processing...
                                    </>
                                ) : (
                                    'PAY NOW'
                                )}
                            </button>
                        </div>

                        {/* Need Help Card */}
                        <div className="bg-[#eef5ff] rounded-xl p-6 border border-blue-50">
                            <div className="flex items-start justify-between mb-4">
                                <h4 className="font-bold text-gray-900 text-sm">Need help?</h4>
                                {/* Avatars */}
                                <div className="flex -space-x-2">
                                    <img className="w-8 h-8 rounded-full border-2 border-white" src="https://images.unsplash.com/photo-1599566150163-29194dcaad36?w=100&h=100&fit=crop" alt="Support" />
                                    <img className="w-8 h-8 rounded-full border-2 border-white" src="https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=100&h=100&fit=crop" alt="Support" />
                                    <div className="w-8 h-8 rounded-full border-2 border-white bg-red-500 flex items-center justify-center">
                                        <div className="w-2 h-2 bg-white rounded-full"></div>
                                    </div>
                                </div>
                            </div>

                            <p className="text-xs text-gray-500 mb-6 leading-relaxed">
                                Our experts will recommend the best fit and walk you through the choices
                            </p>

                            <div className="gap-2">
                                <Link href="/contact-us">
                                    <button className=" bg-white border border-blue-100 rounded-md py-2 px-3 items-center justify-center gap-2 text-[10px] font-bold text-gray-600 hover:text-cyan-600 transition-colors">
                                        <MessageIcon />
                                        Query Now
                                    </button>
                                </Link>

                                {/* <button className="flex-1 bg-white border border-blue-100 rounded-md py-2.5 flex items-center justify-center gap-2 text-[10px] font-bold text-gray-600 hover:text-cyan-600 transition-colors whitespace-nowrap px-2">
                                    <PhoneIcon />
                                    +1 567 267 2778
                                </button> */}
                                {/* <button className="w-10 bg-white border border-blue-100 rounded-md py-2.5 flex items-center justify-center text-gray-600 hover:text-cyan-600 transition-colors">
                                    <MoreIcon />
                                </button> */}
                            </div>
                        </div>

                    </div>


                </div>
            </div >
        </section >
    );
};

const Payment = () => {
    return (
        <Elements stripe={stripePromise}>
            <PaymentForm />
        </Elements>
    );
};

export default Payment;
