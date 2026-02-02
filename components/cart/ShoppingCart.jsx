"use client"
import React, { useState } from 'react';
import Link from 'next/link';
import { useDispatch, useSelector } from 'react-redux';
import { useRouter } from 'next/navigation';
import {
    removeFromCart,
    updateQuantity,
    selectCartItems,
    selectSubtotal,
    selectTotalItems,
    selectShippingCost,
    selectRemainingForFreeShipping,
    selectShippingProgress,
    selectHasFreeShipping,
    selectTotal,
} from '@/store/slices/cartSlice';
import { selectBehalfMode, selectServiceProvider } from '@/store/slices/behalfSlice';
import EditBehalfModal from './EditBehalfModal';
import Image from 'next/image';

// Icons
const TrashIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-gray-400 hover:text-red-500 transition-colors">
        <path d="M3 6h18" />
        <path d="M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6" />
        <path d="M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2" />
    </svg>
);

const ChevronDownIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-gray-500">
        <path d="m6 9 6 6 6-6" />
    </svg>
);

// Empty Cart SVG Illustration (Approximation of the line art in screenshot)



const ShoppingCart = () => {
    const dispatch = useDispatch();
    const router = useRouter();
    const [editBehalfModalOpen, setEditBehalfModalOpen] = useState(false);

    // Redux selectors
    const items = useSelector(selectCartItems);
    const subtotal = useSelector(selectSubtotal);
    const totalItems = useSelector(selectTotalItems);
    const shippingCost = useSelector(selectShippingCost);
    const remainingForFreeShipping = useSelector(selectRemainingForFreeShipping);
    const progressPercent = useSelector(selectShippingProgress);
    const hasFreeShipping = useSelector(selectHasFreeShipping);
    const total = useSelector(selectTotal);

    // Behalf mode selectors
    const isBehalfMode = useSelector(selectBehalfMode);
    const serviceProvider = useSelector(selectServiceProvider);

    // Get current user to check role
    const currentUser = typeof window !== 'undefined' ? JSON.parse(localStorage.getItem('auth_user') || 'null') : null;
    const isSalesAgent = currentUser?.role === 'sales_agent';

    // Handlers
    const handleRemoveItem = (itemId) => {
        dispatch(removeFromCart(itemId));
    };

    const handleQuantityChange = (itemId, quantity) => {
        dispatch(updateQuantity({ itemId, quantity }));
    };

    const handleContinueShopping = () => {
        router.push('/shop');
    };

    const handleProceedToCheckout = () => {
        if (isSalesAgent && !isBehalfMode) {
            setEditBehalfModalOpen(true);
            return;
        }
        router.push('/cart/checkout');
    };

    if (items.length === 0) {
        return (
            <div className="min-h-[80vh] w-full bg-white flex flex-col pt-32 pb-20 px-4">
                <div className="max-w-[1400px] mx-auto w-full">
                    <h1 className="text-4xl font-bold text-[#0b1120] mb-12">Shopping Cart</h1>

                    <div className="w-full bg-white border border-gray-100 rounded-2xl p-16 flex flex-col items-center justify-center text-center shadow-sm">
                        <div className="mb-8 transform scale-125">
                            <Image src="/assets/empty-cart.png" alt="Empty Cart Illustration" width={200} height={200} />
                        </div>
                        <h2 className="text-3xl font-bold text-gray-900 mb-4">Your Cart is empty.</h2>
                        <p className="text-gray-500 max-w-md mb-10">
                            You don't have any products in the cart yet. You will find a lot of interesting products on our Shop page.
                        </p>
                        <button
                            onClick={handleContinueShopping}
                            className="bg-black text-white px-8 py-4 rounded-lg font-bold text-sm tracking-widest uppercase hover:bg-gray-800 transition-colors shadow-lg"
                        >
                            Continue Shopping
                        </button>
                    </div>
                </div>
            </div>
        )
    }

    return (
        <section className="w-full bg-[#fcfcfc] min-h-screen pt-32 pb-20 px-4 md:px-8">
            <div className="max-w-[1400px] mx-auto">
                <h1 className="text-4xl font-bold text-[#0b1120] mb-10">Shopping Cart</h1>

                {/* Behalf Mode Tag */}
                {isBehalfMode && serviceProvider && (
                    <div className="bg-blue-50 border border-blue-200 rounded-xl p-6 mb-8 flex items-center justify-between">
                        <div className="flex items-center gap-4">
                            <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center">
                                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-blue-600">
                                    <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
                                    <circle cx="9" cy="7" r="4" />
                                    <path d="M22 21v-2a4 4 0 0 0-3-3.87" />
                                    <path d="M16 3.13a4 4 0 0 1 0 7.75" />
                                </svg>
                            </div>
                            <div>
                                <p className="text-sm font-medium text-blue-900">Placing order for</p>
                                <p className="text-lg font-bold text-blue-900">
                                    {serviceProvider.first_name} {serviceProvider.last_name}
                                </p>
                            </div>
                        </div>
                        <button
                            onClick={() => setEditBehalfModalOpen(true)}
                            className="bg-white border hover:cursor-pointer border-blue-300 text-blue-900 px-5 py-2.5 rounded-lg font-medium text-sm hover:bg-blue-50 transition-colors"
                        >
                            Edit
                        </button>
                    </div>
                )}

                {/* Free Shipping Progress Bar */}
                {/* <div className="bg-white rounded-xl p-8 mb-8 border border-gray-100 shadow-sm flex flex-col md:flex-row items-center gap-8">
                    <div className="flex-1 w-full">
                        <div className="flex justify-between items-end mb-3">
                            <div className="relative w-full h-3 bg-gray-100 rounded-full overflow-hidden">
                                <div 
                                    className="absolute top-0 left-0 h-full bg-[#10b981] rounded-full transition-all duration-1000 ease-out"
                                    style={{ width: `${progressPercent}%` }}
                                />
                            </div>
                         
                             {remainingForFreeShipping <= 0 && (
                                <span className="ml-4 bg-[#10b981] text-white text-[10px] font-bold px-2 py-1 rounded uppercase tracking-wider whitespace-nowrap">
                                    Free Shipping Unlocked
                                </span>
                             )}
                        </div>
                        <p className="text-right text-sm text-gray-500">
                            {remainingForFreeShipping > 0 ? (
                                <>Add <span className="font-bold text-gray-900">${remainingForFreeShipping.toFixed(2)}</span> more to get Free Shipping</>
                            ) : (
                                <span className="text-[#10b981] font-bold">You have Free Shipping!</span>
                            )}
                        </p>
                    </div>
                    
                    <button
                        onClick={handleContinueShopping}
                        className="bg-[#0f3460] text-white px-6 py-3 rounded-lg font-medium text-sm hover:bg-[#0a2342] transition-colors whitespace-nowrap shadow-md shadow-blue-900/10"
                    >
                        Add More Products
                    </button>
                </div> */}

                <div className="flex flex-col lg:flex-row gap-8">

                    {/* Cart Items List */}
                    <div className="flex-1 flex flex-col gap-4">
                        {items.map((item) => {
                            const unitPrice = item.unitPrice || item.price; // Support both old and new format
                            const itemTotal = unitPrice * item.quantity;
                            const maxQuantity = item.maxQuantity || 999;

                            return (
                                <div key={item.id} className="bg-white p-6 rounded-xl border border-gray-100 flex flex-col sm:flex-row gap-6 items-start sm:items-center shadow-sm">
                                    {/* Image */}
                                    <div className="w-24 h-24 bg-[#f9f9f9] rounded-lg flex-shrink-0 flex items-center justify-center p-2">
                                        <img src={item.image} alt={item.name} className="w-full h-full object-contain mix-blend-multiply" />
                                    </div>

                                    {/* Details */}
                                    <div className="flex-1 space-y-1">
                                        <h3 className="text-xl font-medium text-gray-900">{item.name}</h3>
                                        <p className="text-xs text-gray-400">SKU: {item.sku}</p>
                                        {item.child_sku && (
                                            <p className="text-xs text-gray-400">Variant SKU: {item.child_sku}</p>
                                        )}
                                        <p className="text-sm text-gray-500 mt-1">Strength: {item.strength}</p>
                                        <p className="text-xs text-green-500 mt-2 font-medium flex items-center gap-1">
                                            Available - {item.stockStatus}
                                        </p>
                                    </div>

                                    {/* Controls */}
                                    <div className="flex flex-row sm:flex-col md:flex-row items-center gap-6 sm:ml-auto w-full sm:w-auto justify-between">
                                        {/* Quantity Counter */}
                                        <div className="flex items-center hover:cursor-pointer border border-gray-200 rounded-lg">
                                            <button
                                                onClick={() => handleQuantityChange(item.id, item.quantity - 1)}
                                                disabled={item.quantity <= 1}
                                                className="px-3 py-2 text-gray-600 hover:text-gray-900 disabled:text-gray-300 disabled:cursor-not-allowed transition-colors"
                                            >
                                                −
                                            </button>
                                            <span className="px-4 py-2 text-sm font-medium text-gray-900 min-w-[50px] text-center border-x border-gray-200">
                                                {item.quantity}
                                            </span>
                                            <button
                                                onClick={() => handleQuantityChange(item.id, item.quantity + 1)}
                                                disabled={item.quantity >= maxQuantity}
                                                className="px-3 py-2 text-gray-600 hover:cursor-pointer hover:text-gray-900 disabled:text-gray-300 disabled:cursor-not-allowed transition-colors"
                                            >
                                                +
                                            </button>
                                        </div>

                                        {/* Remove */}
                                        <button
                                            onClick={() => handleRemoveItem(item.id)}
                                            className="p-2 hover:bg-red-50 hover:cursor-pointer rounded-full transition-colors group"
                                        >
                                            <TrashIcon />
                                        </button>
                                    </div>

                                    {/* Price */}
                                    <div className="text-right min-w-[100px]">
                                        <div className="text-xl font-bold text-gray-900">${itemTotal.toFixed(2)}</div>
                                        <div className="text-xs text-gray-400">${unitPrice.toFixed(2)}/unit</div>
                                    </div>
                                </div>
                            );
                        })}
                    </div>

                    {/* Order Summary */}
                    <div className="w-full lg:w-[400px] flex-shrink-0">
                        <div className="bg-white rounded-xl p-8 border border-gray-100 shadow-sm sticky top-32">
                            <h3 className="text-2xl font-medium text-gray-900 mb-8">Order Summary</h3>

                            <div className="space-y-4 mb-8">
                                <div className="flex justify-between text-gray-500">
                                    <span>Items ({totalItems})</span>
                                    <span className="font-medium text-gray-900">${subtotal.toFixed(2)}</span>
                                </div>
                                <div className="flex justify-between text-gray-500">
                                    <span>Delivery</span>
                                    {hasFreeShipping ? (
                                        <span className="font-medium text-green-500">FREE</span>
                                    ) : (
                                        <span className="font-medium text-gray-900">$ {shippingCost.toFixed(2)}</span>
                                    )}
                                </div>
                                {/* <div className="flex justify-between text-gray-500">
                                    <span>Tax Amount</span>
                                    <span className="font-medium text-gray-900">Calculated at next step</span>
                                </div> */}
                            </div>

                            {/* Promo Code */}
                            {/* <div className="mb-8">
                                <label className="block text-sm font-bold text-gray-900 mb-3">Add Promo Code</label>
                                <div className="flex gap-2">
                                    <input 
                                        type="text" 
                                        className="flex-1 bg-[#f9f9f9] border border-gray-200 rounded-md px-4 py-3 text-sm focus:outline-none focus:border-gray-400"
                                    />
                                    <button className="bg-[#0f3460] text-white px-6 py-3 rounded-md font-medium text-sm hover:bg-[#0a2342] transition-colors">
                                        Apply
                                    </button>
                                </div>
                            </div> */}

                            <div className="border-t border-gray-100 pt-6 mb-8 flex justify-between items-center">
                                <span className="text-gray-500">Total</span>
                                <span className="text-2xl font-bold text-gray-900">${total.toFixed(2)}</span>
                            </div>

                            <button onClick={handleProceedToCheckout} className="w-full bg-[#0f3460] text-white py-4 rounded-md font-bold text-sm tracking-widest uppercase hover:bg-[#0a2342] transition-colors shadow-lg shadow-blue-900/10 flex items-center justify-center">
                                PROCEED TO CHECKOUT
                            </button>
                        </div>
                    </div>

                </div>
            </div>

            {/* Edit Behalf Modal - Only for Sales Agents */}
            {isSalesAgent && (
                <EditBehalfModal
                    isOpen={editBehalfModalOpen}
                    onClose={() => setEditBehalfModalOpen(false)}
                    currentProvider={serviceProvider}
                />
            )}
        </section>
    );
};

export default ShoppingCart;