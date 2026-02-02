"use client";

import React from "react";
import { X, User, Mail, Phone, Hash, Calendar, ShieldCheck, Building, MapPin } from "lucide-react";

const ViewManufacturerModal = ({ isOpen, onClose, manufacturer }) => {
    if (!isOpen || !manufacturer) return null;

    const DetailItem = ({ icon: Icon, label, value }) => (
        <div className="flex items-start gap-3 p-3 bg-slate-50 rounded-xl">
            <div className="mt-0.5 text-slate-400">
                <Icon size={18} />
            </div>
            <div>
                <p className="text-xs font-semibold text-slate-400 uppercase tracking-wider">{label}</p>
                <p className="text-sm font-medium text-slate-700">{value || "N/A"}</p>
            </div>
        </div>
    );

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

    return (
        <div className="fixed inset-0 z-[110] flex items-center justify-center p-4">
            <div className="absolute inset-0 bg-black/50 backdrop-blur-sm" onClick={onClose} />
            <div className="relative bg-white rounded-2xl shadow-2xl w-full max-w-2xl max-h-[90vh] overflow-hidden flex flex-col">
                <div className="flex items-center justify-between p-6 border-b">
                    <h2 className="text-xl font-bold text-slate-900">Manufacturer Details</h2>
                    <button onClick={onClose} className="p-2 hover:bg-slate-100 rounded-full transition-colors">
                        <X size={20} />
                    </button>
                </div>

                <div className="flex-1 overflow-y-auto p-6 space-y-6">
                    {/* Personal Information */}
                    <div className="space-y-3">
                        <h3 className="text-sm font-bold text-slate-900 border-l-4 border-blue-500 pl-3">Personal Information</h3>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            <DetailItem icon={User} label="Full Name" value={`${manufacturer.first_name || ''} ${manufacturer.last_name || ''}`} />
                            <DetailItem icon={Mail} label="Email Address" value={manufacturer.email} />
                            <DetailItem icon={Phone} label="Phone Number" value={manufacturer.phone_number} />
                            {/* <DetailItem icon={User} label="Username" value={manufacturer.username} /> */}
                        </div>
                    </div>

                    {/* Company Information */}
                    <div className="space-y-3">
                        <h3 className="text-sm font-bold text-slate-900 border-l-4 border-blue-500 pl-3">Company Information</h3>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            <DetailItem icon={Building} label="Company Name" value={manufacturer.company_name} />
                            <DetailItem icon={MapPin} label="Street Address" value={manufacturer.street_address} />
                            <DetailItem icon={MapPin} label="City" value={manufacturer.city} />
                            <div className="grid grid-cols-2 gap-4">
                                <DetailItem icon={MapPin} label="State" value={manufacturer.state} />
                                <DetailItem icon={MapPin} label="Zip Code" value={manufacturer.zip_code} />
                            </div>
                        </div>
                    </div>

                    {/* Account Information */}
                    <div className="space-y-3">
                        <h3 className="text-sm font-bold text-slate-900 border-l-4 border-blue-500 pl-3">Account Information</h3>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            <DetailItem icon={Hash} label="Manufacturer ID" value={manufacturer.id} />
                            <DetailItem icon={Calendar} label="Date Joined" value={formatDate(manufacturer.date_joined)} />
                            <div className="flex items-start gap-3 p-3 bg-slate-50 rounded-xl">
                                <div className="mt-0.5 text-slate-400">
                                    <ShieldCheck size={18} />
                                </div>
                                <div>
                                    <p className="text-xs font-semibold text-slate-400 uppercase tracking-wider">Account Status</p>
                                    <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium mt-1 ${manufacturer.is_active
                                        ? 'bg-green-100 text-green-800'
                                        : 'bg-red-100 text-red-800'
                                        }`}>
                                        {manufacturer.is_active ? 'Active' : 'Inactive'}
                                    </span>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                <div className="p-6 border-t bg-slate-50 flex justify-end">
                    <button onClick={onClose} className="px-6 py-2 bg-slate-800 text-white rounded-lg text-sm font-semibold hover:bg-slate-900 transition-colors">
                        Close
                    </button>
                </div>
            </div>
        </div>
    );
};

export default ViewManufacturerModal;
