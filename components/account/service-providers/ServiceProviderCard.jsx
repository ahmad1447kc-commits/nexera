import React from 'react';
import { History } from 'lucide-react';
// --- Icons ---
const MailIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2-2-2z" /><polyline points="22,6 12,13 2,6" />
    </svg>
);

const PhoneIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
    </svg>
);

const ClockIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="12" cy="12" r="10" /><polyline points="12 6 12 12 16 14" />
    </svg>
);

const CartIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="9" cy="21" r="1" /><circle cx="20" cy="21" r="1" /><path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6" />
    </svg>
);

const ShoppingBagIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z" /><line x1="3" y1="6" x2="21" y2="6" /><path d="M16 10a4 4 0 0 1-8 0" />
    </svg>
);

const EditIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7" /><path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z" />
    </svg>
);

const TrashIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <polyline points="3 6 5 6 21 6" /><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2" />
    </svg>
);

const ServiceProviderCard = ({ provider, onEdit, onDelete, onViewHistory, onPlaceOrder }) => {
    const getInitials = (firstName, lastName) => {
        return `${firstName?.[0] || ''}${lastName?.[0] || ''}`.toUpperCase();
    };

    const formatAddress = (provider) => {
        const parts = [provider.street, provider.state, provider.zip_code].filter(Boolean);
        return parts.join(', ') || 'N/A';
    };

    return (
        <tr className="hover:bg-gray-50/30 transition-colors">
            {/* Details */}
            <td className="py-6 px-6">
                <div className="flex items-center gap-4">
                    <div className="w-10 h-10 rounded-full bg-blue-50 flex items-center justify-center text-blue-900 font-bold text-xs">
                        {getInitials(provider.first_name, provider.last_name)}
                    </div>
                    <div>
                        <div className="font-bold text-gray-900 text-sm">
                            {provider.first_name} {provider.last_name}
                        </div>
                        <div className="text-[11px] text-gray-400 mt-0.5">{provider.group || 'N/A'}</div>
                    </div>
                </div>
            </td>

            {/* Address */}
            <td className="py-6 px-6">
                <div>
                    <div className="font-bold text-gray-900 text-sm">{provider.group || 'N/A'}</div>
                    <div className="text-[11px] text-gray-400 mt-0.5 max-w-[180px] leading-relaxed">
                        {formatAddress(provider)}
                    </div>
                </div>
            </td>

            {/* Contact */}
            <td className="py-6 px-6">
                <div className="space-y-1.5">
                    <div className="flex items-center gap-2 text-gray-400">
                        <MailIcon />
                        <span className="text-[11px] font-medium">{provider.email || 'N/A'}</span>
                    </div>
                    <div className="flex items-center gap-2 text-gray-400">
                        <PhoneIcon />
                        <span className="text-[11px] font-medium">{provider.phone || 'N/A'}</span>
                    </div>
                </div>
            </td>

            {/* Status */}
            <td className="py-6 px-6">
  <span
    className={`px-3 py-1 text-[11px] font-bold rounded-full
      ${
        provider.approval_status === "approved"
          ? "text-green-600 bg-green-100"
          : provider.approval_status === "pending"
          ? "text-yellow-600 bg-yellow-100"
          : provider.approval_status === "disapproved"
          ? "text-red-600 bg-red-100"
          : "text-gray-600 bg-gray-100"
      }`}
  >
    {provider.approval_status || "N/A"}
  </span>
</td>


            {/* Actions */}
            <td className="py-6 px-6">
                <div className="flex items-center gap-3">
                    <button
                        onClick={() => onPlaceOrder(provider)}
                        disabled={provider.approval_status === 'pending' || provider.approval_status === 'disapproved'}
                        className={`px-4 py-2 rounded-md font-medium text-xs flex items-center gap-2 transition-colors shadow-sm ${provider.approval_status === 'pending' || provider.approval_status === 'disapproved'
                                ? 'bg-gray-300 text-gray-500 cursor-not-allowed'
                                : 'bg-[#0f3460] hover:cursor-pointer text-white hover:bg-[#0a2342]'
                            }`}
                        title={
                            provider.approval_status === 'pending'
                                ? 'Cannot place order - Provider approval pending by admin'
                                : provider.approval_status === 'disapproved'
                                    ? 'Cannot place order - Provider disapproved by admin'
                                    : 'Place Order for this Provider'
                        }
                    >
                        <ShoppingBagIcon />
                        Place Order
                    </button>
                    <div className="flex items-center gap-3 text-gray-500">
                        <button
                            onClick={() => onViewHistory(provider)}
                            className="hover:text-blue-900 transition-colors  hover:cursor-pointer "
                            title="View Order History"
                        >
                            <History size={20} />
                        </button>
                        <button
                            onClick={() => onEdit(provider)}
                            className="hover:text-blue-900 transition-colors  hover:cursor-pointer "
                            title="Edit Provider"
                        >
                            <EditIcon />
                        </button>
                        <button
                            onClick={() => onDelete(provider)}
                            className="hover:text-red-600 transition-colors  hover:cursor-pointer "
                            title="Delete Provider"
                        >
                            <TrashIcon />
                        </button>
                    </div>
                </div>
            </td>
        </tr>
    );
};

export default ServiceProviderCard;
