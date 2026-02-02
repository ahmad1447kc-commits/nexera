"use client"

import React, { useState, useMemo, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useSelector } from 'react-redux';
import { selectCartItems, selectSubtotal, selectTotal, selectShippingCost } from '@/store/slices/cartSlice';
import { selectUser } from '@/store/slices/authSlice';
import { selectBehalfMode, selectServiceProvider } from '@/store/slices/behalfSlice';
import { validateCheckoutForm, getKeyboardHandlers, getFieldCharacterLimit } from '@/lib/utils/validation';
import toast from 'react-hot-toast';
import PhoneInput from 'react-phone-input-2';
import 'react-phone-input-2/lib/style.css';
import { getStateAndCityPicklist } from '@/data/data';
import { Check, ChevronDown, MessageSquare } from 'lucide-react';

const AdminCheckout = () => {
    const router = useRouter();

    // Redux selectors
    const items = useSelector(selectCartItems);
    const subtotal = useSelector(selectSubtotal);
    const shippingCost = useSelector(selectShippingCost);
    const total = useSelector(selectTotal);
    const user = useSelector(selectUser);
    const isBehalfMode = useSelector(selectBehalfMode);
    const serviceProvider = useSelector(selectServiceProvider);

    // State data
    const stateAndCityData = useMemo(() => getStateAndCityPicklist(), []);
    const statesList = useMemo(() => Object.keys(stateAndCityData), [stateAndCityData]);

    const [sameAsBilling, setSameAsBilling] = useState(false);
    const [errors, setErrors] = useState({});

    // Form state
    const [formData, setFormData] = useState({
        name: '',
        sur_name: '',
        email: '',
        country_code: '+1',
        phone_number: '',
        billing_country: 'United States',
        billing_city: '',
        billing_state: '',
        billing_postcode: '',
        billing_address_line1: '',
        billing_address_line2: '',
        delivery_country: 'United States',
        delivery_city: '',
        delivery_state: '',
        delivery_postcode: '',
        delivery_address_line1: '',
        delivery_address_line2: '',
        group: '',
    });

    // Auto-fill from Service Provider
    useEffect(() => {
        if (serviceProvider) {
            setFormData(prev => ({
                ...prev,
                name: serviceProvider.first_name || '',
                sur_name: serviceProvider.last_name || '',
                email: serviceProvider.email || '',
                phone_number: serviceProvider.phone || '',
                billing_country: serviceProvider.country || 'United States',
                billing_city: serviceProvider.city || '',
                billing_state: serviceProvider.state || '',
                billing_postcode: serviceProvider.zip_code || '',
                billing_address_line1: serviceProvider.street || serviceProvider.address || '',
                group: serviceProvider.group || '',
            }));

            // Assume strict billing=delivery or pre-fill check
            if (serviceProvider.city && (serviceProvider.street || serviceProvider.address)) {
                setSameAsBilling(true);
            }
        }
    }, [serviceProvider]);

    // Handle "same as billing" side-effect
    useEffect(() => {
        if (sameAsBilling) {
            setFormData(prev => ({
                ...prev,
                delivery_country: prev.billing_country,
                delivery_city: prev.billing_city,
                delivery_state: prev.billing_state,
                delivery_postcode: prev.billing_postcode,
                delivery_address_line1: prev.billing_address_line1,
                delivery_address_line2: prev.billing_address_line2 || '',
            }));
        } else {
            // Clear delivery fields when unchecked? Or keep current values?
            // Standard behavior: clear or keep. Keeping is safer but requirement says copy-paste logic.
            // Copy-paste logic clears it.
            setFormData(prev => ({
                ...prev,
                delivery_country: 'United States',
                delivery_city: '',
                delivery_state: '',
                delivery_postcode: '',
                delivery_address_line1: '',
                delivery_address_line2: '',
            }));
        }
    }, [sameAsBilling]);

    // Handlers
    const handleInputChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
        if (errors[name]) setErrors(prev => ({ ...prev, [name]: '' }));
    };

    const handleBillingStateChange = (e) => {
        handleInputChange(e);
        // Reset city ideally
        handleInputChange({ target: { name: 'billing_city', value: '' } });
    };

    const handleDeliveryStateChange = (e) => {
        handleInputChange(e);
        handleInputChange({ target: { name: 'delivery_city', value: '' } });
    };

    const handleContinue = (e) => {
        e.preventDefault();

        // Validation
        const validationData = { ...formData, sameAsBilling };
        const { isValid, errors: validationErrors } = validateCheckoutForm(validationData);

        if (!isValid) {
            setErrors(validationErrors);
            toast.error('Please fix the errors in the form');
            return;
        }

        // Prepare data
        const checkoutData = { ...formData, sameAsBilling };
        if (sameAsBilling) {
            checkoutData.delivery_country = formData.billing_country;
            checkoutData.delivery_city = formData.billing_city;
            checkoutData.delivery_state = formData.billing_state;
            checkoutData.delivery_postcode = formData.billing_postcode;
            checkoutData.delivery_address_line1 = formData.billing_address_line1;
            checkoutData.delivery_address_line2 = formData.billing_address_line2 || '';
        }

        localStorage.setItem('checkout_data', JSON.stringify(checkoutData));
        router.push('/admin/checkout/payment');
    };

    // Styling
    const inputClasses = (name) => `w-full bg-white border rounded-md px-4 py-3 text-sm text-gray-900 focus:outline-none transition-all ${errors[name] ? 'border-red-500 ring-1 ring-red-500/20' : 'border-gray-200 focus:border-indigo-500'}`;
    const labelClasses = "block text-xs font-bold text-gray-900 mb-2";

    if (items.length === 0) {
        // Redirect if empty
        // router.push('/admin/cart'); 
        // return null;
    }

    return (
        <section className="w-full bg-[#fcfcfc] min-h-screen px-4 md:px-8 py-8">
            <div className="max-w-[1400px] mx-auto">

                <h1 className="text-3xl font-bold text-[#0b1120] mb-8">Admin Checkout</h1>

                {/* Steps Config */}
                <div className="flex items-center gap-8 mb-12 text-xs font-bold tracking-widest uppercase">
                    <div className="flex items-center gap-2 text-green-600">
                        <Check size={16} /> <span>Cart</span>
                    </div>
                    <div className="flex items-center gap-2 text-indigo-600">
                        <div className="w-4 h-4 rounded-full border-2 border-indigo-600"></div> <span>Details</span>
                    </div>
                    <div className="flex items-center gap-2 text-gray-300">
                        <div className="w-4 h-4 rounded-full border-2 border-gray-200"></div> <span>Payment</span>
                    </div>
                </div>

                <div className="flex flex-col lg:flex-row gap-12">
                    {/* Left: Forms */}
                    <div className="flex-1 space-y-8">

                        {/* Personal Info */}
                        <div className="bg-white p-8 rounded-xl border border-gray-100 shadow-sm">
                            <h2 className="text-xl font-bold text-gray-900 mb-6">Provider Information</h2>
                            <div className="p-4 bg-indigo-50 border border-indigo-100 rounded-lg mb-6 text-sm text-indigo-900">
                                This order is placed on behalf of <strong>{serviceProvider?.first_name} {serviceProvider?.last_name}</strong>.
                            </div>

                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                <div>
                                    <label className={labelClasses}>First Name</label>
                                    <input type="text" name="name" value={formData.name} onChange={handleInputChange} className={inputClasses('name')} />
                                    {errors.name && <p className="text-xs text-red-500 mt-1">{errors.name}</p>}
                                </div>
                                <div>
                                    <label className={labelClasses}>Last Name</label>
                                    <input type="text" name="sur_name" value={formData.sur_name} onChange={handleInputChange} className={inputClasses('sur_name')} />
                                    {errors.sur_name && <p className="text-xs text-red-500 mt-1">{errors.sur_name}</p>}
                                </div>
                                <div>
                                    <label className={labelClasses}>Email</label>
                                    <input type="email" name="email" value={formData.email} onChange={handleInputChange} className={inputClasses('email')} />
                                    {errors.email && <p className="text-xs text-red-500 mt-1">{errors.email}</p>}
                                </div>
                                <div>
                                    <label className={labelClasses}>Phone</label>
                                    <PhoneInput
                                        country={'us'}
                                        value={formData.phone_number}
                                        onChange={(val) => { setFormData(p => ({ ...p, phone_number: val })); if (errors.phone_number) setErrors(p => ({ ...p, phone_number: '' })); }}
                                        inputClass={`!w-full !h-[46px] !bg-white !border-gray-200 !rounded-md`}
                                        containerClass="!w-full"
                                    />
                                    {errors.phone_number && <p className="text-xs text-red-500 mt-1">{errors.phone_number}</p>}
                                </div>
                            </div>
                        </div>

                        {/* Billing Info */}
                        <div className="bg-white p-8 rounded-xl border border-gray-100 shadow-sm">
                            <h2 className="text-xl font-bold text-gray-900 mb-6">Billing Address</h2>
                            <div className="space-y-6">
                                {/* <div>
                                    <label className={labelClasses}>Country</label>
                                    <select name="billing_country" value={formData.billing_country} onChange={handleInputChange} className={inputClasses('billing_country')}>
                                        <option value="">Select Country</option>
                                        <option value="United States">United States</option>
                                    </select>
                                    {errors.billing_country && <p className="text-xs text-red-500 mt-1">{errors.billing_country}</p>}
                                </div> */}
                                <div className="grid grid-cols-2 gap-6">
                                    <div>
                                        <label className={labelClasses}>Address Line 1</label>
                                        <input type="text" name="billing_address_line1" value={formData.billing_address_line1} onChange={handleInputChange} className={inputClasses('billing_address_line1')} />
                                        {errors.billing_address_line1 && <p className="text-xs text-red-500 mt-1">{errors.billing_address_line1}</p>}
                                    </div>
                                    <div>
                                        <label className={labelClasses}>City</label>
                                        <input type="text" name="billing_city" value={formData.billing_city} onChange={handleInputChange} className={inputClasses('billing_city')} />
                                        {errors.billing_city && <p className="text-xs text-red-500 mt-1">{errors.billing_city}</p>}
                                    </div>
                                    <div>
                                        <label className={labelClasses}>State</label>
                                        <select name="billing_state" value={formData.billing_state} onChange={handleBillingStateChange} className={inputClasses('billing_state')}>
                                            <option value="">Select State</option>
                                            {statesList.map(s => <option key={s} value={s}>{s}</option>)}
                                        </select>
                                        {errors.billing_state && <p className="text-xs text-red-500 mt-1">{errors.billing_state}</p>}
                                    </div>

                                </div>

                                <div>
                                    <label className={labelClasses}>Zip Code</label>
                                    <input type="text" name="billing_postcode" value={formData.billing_postcode} onChange={handleInputChange} className={inputClasses('billing_postcode')} />
                                    {errors.billing_postcode && <p className="text-xs text-red-500 mt-1">{errors.billing_postcode}</p>}
                                </div>
                            </div>
                        </div>

                        {/* Delivery Info */}
                        <div className="bg-white p-8 rounded-xl border border-gray-100 shadow-sm">
                            <h2 className="text-xl font-bold text-gray-900 mb-6">Delivery Address</h2>
                            <div className="mb-6 flex items-center gap-2">
                                <input type="checkbox" id="sameAsBilling" checked={sameAsBilling} onChange={(e) => setSameAsBilling(e.target.checked)} className="w-4 h-4 text-indigo-600 rounded" />
                                <label htmlFor="sameAsBilling" className="text-sm text-gray-700 font-medium cursor-pointer">Same as billing address</label>
                            </div>

                            {!sameAsBilling && (
                                <div className="space-y-6">
                                    <div className="grid grid-cols-2 gap-6">
                                        <div>
                                            <label className={labelClasses}>Address Line 1</label>
                                            <input type="text" name="delivery_address_line1" value={formData.delivery_address_line1} onChange={handleInputChange} className={inputClasses('delivery_address_line1')} />
                                            {errors.delivery_address_line1 && <p className="text-xs text-red-500 mt-1">{errors.delivery_address_line1}</p>}
                                        </div>
                                        <div>
                                            <label className={labelClasses}>City</label>
                                            <input type="text" name="delivery_city" value={formData.delivery_city} onChange={handleInputChange} className={inputClasses('delivery_city')} />
                                            {errors.delivery_city && <p className="text-xs text-red-500 mt-1">{errors.delivery_city}</p>}
                                        </div>
                                        <div>
                                            <label className={labelClasses}>State</label>
                                            <select name="delivery_state" value={formData.delivery_state} onChange={handleDeliveryStateChange} className={inputClasses('delivery_state')}>
                                                <option value="">Select State</option>
                                                {statesList.map(s => <option key={s} value={s}>{s}</option>)}
                                            </select>
                                            {errors.delivery_state && <p className="text-xs text-red-500 mt-1">{errors.delivery_state}</p>}
                                        </div>

                                    </div>

                                    <div>
                                        <label className={labelClasses}>Zip Code</label>
                                        <input type="text" name="delivery_postcode" value={formData.delivery_postcode} onChange={handleInputChange} className={inputClasses('delivery_postcode')} />
                                        {errors.delivery_postcode && <p className="text-xs text-red-500 mt-1">{errors.delivery_postcode}</p>}
                                    </div>
                                </div>
                            )}
                        </div>

                    </div>

                    {/* Right: Summary */}
                    <div className="w-full lg:w-[400px] flex-shrink-0">
                        <div className="bg-white rounded-xl p-8 border border-gray-100 shadow-sm sticky top-8">
                            <h3 className="text-xl font-bold text-gray-900 mb-6">Order Summary</h3>
                            <div className="space-y-3 mb-6">
                                <div className="flex justify-between text-sm text-gray-500">
                                    <span>Items ({items.length})</span>
                                    <span className="font-medium text-gray-900">${subtotal.toFixed(2)}</span>
                                </div>
                                <div className="flex justify-between text-sm text-gray-500">
                                    <span>Delivery</span>
                                    <span className="font-medium text-gray-900">${shippingCost.toFixed(2)}</span>
                                </div>
                                <div className="flex justify-between text-base font-bold text-gray-900 pt-4 border-t border-gray-100">
                                    <span>Total</span>
                                    <span>${total.toFixed(2)}</span>
                                </div>
                            </div>
                            <button onClick={handleContinue} className="w-full bg-[#0f172a] text-white py-4 rounded-lg font-bold text-sm tracking-widest uppercase hover:bg-[#1e293b] transition-colors shadow-lg">
                                Continue
                            </button>
                        </div>
                    </div>
                </div>

            </div>
        </section>
    );
};

export default AdminCheckout;
