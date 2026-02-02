/**
 * Order Detail Modal Component (Admin)
 *
 * Displays comprehensive order information in a modal
 */

import React, { useState, useEffect } from 'react';
import { createPortal } from 'react-dom';
import Modal from '../reusable/Modal';
import { Package, User, MapPin, CreditCard, Printer } from 'lucide-react';

const OrderDetailModalAdmin = ({ isOpen, onClose, order }) => {
    const [isClient, setIsClient] = useState(false);

    useEffect(() => {
        setIsClient(true);
    }, []);

    if (!order) return null;

    const handlePrint = () => {
        window.print();
    };

    const orderDate = order.created_at ? new Date(order.created_at).toLocaleDateString('en-US', {
        year: 'numeric',
        month: 'long',
        day: 'numeric',
    }) : 'N/A';

    // Calculate subtotal
    const subtotal = order.product_detail?.reduce((sum, item) => {
        return sum + (parseFloat(item.unit_price || 0) * (item.quantity || 0));
    }, 0) || 0;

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
                            {order.email && <p className="mt-2 text-gray-600">{order.email}</p>}
                            {order.phone_number && <p className="text-gray-600">{order.country_code} {order.phone_number}</p>}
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

                {/* Tracking (Only if available) */}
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
                                <td className="py-3 text-right text-sm text-gray-900">${parseFloat(item.unit_price || 0).toFixed(2)}</td>
                                <td className="py-3 text-right text-sm font-bold text-gray-900">
                                    ${(parseFloat(item.unit_price || 0) * item.quantity).toFixed(2)}
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>

                {/* Totals */}
                <div className="flex justify-end">
                    <div className="w-64 space-y-2">
                        {/* Removed Shipping and Tax rows as requested */}
                        <div className="flex justify-between text-base font-bold text-gray-900 pt-3 border-t border-gray-200">
                            <span>Total:</span>
                            <span>${(parseFloat(order.payment_amount || subtotal)).toFixed(2)}</span>
                        </div>
                    </div>
                </div>

                {/* Order Metadata - REMOVED per request (Sales Agent, Admin, Service Provider, Transaction ID) */}

                {/* Footer */}
                <div className="mt-12 text-center text-xs text-gray-500">
                    <p>Thank you for your business!</p>
                    <p>contact support@nexarabio.com</p>
                </div>
            </div>
        </div>
    );

    return (
        <>
            <style jsx global>{`
                @media print {
                    @page { margin: 0; }
                    body {
                        visibility: hidden;
                    }
                    body > * {
                        display: none;
                    }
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
                    .print-invoice-portal {
                         visibility: visible !important;
                    }
                    .print-invoice-portal * {
                        visibility: visible !important;
                    }
                }
            `}</style>

            <Modal
                isOpen={isOpen}
                onClose={onClose}
                title={`Order #${order.id}`}
                size="xl"
            >
                <div className="space-y-6">
                    {/* Print Button */}
                    <div className="flex justify-end print:hidden">
                        <button
                            onClick={handlePrint}
                            className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
                        >
                            <Printer size={18} />
                            Print Order
                        </button>
                    </div>

                    {/* Order Summary */}
                    <div className="bg-slate-50 rounded-lg p-4">
                        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                            <div>
                                <p className="text-xs text-slate-500 mb-1">Order ID</p>
                                <p className="font-semibold text-slate-900">{order.id}</p>
                            </div>

                            <div>
                                <p className="text-xs text-slate-500 mb-1">Tracking ID</p>
                                <p className="font-semibold text-slate-900">{order.tracking_id || "N/A"}</p>
                            </div>
                            <div>
                                <p className="text-xs text-slate-500 mb-1">Status</p>
                                <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${order.order_status === 'completed' ? 'bg-green-100 text-green-800' :
                                    order.order_status === 'pending' ? 'bg-yellow-100 text-yellow-800' :
                                        order.order_status === 'shipped' ? 'bg-blue-100 text-blue-800' :
                                            order.order_status === 'in_progress' ? 'bg-purple-100 text-purple-800' :
                                                'bg-red-100 text-red-800'
                                    }`}>
                                    {order.order_status.replace('_', ' ').toUpperCase()}
                                </span>
                            </div>

                            <div>
                                <p className="text-xs text-slate-500 mb-1">Date</p>
                                <p className="font-semibold text-slate-900">
                                    {new Date(order.created_at).toLocaleDateString('en-US', {
                                        year: 'numeric',
                                        month: 'short',
                                        day: 'numeric'
                                    })}
                                </p>
                            </div>
                            <div>
                                <p className="text-xs text-slate-500 mb-1">Transaction ID</p>
                                <p className="font-semibold text-slate-900">{order.auth_transaction_id}</p>
                            </div>
                        </div>
                    </div>

                    {/* Customer Information */}
                    <div>
                        <div className="flex items-center gap-2 mb-3">
                            <User size={18} className="text-slate-600" />
                            <h3 className="font-semibold text-slate-900">Customer Information</h3>
                        </div>
                        <div className="bg-white border border-slate-200 rounded-lg p-4 space-y-2">
                            <div className="grid grid-cols-2 gap-4">
                                <div>
                                    <p className="text-xs text-slate-500">Name</p>
                                    <p className="text-sm font-medium text-slate-900">{order.name} {order.sur_name}</p>
                                </div>
                                <div>
                                    <p className="text-xs text-slate-500">Email</p>
                                    <p className="text-sm font-medium text-slate-900">{order.email}</p>
                                </div>
                                <div>
                                    <p className="text-xs text-slate-500">Phone</p>
                                    <p className="text-sm font-medium text-slate-900">{order.country_code} {order.phone_number}</p>
                                </div>
                                <div>
                                    <p className="text-xs text-slate-500">Clinic/Practice Name</p>
                                    <p className="text-sm font-medium text-slate-900">{order.clinic_practice} </p>
                                </div>
                                {order.sale_agent_name && (
                                    <div>
                                        <p className="text-xs text-slate-500">Sales Agent</p>
                                        <p className="text-sm font-medium text-slate-900">{order.sale_agent_name}</p>
                                    </div>
                                )}
                                {order.admin_name && (
                                    <div>
                                        <p className="text-xs text-slate-500">Admin</p>
                                        <p className="text-sm font-medium text-slate-900">{order.admin_name}</p>
                                    </div>
                                )}
                                {order.service_provider_name && (
                                    <div>
                                        <p className="text-xs text-slate-500">Service Provider</p>
                                        <p className="text-sm font-medium text-slate-900">{order.service_provider_name}</p>
                                    </div>
                                )}
                            </div>
                        </div>
                    </div>

                    {/* Product Details */}
                    <div>
                        <div className="flex items-center gap-2 mb-3">
                            <Package size={18} className="text-slate-600" />
                            <h3 className="font-semibold text-slate-900">Products</h3>
                        </div>
                        <div className="bg-white border border-slate-200 rounded-lg overflow-hidden">
                            <table className="w-full">
                                <thead className="bg-slate-50">
                                    <tr>
                                        <th className="px-4 py-2 text-left text-xs font-semibold text-slate-600">Product Name</th>
                                        <th className="px-4 py-2 text-left text-xs font-semibold text-slate-600">Sku</th>
                                        <th className="px-4 py-2 text-left text-xs font-semibold text-slate-600">Strength</th>
                                        <th className="px-4 py-2 text-center text-xs font-semibold text-slate-600">Quantity</th>
                                        <th className="px-4 py-2 text-right text-xs font-semibold text-slate-600">Unit Price</th>
                                        <th className="px-4 py-2 text-right text-xs font-semibold text-slate-600">Total</th>
                                    </tr>
                                </thead>
                                <tbody className="divide-y divide-slate-100">
                                    {order.product_detail && order.product_detail.map((product, index) => (
                                        <tr key={index}>
                                            <td className="px-4 py-3 text-sm text-slate-900">{product.product_name}</td>
                                            <td className="px-4 py-3 text-sm text-slate-900">{product.child_sku}</td>
                                            <td className="px-4 py-3 text-sm text-slate-600">{product.strength}</td>
                                            <td className="px-4 py-3 text-sm text-slate-600 text-center">{product.quantity}</td>
                                            <td className="px-4 py-3 text-sm text-slate-600 text-right">${parseFloat(product.unit_price).toFixed(2)}</td>
                                            <td className="px-4 py-3 text-sm font-semibold text-slate-900 text-right">
                                                ${(parseFloat(product.unit_price) * product.quantity).toFixed(2)}
                                            </td>
                                        </tr>
                                    ))}
                                    <tr className="bg-slate-50">
                                        <td colSpan="5" className="px-4 py-3 text-sm font-semibold text-slate-900 text-right">Total Amount:</td>
                                        <td className="px-4 py-3 text-sm font-bold text-slate-900 text-right">${parseFloat(order.payment_amount).toFixed(2)}</td>
                                    </tr>
                                </tbody>
                            </table>
                        </div>
                    </div>

                    {/* Addresses */}
                    <div className="grid md:grid-cols-2 gap-4">
                        {/* Billing Address */}
                        <div>
                            <div className="flex items-center gap-2 mb-3">
                                <MapPin size={18} className="text-slate-600" />
                                <h3 className="font-semibold text-slate-900">Billing Address</h3>
                            </div>
                            <div className="bg-white border border-slate-200 rounded-lg p-4 space-y-1">
                                <p className="text-sm text-slate-900">{order.billing_address_line1}</p>
                                {order.billing_address_line2 && (
                                    <p className="text-sm text-slate-900">{order.billing_address_line2}</p>
                                )}
                                <p className="text-sm text-slate-900">{order.billing_city}, {order.billing_state}</p>
                                <p className="text-sm text-slate-900">{order.billing_postcode}</p>
                                <p className="text-sm text-slate-900">{order.billing_country}</p>
                            </div>
                        </div>

                        {/* Delivery Address */}
                        <div>
                            <div className="flex items-center gap-2 mb-3">
                                <MapPin size={18} className="text-slate-600" />
                                <h3 className="font-semibold text-slate-900">Delivery Address</h3>
                            </div>
                            <div className="bg-white border border-slate-200 rounded-lg p-4 space-y-1">
                                <p className="text-sm text-slate-900">{order.delivery_address_line1}</p>
                                {order.delivery_address_line2 && (
                                    <p className="text-sm text-slate-900">{order.delivery_address_line2}</p>
                                )}
                                <p className="text-sm text-slate-900">{order.delivery_city}, {order.delivery_state}</p>
                                <p className="text-sm text-slate-900">{order.delivery_postcode}</p>
                                <p className="text-sm text-slate-900">{order.delivery_country}</p>
                            </div>
                        </div>
                    </div>

                    {/* Payment Information */}
                    <div>
                        <div className="flex items-center gap-2 mb-3">
                            <CreditCard size={18} className="text-slate-600" />
                            <h3 className="font-semibold text-slate-900">Payment Information</h3>
                        </div>
                        <div className="bg-white border border-slate-200 rounded-lg p-4">
                            <div className="grid grid-cols-2 gap-4">
                                <div>
                                    <p className="text-xs text-slate-500">Payment Type</p>
                                    <p className="text-sm font-medium text-slate-900">{order.payment_type?.replace('_', ' ').toUpperCase() || 'N/A'}</p>
                                </div>
                                <div>
                                    <p className="text-xs text-slate-500">Payment Confirmation</p>
                                    <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${order.payment_confirmation ? 'bg-green-100 text-green-800' : 'bg-yellow-100 text-yellow-800'
                                        }`}>
                                        {order.payment_confirmation ? 'Confirmed' : 'Pending'}
                                    </span>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </Modal>

            {/* Portal for Print */}
            {isClient && isOpen && createPortal(
                <div className="print-portal-root" style={{ display: 'none' }}>
                    <InvoiceContent />
                </div>,
                document.body
            )}
        </>
    );
};

export default OrderDetailModalAdmin;
