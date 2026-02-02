/**
 * Order Detail Modal Component
 *
 * Displays comprehensive order information in a modal
 */
//df
import React, { useState, useEffect } from 'react';
import { createPortal } from 'react-dom';
import Modal from '../reusable/Modal';
import { Package, MapPin, Printer } from 'lucide-react';

const OrderDetailModal = ({ isOpen, onClose, order }) => {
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

    // Calculate subtotal for the invoice view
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
                    {/* Ship To moved to left side as requested */}
                    <div>
                        <h3 className="text-xs font-bold text-gray-500 uppercase mb-2 tracking-wider">Ship To</h3>
                        <div className="text-sm text-gray-900">
                            <p className="font-bold">{order.name} {order.sur_name}</p>
                            <p>{order.delivery_address_line1 || order.address_line1}</p>
                            {order.delivery_address_line2 || order.address_line2 && <p>{order.delivery_address_line2 || order.address_line2}</p>}
                            <p>{order.delivery_city || order.city}, {order.delivery_state || order.state} {order.delivery_postcode || order.postcode}</p>
                            <p>{order.delivery_country || order.country}</p>
                        </div>
                    </div>
                    {/* Second column empty */}
                    <div>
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
                            {/* Price and Total columns removed as requested */}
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
                                {/* Price and Total cells removed */}
                            </tr>
                        ))}
                    </tbody>
                </table>

                {/* Totals - Removed as requested */}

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
                                <p className="text-xs text-slate-500 mb-1">Customer Name</p>
                                <p className="font-semibold text-slate-900">{order.name} {order.sur_name}</p>
                            </div>
                            <div>
                                <p className="text-xs text-slate-500 mb-1">Practice Name</p>
                                <p className="font-semibold text-slate-900">{order.clinic_practice}</p>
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
                                    </tr>
                                </thead>
                                <tbody className="divide-y divide-slate-100">
                                    {order.product_detail && order.product_detail.map((product, index) => (
                                        <tr key={index}>
                                            <td className="px-4 py-3 text-sm text-slate-900">{product.product_name}</td>
                                            <td className="px-4 py-3 text-sm text-slate-900">{product.child_sku}</td>
                                            <td className="px-4 py-3 text-sm text-slate-600">{product.strength}</td>
                                            <td className="px-4 py-3 text-sm text-slate-600 text-center">{product.quantity}</td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    </div>

                    {/* Addresses */}
                    <div className="grid md:grid-cols-1 gap-4">
                        {/* Billing Address */}
                        <div>
                            <div className="flex items-center gap-2 mb-3">
                                <MapPin size={18} className="text-slate-600" />
                                <h3 className="font-semibold text-slate-900">Shipping Address</h3>
                            </div>
                            <div className="bg-white border border-slate-200 rounded-lg p-4 space-y-1">
                                <p className="text-sm text-slate-900">{order.address_line1}</p>
                                {order.billing_address_line2 && (
                                    <p className="text-sm text-slate-900">{order.address_line2}</p>
                                )}
                                <p className="text-sm text-slate-900">{order.city}, {order.state}</p>
                                <p className="text-sm text-slate-900">{order.postcode}</p>
                                <p className="text-sm text-slate-900">{order.country}</p>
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

export default OrderDetailModal;
