import React, { useState } from 'react';

// --- Icons ---
const ShoppingBagIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z" />
        <line x1="3" y1="6" x2="21" y2="6" />
        <path d="M16 10a4 4 0 0 1-8 0" />
    </svg>
);

const MyOrders = () => {
    const [selectedOrder, setSelectedOrder] = useState(null);
    const [activeTab, setActiveTab] = useState('Active');

    // Mock Order Data
    const orders = [
        {
            id: 123456789,
            date: "2 June 2025 2:40 PM",
            status: "Inprogress",
            paymentMethod: "Cash on delivery",
            estDelivery: "8 June 2025",
            items: [
                {
                    name: "5-Amino-1mq",
                    qty: 1,
                    total: 23.00,
                    image: "https://images.unsplash.com/photo-1587854692152-cbe660dbde88?q=80&w=200&auto=format&fit=crop"
                }
            ]
        },
        {
            id: 987654321,
            date: "15 May 2025 10:00 AM",
            status: "Shipped",
            paymentMethod: "Credit Card",
            estDelivery: "20 May 2025",
             items: [
                {
                    name: "5-Amino-1mq",
                    qty: 2,
                    total: 46.00,
                    image: "https://images.unsplash.com/photo-1587854692152-cbe660dbde88?q=80&w=200&auto=format&fit=crop"
                }
            ]
        }
    ];

    if (selectedOrder) {
        // Detailed View
        const order = orders.find(o => o.id === selectedOrder) || orders[0];

        return (
            <div className="w-full animate-fadeIn">
                <div className="flex items-center justify-between mb-8">
                     <h2 className="text-2xl font-bold text-gray-900">Order Details</h2>
                     <button
                        onClick={() => setSelectedOrder(null)}
                        className="text-sm text-gray-500 hover:text-gray-900 underline"
                     >
                        Back to Orders
                     </button>
                </div>

                {/* Order Summary Box */}
                <div className="bg-[#f3f4f6] p-8 rounded-sm mb-12 border border-blue-200 shadow-[0_0_0_1px_rgba(59,130,246,0.5)]">
                    <h3 className="text-xl font-medium text-gray-900 mb-2">Order no: #{order.id}</h3>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-y-2 text-sm text-gray-500 mt-4">
                        <div>
                            Order Date : <span className="text-gray-600">{order.date}</span>
                        </div>
                        <div className="md:text-right">
                            Order Status : <span className="text-gray-600">{order.order_status}</span>
                        </div>
                        <div>
                            Estimated Delivery Date : <span className="text-gray-600">{order.estDelivery}</span>
                        </div>
                        <div className="md:text-right">
                             Payment Method : <span className="text-gray-600">{order.paymentMethod}</span>
                        </div>
                    </div>
                </div>

                {/* Timeline */}
                <div className="max-w-3xl mx-auto mb-16 relative px-4">
                    {/* Progress Bar Background */}
                    <div className="absolute top-3 left-4 right-4 h-1 bg-gray-200 -z-10" />

                    {/* Active Progress Bar (Static for demo - roughly 40%) */}
                    <div className="absolute top-3 left-4 w-[40%] h-1 bg-gray-400 -z-10" />

                    <div className="flex justify-between w-full">
                        {/* Step 1 */}
                        <div className="flex flex-col items-center gap-3">
                            <div className="w-7 h-7 rounded-full bg-[#0f3460] border-4 border-white shadow-sm" />
                            <span className="text-xs font-medium text-gray-900">Order Placed</span>
                        </div>
                        {/* Step 2 */}
                        <div className="flex flex-col items-center gap-3">
                            <div className="w-7 h-7 rounded-full bg-[#0f3460] border-4 border-gray-100 shadow-sm ring-2 ring-[#0f3460]/20" />
                            <span className="text-xs font-medium text-gray-900">Inprogress</span>
                        </div>
                         {/* Step 3 */}
                         <div className="flex flex-col items-center gap-3">
                            <div className="w-7 h-7 rounded-full bg-gray-300 border-4 border-white" />
                            <span className="text-xs font-medium text-gray-400">Shipped</span>
                        </div>
                         {/* Step 4 */}
                         <div className="flex flex-col items-center gap-3">
                            <div className="w-7 h-7 rounded-full bg-gray-300 border-4 border-white" />
                            <span className="text-xs font-medium text-gray-400">Delivered</span>
                        </div>
                    </div>
                </div>

                {/* Notification Box */}
                <div className="relative bg-[#f8f8f8] p-6 rounded-lg text-center max-w-2xl mx-auto">
                    {/* Little arrow on top */}
                    <div className="absolute -top-2 left-1/2 -translate-x-1/2 w-4 h-4 bg-[#f8f8f8] rotate-45 transform" />

                    <div className="flex flex-col md:flex-row items-center justify-center gap-4 text-sm">
                        <span className="text-gray-500">{order.estDelivery} 3:40 PM</span>
                        <span className="text-gray-900 font-medium">Your order has been successfully verified.</span>
                    </div>
                </div>

            </div>
        );
    }

    return (
        <div className="w-full animate-fadeIn">
            <h2 className="text-3xl font-bold text-gray-900 mb-8">My Orders</h2>

            {/* Tabs */}
            <div className="flex items-center gap-12 border-b border-gray-100 mb-8">
                {['Active', 'Cancelled', 'Completed'].map((tab) => (
                    <button
                        key={tab}
                        onClick={() => setActiveTab(tab)}
                        className={`pb-4 text-lg font-medium transition-all relative ${
                            activeTab === tab ? 'text-gray-900' : 'text-gray-400 hover:text-gray-600'
                        }`}
                    >
                        {tab}
                        {activeTab === tab && (
                            <div className="absolute bottom-0 left-0 w-full h-0.5 bg-gray-900" />
                        )}
                    </button>
                ))}
            </div>

            {/* Orders List */}
            <div className="space-y-8">
                {orders.map((order) => (
                    <div key={order.id} className="border border-gray-100 rounded-lg overflow-hidden">
                        {/* Header */}
                        <div className="bg-[#f3f4f6] p-6 grid grid-cols-1 md:grid-cols-2 gap-y-2 text-sm">
                             <div>
                                 <span className="font-medium text-gray-900 text-lg block mb-1">Order no: #{order.id}</span>
                                 <div className="text-gray-500 text-xs">
                                     Order Date : {order.date}
                                 </div>
                                 <div className="text-gray-500 text-xs mt-1">
                                     Estimated Delivery Date : {order.estDelivery}
                                 </div>
                             </div>
                             <div className="md:text-right flex flex-col justify-center">
                                 <div className="text-gray-500 text-xs">
                                     Order Status : <span className="text-gray-700 font-medium">{order.order_status}</span>
                                 </div>
                                 <div className="text-gray-500 text-xs mt-1">
                                     Payment Method : {order.paymentMethod}
                                 </div>
                             </div>
                        </div>

                        {/* Items */}
                        <div className="bg-white p-6">
                            {order.items.map((item, idx) => (
                                <div key={idx} className="flex items-center justify-between">
                                    <div className="flex items-center gap-6">
                                        <div className="w-16 h-16 bg-[#f9f9f9] rounded-md flex items-center justify-center p-2">
                                            <img src={item.image} alt={item.name} className="w-full h-full object-contain mix-blend-multiply" />
                                        </div>
                                        <div>
                                            <h4 className="font-medium text-gray-900 text-sm">{item.name}</h4>
                                            <div className="text-gray-500 text-xs mt-1">
                                                Qty : {item.qty}
                                            </div>
                                            <div className="text-gray-500 text-xs">
                                                Total : ${item.total.toFixed(2)}
                                            </div>
                                        </div>
                                    </div>

                                    <button
                                        onClick={() => setSelectedOrder(order.id)}
                                        className="bg-[#0f3460] text-white px-6 py-2.5 rounded-md text-sm font-medium hover:bg-[#0a2342] transition-colors"
                                    >
                                        View Details
                                    </button>
                                </div>
                            ))}
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default MyOrders;
