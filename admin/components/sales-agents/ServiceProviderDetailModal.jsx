/**
 * Service Provider Detail Modal (Under Sales Agent)
 * Displays service provider information in a modal
 */

import React from 'react';
import { X, User, Mail, Phone, MapPin, Calendar, Building, ShieldCheck, Hash, Building2 } from 'lucide-react';

const ServiceProviderDetailModal = ({ isOpen, onClose, provider }) => {
    if (!isOpen || !provider) return null;

    const formatDate = (dateString) => {
        if (!dateString) return 'N/A';
        return new Date(dateString).toLocaleDateString('en-US', {
            year: 'numeric',
            month: 'long',
            day: 'numeric',
            hour: '2-digit',
            minute: '2-digit'
        });
    };

    const getApprovalBadge = (approvalStatus) => {
        switch (approvalStatus) {
            case 'approved':
                return <span className="px-3 py-1 bg-emerald-100 text-emerald-700 rounded-lg text-xs font-semibold">Approved</span>;
            case 'disapproved':
                return <span className="px-3 py-1 bg-red-100 text-red-700 rounded-lg text-xs font-semibold">Disapproved</span>;
            default:
                return <span className="px-3 py-1 bg-amber-100 text-amber-700 rounded-lg text-xs font-semibold">Pending</span>;
        }
    };

    const getStatusBadge = (status) => {
        return status === 'active'
            ? <span className="px-3 py-1 bg-green-100 text-green-700 rounded-lg text-xs font-semibold">Active</span>
            : <span className="px-3 py-1 bg-gray-100 text-gray-700 rounded-lg text-xs font-semibold">Inactive</span>;
    };

    // Determine which NPI field to show based on npi_type
    const getNPIDisplay = () => {
        if (provider.npi_type === "Individual Provider" && provider.personal_npin) {
            return (
                <div>
                    <p className="text-xs text-gray-500 mb-1 flex items-center gap-1">
                        <ShieldCheck size={12} />
                        Individual NPI
                    </p>
                    <p className="text-sm font-medium text-gray-900">{provider.personal_npin}</p>
                </div>
            );
        } else if (provider.npi_type === "Organization/Group" && provider.npin) {
            return (
                <div>
                    <p className="text-xs text-gray-500 mb-1 flex items-center gap-1">
                        <ShieldCheck size={12} />
                        Group NPI
                    </p>
                    <p className="text-sm font-medium text-gray-900">{provider.npin}</p>
                </div>
            );
        }
        return null;
    };

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm">
            <div className="bg-white rounded-2xl shadow-2xl max-w-2xl w-full mx-4 max-h-[90vh] overflow-hidden">
                {/* Header */}
                <div className="px-6 py-4 bg-gray-50 border-b border-gray-200 flex items-center justify-between">
                    <h3 className="text-xl font-bold text-gray-900">Service Provider Details</h3>
                    <button
                        onClick={onClose}
                        className="p-1 hover:bg-gray-200 rounded-lg transition-colors"
                    >
                        <X size={20} className="text-gray-600" />
                    </button>
                </div>

                {/* Content */}
                <div className="p-6 overflow-y-auto max-h-[calc(90vh-80px)]">
                    <div className="space-y-6">
                        {/* Personal Information */}
                        <div>
                            <h4 className="text-sm font-semibold text-gray-700 uppercase mb-3 flex items-center gap-2">
                                <User size={16} />
                                Personal Information
                            </h4>
                            <div className="bg-gray-50 rounded-lg p-4 grid grid-cols-2 gap-4">
                                <div>
                                    <p className="text-xs text-gray-500 mb-1">First Name</p>
                                    <p className="text-sm font-medium text-gray-900">{provider.first_name || 'N/A'}</p>
                                </div>
                                <div>
                                    <p className="text-xs text-gray-500 mb-1">Last Name</p>
                                    <p className="text-sm font-medium text-gray-900">{provider.last_name || 'N/A'}</p>
                                </div>
                                <div>
                                    <p className="text-xs text-gray-500 mb-1 flex items-center gap-1">
                                        <Mail size={12} />
                                        Email
                                    </p>
                                    <p className="text-sm font-medium text-gray-900">{provider.email || 'N/A'}</p>
                                </div>
                                <div>
                                    <p className="text-xs text-gray-500 mb-1 flex items-center gap-1">
                                        <Phone size={12} />
                                        Phone
                                    </p>
                                    <p className="text-sm font-medium text-gray-900">{provider.phone || 'N/A'}</p>
                                </div>
                            </div>
                        </div>

                        {/* Professional Details */}
                        <div>
                            <h4 className="text-sm font-semibold text-gray-700 uppercase mb-3 flex items-center gap-2">
                                <Building size={16} />
                                Professional Details
                            </h4>
                            <div className="bg-gray-50 rounded-lg p-4 grid grid-cols-2 gap-4">
                                <div>
                                    <p className="text-xs text-gray-500 mb-1">Provider Name</p>
                                    <p className="text-sm font-medium text-gray-900">{provider.provider_name || 'N/A'}</p>
                                </div>
                                <div>
                                    <p className="text-xs text-gray-500 mb-1 flex items-center gap-1">
                                        <Building2 size={12} />
                                        Clinic/Practice Name
                                    </p>
                                    <p className="text-sm font-medium text-gray-900">{provider.group || 'N/A'}</p>
                                </div>
                                <div>
                                    <p className="text-xs text-gray-500 mb-1 flex items-center gap-1">
                                        <ShieldCheck size={12} />
                                        NPI Type
                                    </p>
                                    <p className="text-sm font-medium text-gray-900">{provider.npi_type || 'N/A'}</p>
                                </div>
                                {getNPIDisplay()}
                                <div>
                                    <p className="text-xs text-gray-500 mb-1 flex items-center gap-1">
                                        <Hash size={12} />
                                        EIN (Tax ID)
                                    </p>
                                    <p className="text-sm font-medium text-gray-900">{provider.ein || 'N/A'}</p>
                                </div>
                            </div>
                        </div>

                        {/* Location */}
                        <div>
                            <h4 className="text-sm font-semibold text-gray-700 uppercase mb-3 flex items-center gap-2">
                                <MapPin size={16} />
                                Location
                            </h4>
                            <div className="bg-gray-50 rounded-lg p-4 grid grid-cols-2 gap-4">
                                <div>
                                    <p className="text-xs text-gray-500 mb-1">Street Address</p>
                                    <p className="text-sm font-medium text-gray-900">{provider.street || 'N/A'}</p>
                                </div>
                                <div>
                                    <p className="text-xs text-gray-500 mb-1">City</p>
                                    <p className="text-sm font-medium text-gray-900">{provider.city || 'N/A'}</p>
                                </div>
                                <div>
                                    <p className="text-xs text-gray-500 mb-1">State</p>
                                    <p className="text-sm font-medium text-gray-900">{provider.state || 'N/A'}</p>
                                </div>
                                <div>
                                    <p className="text-xs text-gray-500 mb-1">Zip Code</p>
                                    <p className="text-sm font-medium text-gray-900">{provider.zip_code || 'N/A'}</p>
                                </div>
                            </div>
                        </div>

                        {/* Status Information */}
                        <div>
                            <h4 className="text-sm font-semibold text-gray-700 uppercase mb-3">Status Information</h4>
                            <div className="bg-gray-50 rounded-lg p-4 grid grid-cols-2 gap-4">
                                <div>
                                    <p className="text-xs text-gray-500 mb-2">Admin Approval</p>
                                    {getApprovalBadge(provider.approval_status)}
                                </div>
                                <div>
                                    <p className="text-xs text-gray-500 mb-2">Status</p>
                                    {getStatusBadge(provider.status)}
                                </div>
                                <div>
                                    <p className="text-xs text-gray-500 mb-1 flex items-center gap-1">
                                        <Calendar size={12} />
                                        Created At
                                    </p>
                                    <p className="text-sm font-medium text-gray-900">{formatDate(provider.created_at)}</p>
                                </div>
                                {provider.updated_at && (
                                    <div>
                                        <p className="text-xs text-gray-500 mb-1 flex items-center gap-1">
                                            <Calendar size={12} />
                                            Updated At
                                        </p>
                                        <p className="text-sm font-medium text-gray-900">{formatDate(provider.updated_at)}</p>
                                    </div>
                                )}
                            </div>
                        </div>
                    </div>
                </div>

                {/* Footer */}
                <div className="px-6 py-4 bg-gray-50 border-t border-gray-200 flex justify-end">
                    <button
                        onClick={onClose}
                        className="px-5 py-2.5 rounded-lg bg-gray-900 text-white font-medium text-sm hover:bg-gray-800 transition-colors"
                    >
                        Close
                    </button>
                </div>
            </div>
        </div>
    );
};

export default ServiceProviderDetailModal;
