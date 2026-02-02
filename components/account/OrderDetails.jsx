import React, { useState, useEffect } from 'react';
import { createPortal } from 'react-dom';

// Icons
const BackIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="m15 18-6-6 6-6" />
    </svg>
);

const PrinterIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M6 18H4a2 0 0 1-2-2v-5a2 0 0 1 2-2h16a2 0 0 1 2 2v5a2 0 0 1-2 2h-2" />
        <path d="M6 9V3a1 0 0 1 1-1h10a1 0 0 1 1 1v6" />
        <rect x="6" y="14" width="12" height="8" rx="1" />
    </svg>
);

// Status Badge Component
const StatusBadge = ({ status }) => {
    const statusColors = {
        pending: 'bg-yellow-100 text-yellow-700',
        processing: 'bg-blue-100 text-blue-700',
        shipped: 'bg-purple-100 text-purple-700',
        delivered: 'bg-green-100 text-green-700',
        cancelled: 'bg-red-100 text-red-700',
    };

    const statusText = status || 'pending';
    const colorClass = statusColors[statusText.toLowerCase()] || statusColors.pending;

    return (
        <span className={`px-4 py-2 ${colorClass} text-sm font-bold rounded-full capitalize`}>
            {statusText}
        </span>
    );
};

const OrderDetails = ({ order, onBack }) => {
    const [isClient, setIsClient] = useState(false);

    useEffect(() => {
        setIsClient(true);
    }, []);

    if (!order) return null;

    // Print handler
    const handlePrint = () => {
        window.print();
    };

    // Calculate totals
    const subtotal = order.product_detail?.reduce((sum, item) => {
        return sum + (parseFloat(item.unit_price) * item.quantity);
    }, 0) || 0;

    // Format date
    const orderDate = order.created_at ? new Date(order.created_at).toLocaleDateString('en-US', {
        year: 'numeric',
        month: 'long',
        day: 'numeric',
    }) : 'N/A';

    const InvoiceContent = () => (
        <div className="print-invoice-portal bg-white w-full h-full text-black">
            <div className="p-8 max-w-[210mm] mx-auto">
                {/* Invoice Header */}
                <div className="flex justify-between items-start mb-8 pb-8 border-b border-gray-200">
                    <div>
                        <h1 className="text-3xl font-bold text-gray-900 mb-2">INVOICE</h1>
                        <p className="text-sm text-gray-600">Order #{order.id}</p>
                        <p className="text-sm text-gray-600">Date: {orderDate}</p>
                    </div>
                    <div className="text-right flex flex-col items-end">
                        {/* Logo */}
                        <img src="/assets/web-logo.png" alt="Nexera Bio" className="h-10 mb-2 object-contain" />
                        <p className="text-sm text-gray-600">11050 Wiles Rd</p>
                        <p className="text-sm text-gray-600">Coral Springs, FL 33076</p>
                        <p className="text-sm text-gray-600">support@nexarabio.com</p>
                    </div>
                </div>

                {/* Bill To / Ship To */}
                <div className="grid grid-cols-2 gap-8 mb-8">
                    <div>
                        <h3 className="text-xs font-bold text-gray-500 uppercase mb-2 tracking-wider">Bill To</h3>
                        <div className="text-sm text-gray-900">
                            <p className="font-bold">{order.name} {order.sur_name}</p>
                            <p>{order.billing_address_line1}</p>
                            {order.billing_address_line2 && <p>{order.billing_address_line2}</p>}
                            <p>{order.billing_city}, {order.billing_state} {order.billing_postcode}</p>
                            <p>{order.billing_country}</p>
                            <p className="mt-2 text-gray-600">{order.email}</p>
                            <p className="text-gray-600">{order.phone_number}</p>
                        </div>
                    </div>
                    <div>
                        <h3 className="text-xs font-bold text-gray-500 uppercase mb-2 tracking-wider">Ship To</h3>
                        <div className="text-sm text-gray-900">
                            <p className="font-bold">{order.name} {order.sur_name}</p>
                            <p>{order.delivery_address_line1}</p>
                            {order.delivery_address_line2 && <p>{order.delivery_address_line2}</p>}
                            <p>{order.delivery_city}, {order.delivery_state} {order.delivery_postcode}</p>
                            <p>{order.delivery_country}</p>
                        </div>
                    </div>
                </div>

                {/* Tracking Code (Only if available) */}
                {order.tracking_id && (
                    <div className="mb-8">
                        <div>
                            <h3 className="text-xs font-bold text-gray-500 uppercase mb-2 tracking-wider">Tracking Number</h3>
                            <p className="text-sm text-gray-900">{order.tracking_id}</p>
                        </div>
                    </div>
                )}

                {/* Order Items Table */}
                <table className="w-full mb-8">
                    <thead>
                        <tr className="border-b-2 border-gray-800">
                            <th className="text-left py-2 text-sm font-bold text-gray-900">Item</th>
                            <th className="text-center py-2 text-sm font-bold text-gray-900">Qty</th>
                            <th className="text-right py-2 text-sm font-bold text-gray-900">Price</th>
                            <th className="text-right py-2 text-sm font-bold text-gray-900">Total</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-200">
                        {order.product_detail?.map((item, index) => (
                            <tr key={index}>
                                <td className="py-3 text-sm text-gray-900">
                                    <p className="font-medium">{item.product_name}</p>
                                    <p className="text-xs text-gray-500">Strength: {item.strength}</p>
                                    {item.child_sku && <p className="text-xs text-gray-500">SKU: {item.child_sku}</p>}
                                </td>
                                <td className="py-3 text-center text-sm text-gray-900">{item.quantity}</td>
                                <td className="py-3 text-right text-sm text-gray-900">${parseFloat(item.unit_price).toFixed(2)}</td>
                                <td className="py-3 text-right text-sm font-bold text-gray-900">
                                    ${(parseFloat(item.unit_price) * item.quantity).toFixed(2)}
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>

                {/* Totals */}
                <div className="flex justify-end">
                    <div className="w-64 space-y-2">
                        {/* Removed Subtotal, Shipping, Tax as requested implicitly by "dont print shipping and tax" 
                            Wait, did they want Subtotal removed? They said "dotn print ... shipping and tax".
                            Usually invoice needs a Total. I will keep Total.
                            If I remove subtotal/shipping/tax rows, I should just show Total.
                         */}
                        <div className="flex justify-between text-base font-bold text-gray-900 pt-3 border-t border-gray-200">
                            <span>Total:</span>
                            <span>${subtotal.toFixed(2)}</span>
                        </div>
                    </div>
                </div>

                {/* Footer */}
                <div className="mt-12 text-center text-xs text-gray-500">
                    <p>Thank you for your business!</p>
                    <p>If you have any questions about this invoice, please contact support@nexarabio.com</p>
                </div>
            </div>
        </div>
    );

    return (
        <React.Fragment>
            <style jsx global>{`
                @media print {
                    @page { margin: 0; }
                    body {
                        visibility: hidden;
                    }
                    /* Hide everything in body */
                    body > * {
                        display: none;
                    }
                    /* Re-display our portal root */
                    body > .print-portal-root {
                        display: block !important;
                        visibility: visible !important;
                        position: absolute;
                        left: 0;
                        top: 0;
                        width: 100%;
                        height: 100%;
                        z-index: 99999;
                        background: white;
                    }
                     /* Ensure contents of portal are visible */
                    .print-invoice-portal {
                        visibility: visible !important;
                    }
                     .print-invoice-portal * {
                         visibility: visible !important;
                     }
                }
            `}</style>

            {/* Normal UI - Hidden on Print */}
            <div className="w-full animate-fadeIn no-print">
                {/* Back Button */}
                <button
                    onClick={onBack}
                    className="flex items-center gap-2 text-gray-600 hover:text-gray-900 mb-6 transition-colors"
                >
                    <BackIcon />
                    <span className="font-medium">Back to Orders</span>
                </button>

                {/* Header */}
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
                    <div>
                        <h2 className="text-3xl font-bold text-gray-900 mb-2">Order Details</h2>
                        <p className="text-gray-500">Order ID: <span className="font-bold text-gray-900">#{order.id}</span></p>
                    </div>
                    <div className="flex items-center gap-3">
                        <button
                            onClick={handlePrint}
                            className="flex items-center hover:cursor-pointer gap-2 px-4 py-2 bg-[#0C3C7C] text-white rounded-lg font-medium text-sm hover:bg-blue-900 transition-colors"
                        >
                            {/* <PrinterIcon /> */}
                            <span>Print Order</span>
                        </button>
                        <StatusBadge status={order.order_status} />
                    </div>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                    {/* Left Column - Main Details */}
                    <div className="lg:col-span-2 space-y-6">
                        {/* Order Information */}
                        <div className="bg-white rounded-xl p-6 border border-gray-100 shadow-sm">
                            <h3 className="text-lg font-bold text-gray-900 mb-4">Order Information</h3>
                            <div className="grid grid-cols-2 gap-4 text-sm">
                                <div>
                                    <p className="text-gray-500 mb-1">Order Date</p>
                                    <p className="font-medium text-gray-900">{orderDate}</p>
                                </div>
                                <div>
                                    <p className="text-gray-500 mb-1">Payment Method</p>
                                    <p className="font-medium text-gray-900 capitalize">
                                        {order.payment_type === 'payment_with_card' ? 'Credit Card' : 'Cash on Delivery'}
                                    </p>
                                </div>
                                <div>
                                    <p className="text-gray-500 mb-1">Tracking ID</p>
                                    <p className="font-medium text-gray-900 capitalize">
                                        {order.tracking_id ? order.tracking_id : 'Tracking ID will be available soon.'}
                                    </p>
                                </div>
                            </div>
                        </div>

                        {/* Behalf Information (if applicable) */}
                        {order.sale_agent_name && order.service_provider_name && (
                            <div className="bg-blue-50 rounded-xl p-6 border border-blue-100">
                                <h3 className="text-lg font-bold text-blue-900 mb-4">Order Placement Details</h3>
                                <div className="space-y-3">
                                    <div>
                                        <p className="text-sm text-blue-700 mb-1">Placed By (Distributor)</p>
                                        <p className="font-bold text-blue-900">{order.sale_agent_name}</p>
                                    </div>
                                    {/* <div>
                                        <p className="text-sm text-blue-700 mb-1">On Behalf Of (Service Provider)</p>
                                        <p className="font-bold text-blue-900">{order.service_provider_name}</p>
                                    </div> */}
                                </div>
                            </div>
                        )}

                           {order.admin_name && (
                            <div className="bg-blue-50 rounded-xl p-6 border border-blue-100">
                                <h3 className="text-lg font-bold text-blue-900 mb-4">Order Placement Details</h3>
                                <div className="space-y-3">
                                    <div>
                                        <p className="text-sm text-blue-700 mb-1">Placed By (admin)</p>
                                        <p className="font-bold text-blue-900">{order.admin_name}</p>
                                    </div>
                                </div>
                            </div>
                        )}

                        {/* Products */}
                        <div className="bg-white rounded-xl p-6 border border-gray-100 shadow-sm">
                            <h3 className="text-lg font-bold text-gray-900 mb-4">Products</h3>
                            <div className="space-y-4">
                                {order.product_detail?.map((item, index) => (
                                    <div key={index} className="flex justify-between items-center pb-4 border-b border-gray-100 last:border-0 last:pb-0">
                                        <div className="flex-1">
                                            <p className="font-medium text-gray-900">Product Name: {item.product_name}</p>
                                            <p className="text-sm text-gray-500">Strength: {item.strength}</p>
                                            {item.child_sku && (
                                                <p className="text-xs text-gray-400">Variant SKU: {item.child_sku}</p>
                                            )}
                                            <p className="text-sm text-gray-500">Quantity: {item.quantity}</p>
                                        </div>
                                        <div className="text-right">
                                            <p className="font-bold text-gray-900">${(parseFloat(item.unit_price) * item.quantity).toFixed(2)}</p>
                                            <p className="text-xs text-gray-500">${parseFloat(item.unit_price).toFixed(2)} each</p>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>

                        {/* Customer Information */}
                        <div className="bg-white rounded-xl p-6 border border-gray-100 shadow-sm">
                            <h3 className="text-lg font-bold text-gray-900 mb-4">Customer Information</h3>
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
                                <div>
                                    <p className="text-gray-500 mb-1">Name</p>
                                    <p className="font-medium text-gray-900">{order.name} {order.sur_name}</p>
                                </div>
                                <div>
                                    <p className="text-gray-500 mb-1">Email</p>
                                    <p className="font-medium text-gray-900">{order.email}</p>
                                </div>
                                <div>
                                    <p className="text-gray-500 mb-1">Phone</p>
                                    <p className="font-medium text-gray-900">+{order.phone_number}</p>
                                </div>
                            </div>
                        </div>

                        {/* Billing Address */}
                        <div className="bg-white rounded-xl p-6 border border-gray-100 shadow-sm">
                            <h3 className="text-lg font-bold text-gray-900 mb-4">Billing Address</h3>
                            <div className="text-sm text-gray-700 space-y-1">
                                <p className="font-medium">{order.billing_address_line1}</p>
                                {order.billing_address_line2 && <p>{order.billing_address_line2}</p>}
                                <p>{order.billing_city}, {order.billing_state} {order.billing_postcode}</p>
                                <p className="font-medium">{order.billing_country}</p>
                            </div>
                        </div>

                        {/* Delivery Address */}
                        <div className="bg-white rounded-xl p-6 border border-gray-100 shadow-sm">
                            <h3 className="text-lg font-bold text-gray-900 mb-4">Delivery Address</h3>
                            <div className="text-sm text-gray-700 space-y-1">
                                <p className="font-medium">{order.delivery_address_line1}</p>
                                {order.delivery_address_line2 && <p>{order.delivery_address_line2}</p>}
                                <p>{order.delivery_city}, {order.delivery_state} {order.delivery_postcode}</p>
                                <p className="font-medium">{order.delivery_country}</p>
                            </div>
                        </div>
                    </div>

                    {/* Right Column - Order Summary */}
                    <div className="lg:col-span-1">
                        <div className="bg-white rounded-xl p-6 border border-gray-100 shadow-sm sticky top-32">
                            <h3 className="text-lg font-bold text-gray-900 mb-6">Order Summary</h3>

                            <div className="space-y-3 mb-6">
                                <div className="flex justify-between text-sm">
                                    <span className="text-gray-600">Subtotal</span>
                                    <span className="font-medium text-gray-900">${subtotal.toFixed(2)}</span>
                                </div>
                                <div className="flex justify-between text-sm">
                                    <span className="text-gray-600">Shipping</span>
                                    <span className="font-medium text-gray-900">
                                        {order.shipping_cost ? `$${parseFloat(order.shipping_cost).toFixed(2)}` : 'Calculated'}
                                    </span>
                                </div>
                                <div className="flex justify-between text-sm">
                                    <span className="text-gray-600">Tax</span>
                                    <span className="font-medium text-gray-900">
                                        {order.tax ? `$${parseFloat(order.tax).toFixed(2)}` : 'Included'}
                                    </span>
                                </div>
                            </div>

                            <div className="border-t border-gray-200 pt-4 mb-6">
                                <div className="flex justify-between">
                                    <span className="text-base font-bold text-gray-900">Total</span>
                                    <span className="text-xl font-bold text-blue-900">${subtotal.toFixed(2)}</span>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* Portal for Print */}
            {isClient && createPortal(
                <div className="print-portal-root" style={{ display: 'none' }}>
                    <InvoiceContent />
                </div>,
                document.body
            )}
        </React.Fragment>
    );
};

export default OrderDetails;
