"use client"

import React, { useState, useMemo, useEffect, useRef } from 'react';
import { useRouter } from 'next/navigation';
import { useSelector } from 'react-redux';
import Link from 'next/link';
import { selectCartItems, selectSubtotal, selectTotal, selectShippingCost } from '@/store/slices/cartSlice';
import { selectUser } from '@/store/slices/authSlice';
import { selectBehalfMode, selectServiceProvider } from '@/store/slices/behalfSlice';
import { validateCheckoutForm, getKeyboardHandlers, getFieldCharacterLimit, getFieldPlaceholder } from '@/lib/utils/validation';
import toast from 'react-hot-toast';
import PhoneInput from 'react-phone-input-2';
import 'react-phone-input-2/lib/style.css';
import { getStateAndCityPicklist } from '@/data/data';

// Icons
const CheckCircleFilledIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="#10b981" stroke="none">
        <path d="M12 0C5.37 0 0 5.37 0 12s5.37 12 12 12 12-5.37 12-12S18.63 0 12 0zm-2 17l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z" />
    </svg>
);

const CircleIcon = ({ active }) => (
    <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke={active ? "#10b981" : "#e2e8f0"} strokeWidth="4">
        <circle cx="12" cy="12" r="10" />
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

const ChevronDownIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="m6 9 6 6 6-6" />
    </svg>
);

// Badge Icon
const BehalfIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" /><circle cx="9" cy="7" r="4" /><path d="M22 21v-2a4 4 0 0 0-3-3.87" /><path d="M16 3.13a4 4 0 0 1 0 7.75" />
    </svg>
);

const Checkout = () => {
    const router = useRouter();

    // Redux selectors
    const items = useSelector(selectCartItems);
    const subtotal = useSelector(selectSubtotal);
    const shippingCost = useSelector(selectShippingCost);
    const total = useSelector(selectTotal);
    const user = useSelector(selectUser);
    const isBehalfMode = useSelector(selectBehalfMode);
    const serviceProvider = useSelector(selectServiceProvider);

    // State data for dropdown
    const stateAndCityData = useMemo(() => getStateAndCityPicklist(), []);
    const statesList = useMemo(() => Object.keys(stateAndCityData), [stateAndCityData]);

    // Auto-fill logic
    useEffect(() => {
        // Determine source of data: Service Provider (if behalf mode) or User (default)
        const sourceData = (isBehalfMode && serviceProvider) ? serviceProvider : user;
        const sourceAddress = (isBehalfMode && serviceProvider) ? serviceProvider.address : user?.street; // Handle address field differences if any

        if (sourceData) {
            setFormData(prev => ({
                ...prev,
                name: sourceData.first_name || prev.name,
                sur_name: sourceData.last_name || prev.sur_name,
                email: sourceData.email || prev.email,
                phone_number: sourceData.phone || prev.phone_number,
                billing_country: sourceData.country || prev.billing_country,
                billing_city: sourceData.city || prev.billing_city,
                billing_state: sourceData.state || prev.billing_state,
                billing_postcode: sourceData.zip_code || sourceData.zip_code || prev.billing_postcode,
                billing_address_line1: sourceData.street || sourceData.address || prev.billing_address_line1,
                group: sourceData.group || prev.group,
            }));

            // If the source has address info, they might want same as billing by default
            const hasAddress = (sourceData.street || sourceData.address) && sourceData.city;
            if (hasAddress) {
                setSameAsBilling(true);
            }
        }
    }, [user, serviceProvider, isBehalfMode]);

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
        sameAsBilling: false
    });

    // Handle "same as billing" checkbox change
    useEffect(() => {
        if (sameAsBilling) {
            // Copy billing data to delivery fields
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
            // Clear delivery fields when unchecked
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

    // Handle place selection from react-google-places-autocomplete
    const handleAddressSelect = async (place, type) => { // type: 'billing' or 'delivery'
        if (!place) return;

        try {
            const results = await geocodeByAddress(place.label);
            const addressComponents = results[0].address_components;

            let streetNumber = '';
            let route = '';
            let city = '';
            let state = '';
            let country = 'United States';
            let zipCode = '';

            addressComponents.forEach((component) => {
                const types = component.types;
                if (types.includes('street_number')) {
                    streetNumber = component.long_name;
                }
                if (types.includes('route')) {
                    route = component.long_name;
                }
                if (types.includes('locality')) {
                    city = component.long_name;
                }
                if (types.includes('administrative_area_level_1')) {
                    state = component.long_name;
                }
                if (types.includes('country')) {
                    country = component.long_name;
                }
                if (types.includes('postal_code')) {
                    zipCode = component.long_name;
                }
            });

            const prefix = type === 'billing' ? 'billing_' : 'delivery_';

            setFormData((prev) => ({
                ...prev,
                [`${prefix}address_line1`]: `${streetNumber} ${route}`.trim() || place.label.split(',')[0],
                [`${prefix}city`]: city,
                [`${prefix}state`]: state,
                [`${prefix}country`]: country || prev[`${prefix}country`],
                [`${prefix}postcode`]: zipCode || prev[`${prefix}postcode`],
            }));

            // Clear errors
            const fieldsToClear = [
                `${prefix}address_line1`,
                `${prefix}city`,
                `${prefix}state`,
                `${prefix}country`,
                `${prefix}postcode`
            ];

            setErrors(prev => {
                const newErrors = { ...prev };
                fieldsToClear.forEach(field => delete newErrors[field]);
                return newErrors;
            });
        } catch (error) {
            console.error('Error fetching address details:', error);
        }
    };

    // Handle input changes
    const handleInputChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({
            ...prev,
            [name]: value
        }));

        // Clear error for this field when user types
        if (errors[name]) {
            setErrors(prev => ({
                ...prev,
                [name]: ''
            }));
        }
    };

    // Handle billing state change
    const handleBillingStateChange = (e) => {
        const selectedState = e.target.value;

        setFormData(prev => ({
            ...prev,
            billing_state: selectedState,
            billing_city: '', // Reset city when state changes
        }));

        // Update cities list based on selected state
        if (selectedState && stateAndCityData[selectedState]) {
            setBillingCitiesList(stateAndCityData[selectedState]);
        } else {
            setBillingCitiesList([]);
        }

        // Clear errors
        if (errors.billing_state) {
            setErrors(prev => ({ ...prev, billing_state: '' }));
        }
        if (errors.billing_city) {
            setErrors(prev => ({ ...prev, billing_city: '' }));
        }
    };

    // Handle billing city change
    const handleBillingCityChange = (e) => {
        const selectedCity = e.target.value;

        setFormData(prev => ({
            ...prev,
            billing_city: selectedCity,
        }));

        if (errors.billing_city) {
            setErrors(prev => ({ ...prev, billing_city: '' }));
        }
    };

    // Handle delivery state change
    const handleDeliveryStateChange = (e) => {
        const selectedState = e.target.value;

        setFormData(prev => ({
            ...prev,
            delivery_state: selectedState,
            delivery_city: '', // Reset city when state changes
        }));

        // Update cities list based on selected state
        if (selectedState && stateAndCityData[selectedState]) {
            setDeliveryCitiesList(stateAndCityData[selectedState]);
        } else {
            setDeliveryCitiesList([]);
        }

        // Clear errors
        if (errors.delivery_state) {
            setErrors(prev => ({ ...prev, delivery_state: '' }));
        }
        if (errors.delivery_city) {
            setErrors(prev => ({ ...prev, delivery_city: '' }));
        }
    };

    // Handle delivery city change
    const handleDeliveryCityChange = (e) => {
        const selectedCity = e.target.value;

        setFormData(prev => ({
            ...prev,
            delivery_city: selectedCity,
        }));

        if (errors.delivery_city) {
            setErrors(prev => ({ ...prev, delivery_city: '' }));
        }
    };

    // Handle form submission
    const handleContinue = (e) => {
        e.preventDefault();

        // Validate form
        const validationData = {
            ...formData,
            sameAsBilling
        };
        const { isValid, errors: validationErrors } = validateCheckoutForm(validationData);

        if (!isValid) {
            setErrors(validationErrors);
            toast.error('Please fix the errors in the form');

            // Scroll to first error
            const firstError = Object.keys(validationErrors)[0];
            const errorElement = document.getElementsByName(firstError)[0];
            errorElement?.scrollIntoView({ behavior: 'smooth', block: 'center' });
            return;
        }

        // If validation passes, save to localStorage and navigate
        const checkoutData = {
            ...formData,
            sameAsBilling
        };

        // If same as billing, copy billing address to delivery
        if (sameAsBilling) {
            checkoutData.delivery_country = formData.billing_country;
            checkoutData.delivery_city = formData.billing_city;
            checkoutData.delivery_state = formData.billing_state;
            checkoutData.delivery_postcode = formData.billing_postcode;
            checkoutData.delivery_address_line1 = formData.billing_address_line1;
            checkoutData.delivery_address_line2 = formData.billing_address_line2 || '';
        }

        localStorage.setItem('checkout_data', JSON.stringify(checkoutData));
        router.push('/cart/checkout/payment');
    };

    // Styling helpers
    const inputClasses = (fieldName) => `w-full bg-white border rounded-md px-4 py-3 text-sm text-gray-900 placeholder-gray-400 focus:outline-none transition-all ${errors[fieldName]
        ? 'border-red-500 focus:border-red-500 focus:ring-1 focus:ring-red-500/20'
        : 'border-gray-200 focus:border-cyan-500 focus:ring-1 focus:ring-cyan-500/20'
        }`;
    const labelClasses = "block text-xs font-bold text-gray-900 mb-2";
    const errorClasses = "text-xs text-red-500 mt-1";

    return (
        <section className="w-full bg-[#fcfcfc] min-h-screen pt-32 pb-24 px-4 md:px-8">
            <div className="max-w-[1400px] mx-auto">

                {/* Header & Steps */}
                <div className="mb-12">
                    <h1 className="text-4xl font-medium text-[#0b1120] mb-6">Check Out</h1>
                    <div className="flex items-center gap-8 text-[10px] md:text-xs font-bold tracking-widest uppercase">
                        <div className="flex items-center gap-2 text-green-500">
                            <CheckCircleFilledIcon />
                            <span>Shopping Cart</span>
                        </div>
                        <div className="flex items-center gap-2 text-gray-900">
                            <div className="w-4 h-4 rounded-full border-[3px] border-[#10b981]"></div>
                            <span>Order Details</span>
                        </div>
                        <div className="flex items-center gap-2 text-gray-300">
                            <div className="w-4 h-4 rounded-full border-2 border-gray-200"></div>
                            <span>Payment</span>
                        </div>
                    </div>
                </div>

                <div className="flex flex-col lg:flex-row gap-12 lg:gap-16 items-start">

                    {/* LEFT COLUMN: Forms */}
                    <div className="flex-1 w-full space-y-8">

                        {/* Personal Information */}
                        <div className="bg-white p-8 rounded-xl border border-gray-100 shadow-sm">
                            <h2 className="text-2xl font-medium text-gray-900 mb-8">Personal information</h2>

                            {/* Behalf Mode Badge */}
                            {isBehalfMode && serviceProvider && (
                                <div className="mb-8 p-4 bg-blue-50 border border-blue-100 rounded-lg flex items-start gap-4">
                                    <div className="flex-shrink-0 text-[#0f3460] mt-1">
                                        <BehalfIcon />
                                    </div>
                                    <div>
                                        <p className="text-sm font-bold text-[#0f3460] mb-1">
                                            Ordering on Behalf of Service Provider
                                        </p>
                                        <p className="text-sm text-gray-600">
                                            {serviceProvider.first_name} {serviceProvider.last_name} ({serviceProvider.email})
                                        </p>
                                        <p className="text-xs text-blue-500 mt-2">
                                            Form details have been auto-filled with provider's information.
                                        </p>
                                    </div>
                                </div>
                            )}

                            <div className="space-y-6">
                                <div>
                                    <label className={labelClasses}>First Name</label>
                                    <input
                                        type="text"
                                        name="name"
                                        value={formData.name}
                                        onChange={handleInputChange}
                                        maxLength={getFieldCharacterLimit('name')}
                                        onKeyDown={(e) => {
                                            // Only apply keyboard handlers to non-phone fields
                                            getKeyboardHandlers('name', getFieldCharacterLimit('name')).onKeyDown(e);
                                        }}
                                        onInput={(e) => handleCharacterLimit(e, getFieldCharacterLimit('name'))}
                                        className={inputClasses('name')}
                                    />
                                    {errors.name && <p className={errorClasses}>{errors.name}</p>}
                                </div>
                                <div>
                                    <label className={labelClasses}>Last Name</label>
                                    <input
                                        type="text"
                                        name="sur_name"
                                        value={formData.sur_name}
                                        onChange={handleInputChange}
                                        maxLength={getFieldCharacterLimit('sur_name')}
                                        onKeyDown={(e) => getKeyboardHandlers('sur_name', getFieldCharacterLimit('sur_name')).onKeyDown(e)}
                                        onInput={(e) => handleCharacterLimit(e, getFieldCharacterLimit('sur_name'))}
                                        className={inputClasses('sur_name')}
                                    />
                                    {errors.sur_name && <p className={errorClasses}>{errors.sur_name}</p>}
                                </div>
                                <div>
                                    <label className={labelClasses}>E-mail</label>
                                    <input
                                        type="email"
                                        name="email"
                                        value={formData.email}
                                        onChange={handleInputChange}
                                        maxLength={getFieldCharacterLimit('email')}
                                        onKeyDown={(e) => getKeyboardHandlers('email', getFieldCharacterLimit('email')).onKeyDown(e)}
                                        onInput={(e) => handleCharacterLimit(e, getFieldCharacterLimit('email'))}
                                        className={inputClasses('email')}
                                    />
                                    {errors.email && <p className={errorClasses}>{errors.email}</p>}
                                </div>
                                <div>
                                    <label className={labelClasses}>Mobile phone number</label>
                                    <div className="phone-input-container">
                                        <PhoneInput
                                            country={'us'}
                                            onlyCountries={['us']}
                                            disableDropdown={true}
                                            countryCodeEditable={false}
                                            value={formData.phone_number}
                                            onChange={(value) => {
                                                setFormData(prev => ({ ...prev, phone_number: value }));
                                                if (errors.phone_number) setErrors(prev => ({ ...prev, phone_number: '' }));
                                            }}
                                            inputProps={{
                                                name: 'phone_number',
                                                required: true,
                                                className: `w-full bg-white border rounded-md px-4 py-3 pl-12 text-sm text-gray-900 placeholder-gray-400 focus:outline-none transition-all ${errors.phone_number
                                                    ? 'border-red-500 focus:border-red-500'
                                                    : 'border-gray-200 focus:border-cyan-500'
                                                    }`
                                            }}
                                            containerClass="!w-full"
                                            inputStyle={{ width: '100%', height: '46px' }}
                                            buttonStyle={{ background: 'transparent', border: 'none', left: '8px' }}
                                        />
                                        {errors.phone_number && <p className={errorClasses}>{errors.phone_number}</p>}
                                    </div>
                                </div>
                            </div>

                            <div className="mt-8 bg-[#eef5ff] p-4 rounded-md text-xs text-gray-600 leading-relaxed">
                                We just need your mobile number to pass on order updates and just in case any delivery issues pop up with the courier. Don't worry, we won't send any promotional material.
                            </div>
                        </div>

                        {/* Billing Information */}
                        <div className="bg-white p-8 rounded-xl border border-gray-100 shadow-sm">
                            <h2 className="text-2xl font-medium text-gray-900 mb-8">Billing information</h2>

                            <div className="space-y-6">
                                                 <div>
                                    <label className={labelClasses}>Address (Line #1)</label>
                                    <input
                                        type="text"
                                        name="billing_address_line1"
                                        value={formData.billing_address_line1}
                                        onChange={handleInputChange}
                                        className={inputClasses('billing_address_line1')}
                                    />
                                    {errors.billing_address_line1 && <p className={errorClasses}>{errors.billing_address_line1}</p>}
                                </div>
                                <div>
                                    <label className={labelClasses}>Address (Line #2) (Optional)</label>
                                    <input
                                        type="text"
                                        name="billing_address_line2"
                                        value={formData.billing_address_line2}
                                        onChange={handleInputChange}
                                        className={inputClasses('billing_address_line2')}
                                    />
                                </div>
                                {/* <div>
                                    <label className={labelClasses}>Country:</label>
                                    <div className="relative">
                                        <select
                                            name="billing_country"
                                            value={formData.billing_country}
                                            onChange={handleInputChange}
                                            className={`${inputClasses('billing_country')} appearance-none`}
                                        >
                                            <option value="">Choose country</option>
                                            <option value="United States">United States</option>
                                        </select>
                                        <div className="absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none text-gray-400">
                                            <ChevronDownIcon />
                                        </div>
                                    </div>
                                    {errors.billing_country && <p className={errorClasses}>{errors.billing_country}</p>}
                                </div> */}
                                <div>
                                    <label className={labelClasses}>State:</label>
                                    <div className="relative">
                                        <select
                                            name="billing_state"
                                            value={formData.billing_state}
                                            onChange={handleBillingStateChange}
                                            className={`${inputClasses('billing_state')} appearance-none`}
                                        >
                                            <option value="">Select State...</option>
                                            {statesList.map((state) => (
                                                <option key={state} value={state}>
                                                    {state}
                                                </option>
                                            ))}
                                        </select>
                                        <div className="absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none text-gray-400">
                                            <ChevronDownIcon />
                                        </div>
                                    </div>
                                    {errors.billing_state && <p className={errorClasses}>{errors.billing_state}</p>}
                                </div>
                                <div>
                                    <label className={labelClasses}>City:</label>
                                    <input
                                        type="text"
                                        name="billing_city"
                                        value={formData.billing_city}
                                        onChange={handleInputChange}
                                        maxLength={getFieldCharacterLimit('billing_city')}
                                        className={inputClasses('billing_city')}
                                        placeholder="Enter city name"
                                    />
                                    {errors.billing_city && <p className={errorClasses}>{errors.billing_city}</p>}
                                </div>
               
                                <div>
                                    <label className={labelClasses}>Zip Code:</label>
                                    <input
                                        type="text"
                                        name="billing_postcode"
                                        value={formData.billing_postcode}
                                        onChange={handleInputChange}
                                        className={inputClasses('billing_postcode')}
                                    />
                                    {errors.billing_postcode && <p className={errorClasses}>{errors.billing_postcode}</p>}
                                </div>
                            </div>
                        </div>

                        {/* Delivery Address */}
                        <div className="bg-white p-8 rounded-xl border border-gray-100 shadow-sm">
                            <h2 className="text-2xl font-medium text-gray-900 mb-6">Delivery address</h2>

                            <div className="mb-8 p-4 bg-gray-50 rounded-lg flex items-center gap-3">
                                <input
                                    type="checkbox"
                                    id="sameAsBilling"
                                    checked={sameAsBilling}
                                    onChange={(e) => setSameAsBilling(e.target.checked)}
                                    className="w-5 h-5 rounded border border-gray-300 bg-white cursor-pointer accent-blue-600 focus:ring-blue-500 focus:ring-2"
                                />
                                <label
                                    htmlFor="sameAsBilling"
                                    className="text-sm text-gray-700 cursor-pointer select-none"
                                >
                                    Same as Billing Address.
                                </label>
                            </div>

                            {!sameAsBilling && (
                                <div className="space-y-6 animate-fadeIn">
                                          <div>
                                        <label className={labelClasses}>Address (Line #1)</label>
                                        <input
                                            type="text"
                                            name="delivery_address_line1"
                                            value={formData.delivery_address_line1}
                                            onChange={handleInputChange}
                                            className={inputClasses('delivery_address_line1')}
                                        />
                                        {errors.delivery_address_line1 && <p className={errorClasses}>{errors.delivery_address_line1}</p>}
                                    </div>
                                    <div>
                                        <label className={labelClasses}>Address (Line #2) (Optional)</label>
                                        <input
                                            type="text"
                                            name="delivery_address_line2"
                                            value={formData.delivery_address_line2}
                                            onChange={handleInputChange}
                                            className={inputClasses('delivery_address_line2')}
                                        />
                                    </div>
                                    {/* <div>
                                        <label className={labelClasses}>Country:</label>
                                        <div className="relative">
                                            <select
                                                name="delivery_country"
                                                value={formData.delivery_country}
                                                onChange={handleInputChange}
                                                className={`${inputClasses('delivery_country')} appearance-none`}
                                            >
                                                <option value="">Choose country</option>
                                                <option value="United States">United States</option>
                                            </select>
                                            <div className="absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none text-gray-400">
                                                <ChevronDownIcon />
                                            </div>
                                        </div>
                                        {errors.delivery_country && <p className={errorClasses}>{errors.delivery_country}</p>}
                                    </div> */}
                                    <div>
                                        <label className={labelClasses}>State:</label>
                                        <div className="relative">
                                            <select
                                                name="delivery_state"
                                                value={formData.delivery_state}
                                                onChange={handleDeliveryStateChange}
                                                className={`${inputClasses('delivery_state')} appearance-none`}
                                            >
                                                <option value="">Select State...</option>
                                                {statesList.map((state) => (
                                                    <option key={state} value={state}>
                                                        {state}
                                                    </option>
                                                ))}
                                            </select>
                                            <div className="absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none text-gray-400">
                                                <ChevronDownIcon />
                                            </div>
                                        </div>
                                        {errors.delivery_state && <p className={errorClasses}>{errors.delivery_state}</p>}
                                    </div>
                                    <div>
                                        <label className={labelClasses}>City:</label>
                                        <input
                                            type="text"
                                            name="delivery_city"
                                            value={formData.delivery_city}
                                            onChange={handleInputChange}
                                            maxLength={getFieldCharacterLimit('delivery_city')}
                                            className={inputClasses('delivery_city')}
                                            placeholder="Enter city name"
                                        />
                                        {errors.delivery_city && <p className={errorClasses}>{errors.delivery_city}</p>}
                                    </div>
                              
                                    <div>
                                        <label className={labelClasses}>Zip Code:</label>
                                        <input
                                            type="text"
                                            name="delivery_postcode"
                                            value={formData.delivery_postcode}
                                            onChange={handleInputChange}
                                            className={inputClasses('delivery_postcode')}
                                        />
                                        {errors.delivery_postcode && <p className={errorClasses}>{errors.delivery_postcode}</p>}
                                    </div>
                                </div>
                            )}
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
                                {/* <div className="flex justify-between text-gray-500 text-sm">
                                    <span>Tax Amount</span>
                                    <span className="font-medium text-gray-900">Calculated at next step</span>
                                </div> */}
                            </div>

                            {/* Promo Code */}
                            {/* <div className="mb-8">
                                <label className={labelClasses}>Add Promo Code</label>
                                <div className="flex gap-2">
                                    <input 
                                        type="text" 
                                        className="flex-1 bg-white border border-gray-200 rounded-md px-4 py-3 text-sm focus:outline-none focus:border-gray-400"
                                    />
                                    <button className="bg-[#0f3460] text-white px-6 py-3 rounded-md font-medium text-sm hover:bg-[#0a2342] transition-colors shadow-sm">
                                        Apply
                                    </button>
                                </div>
                            </div> */}

                            <div className="border-t border-gray-100 pt-6 mb-8 flex justify-between items-center">
                                <span className="text-gray-500 text-sm">Total</span>
                                <span className="text-2xl font-bold text-gray-900">${total.toFixed(2)}</span>
                            </div>

                            <button
                                onClick={handleContinue}
                                className="w-full bg-[#0f3460] hover:cursor-pointer text-white py-4 rounded-md font-bold text-sm tracking-widest uppercase hover:bg-[#0a2342] transition-colors shadow-lg shadow-blue-900/10 flex items-center justify-center"
                            >
                                CONTINUE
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

                           <div className="flex items-center max-w-[300px] gap-2">
                                <Link href="/contact-us">
                                <button className="flex-1 bg-white border border-blue-100 rounded-md py-2.5 flex items-center justify-center gap-2 text-[10px] font-bold text-gray-600 hover:text-cyan-600 transition-colors">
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
            </div>
        </section>
    );
};

export default Checkout;