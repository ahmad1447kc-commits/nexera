"use client"
import React, { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useSelector, useDispatch } from 'react-redux';
import toast from 'react-hot-toast';
import { Elements, useStripe, useElements } from '@stripe/react-stripe-js';
import { stripePromise } from '@/lib/stripe/config';
import StripeCardInput from '@/components/payment/StripeCardInput';
import { selectCartItems, selectSubtotal, selectTotal, selectShippingCost, clearCart } from '@/store/slices/cartSlice';
import { selectUser } from '@/store/slices/authSlice';
import { selectBehalfMode, selectServiceProvider, clearBehalfMode } from '@/store/slices/behalfSlice';
import { useCreateOrder, useAuthorizePayment, useAuthorizeOnBehalfPayment } from '@/lib/hooks/useOrder';
import { Check } from 'lucide-react';

// Payment Form Component
const AdminPaymentForm = () => {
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

    const [adminId, setAdminId] = useState(null);

    useEffect(() => {
        const adminUserData = localStorage.getItem('admin_user');
        if (adminUserData) {
            const adminUser = JSON.parse(adminUserData);
            setAdminId(adminUser?.id || adminUser?.user_id);
        }
    }, []);
    console.log(adminId, "id is this ")
    // Order API hooks
    const createOrderMutation = useCreateOrder();
    const authorizePaymentMutation = useAuthorizePayment();
    const authorizeOnBehalfPaymentMutation = useAuthorizeOnBehalfPayment();

    const [checkoutData, setCheckoutData] = useState(null);
    const [isProcessing, setIsProcessing] = useState(false);

    // Load checkout data
    useEffect(() => {
        const data = localStorage.getItem('checkout_data');
        if (data) {
            setCheckoutData(JSON.parse(data));
        } else {
            router.push('/admin/checkout');
        }
    }, [router]);

    const handlePlaceOrder = async () => {
        if (!stripe || !elements) return;
        if (!checkoutData) return;
        if (!user && !adminId) {
            toast.error('User not authenticated');
            return;
        }

        setIsProcessing(true);

        try {
            // Step 1: Create Stripe token
            const { token, error } = await stripe.createToken(elements.getElement('cardNumber'));

            if (error) {
                toast.error(error.message);
                setIsProcessing(false);
                return;
            }

            // Step 2: Transform items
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

            // Admin Logic
            if (isBehalfMode && serviceProvider) {
                orderPayload.admin_id = adminId;
                orderPayload.independent_service_provider_id = serviceProvider.id;
                orderPayload.behalf = true;
            }

            // Step 4: Create order
            const orderResponse = await createOrderMutation.mutateAsync(orderPayload);
            const orderId = orderResponse.data?.id;
            const orderType = orderResponse.order_type; // Expecting 'on_behalf_of_service_provider' or similar

            if (!orderId) throw new Error('Failed to get order ID');

            // Step 5: Authorize
            const paymentPayload = {
                order_id: orderId,
                payment_method: 'stripe',
                stripe_token: token.id
            };

            // Assuming admin behalf orders use the on-behalf payment endpoint
            // If API treats it like a Sales Agent behalf order, use that.
            if (orderType === "on_behalf_of_service_provider" || orderPayload.behalf) {
                await authorizeOnBehalfPaymentMutation.mutateAsync(paymentPayload);
            } else {
                await authorizePaymentMutation.mutateAsync(paymentPayload);
            }

            // Cleanup & Redirect
            dispatch(clearCart());
            dispatch(clearBehalfMode()); // Important!
            localStorage.removeItem('checkout_data');

            // Redirect to admin orders or generic success page?
            // Generic success page is /order-success. It might show "Continue Shopping" button link to /shop.
            // Better to standard success page, but maybe custom msg?
            router.push('/admin/order-successfull');

        } catch (error) {
            console.error('Payment error:', error);
            const msg = error?.response?.data?.message || error?.message || 'Payment failed';
            toast.error(msg);
        } finally {
            setIsProcessing(false);
        }
    };

    return (
        <section className="w-full bg-[#f6f7f9] min-h-screen px-4 md:px-8 py-8">
            <div className="max-w-[1400px] mx-auto">
                <h1 className="text-3xl font-bold text-[#0b1120] mb-8">Admin Payment</h1>

                {/* Steps */}
                <div className="flex items-center gap-8 mb-12 text-xs font-bold tracking-widest uppercase">
                    <div className="flex items-center gap-2 text-green-600">
                        <Check size={16} /> <span>Cart</span>
                    </div>
                    <div className="flex items-center gap-2 text-green-600">
                        <Check size={16} /> <span>Details</span>
                    </div>
                    <div className="flex items-center gap-2 text-indigo-600">
                        <div className="w-4 h-4 rounded-full border-2 border-indigo-600"></div> <span>Payment</span>
                    </div>
                </div>

                <div className="flex flex-col lg:flex-row gap-12">
                    {/* Left: Input */}
                    <div className="flex-1">
                        <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden p-6">
                            <div className="mb-6">
                                <h2 className="text-xl font-semibold text-gray-900">Payment Information</h2>
                                <p className="text-sm text-gray-500 mt-1">Enter card details via Stripe</p>
                            </div>
                            <StripeCardInput />
                        </div>
                    </div>

                    {/* Right: Summary */}
                    <div className="w-full lg:w-[400px] flex-shrink-0">
                        <div className="bg-white rounded-xl p-8 border border-gray-100 shadow-sm sticky top-8">
                            <h3 className="text-xl font-bold text-gray-900 mb-6">Order Total</h3>
                            <div className="flex justify-between text-2xl font-bold text-gray-900 mb-6 border-t pt-4">
                                <span>Total</span>
                                <span>${total.toFixed(2)}</span>
                            </div>
                            <button
                                onClick={handlePlaceOrder}
                                disabled={isProcessing}
                                className="w-full bg-[#0f172a] text-white py-4 rounded-lg font-bold text-sm tracking-widest uppercase hover:bg-[#1e293b] transition-colors shadow-lg disabled:opacity-50"
                            >
                                {isProcessing ? 'Processing...' : 'Pay Now'}
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

const AdminPayment = () => {
    return (
        <Elements stripe={stripePromise}>
            <AdminPaymentForm />
        </Elements>
    );
};

export default AdminPayment;
