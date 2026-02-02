"use client";

import React, { useState, useEffect } from 'react';
import { User, Mail, Hash, Calendar, ShieldCheck, Phone, Building, MapPin } from 'lucide-react';

import { getManufacturerProfile } from '@/manufacturer/lib/api/manufacturerApi';

const ManufacturerProfile = () => {
    const [manufacturerData, setManufacturerData] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchProfile = async () => {
            // Get manufacturer ID from localStorage
            const userStr = localStorage.getItem('manufacturer_user');
            if (userStr) {
                try {
                    const user = JSON.parse(userStr);
                    if (user && user.id) {
                        try {
                            console.log('Fetching profile for ID:', user.id);
                            const response = await getManufacturerProfile(user.id);
                            console.log('API Response:', response);

                            // Set data from API response
                            // User provided structure: { message: "...", data: { ... } }
                            if (response && response.data) {
                                console.log('Setting data from response.data');
                                setManufacturerData(response.data);
                            } else {
                                console.log('Setting data from response (fallback)');
                                // Fallback to local storage if API response structure differs but still returns something
                                setManufacturerData(response);
                            }
                        } catch (err) {
                            console.error('Error fetching manufacturer profile:', err);
                            // Fallback to local storage data if API fails
                            setManufacturerData(user);
                        }
                    }
                } catch (error) {
                    console.error('Error parsing manufacturer_user:', error);
                }
            }
            setLoading(false);
        };

        fetchProfile();
    }, []);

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
        });
    };

    if (!manufacturerData) {
        return (
            <div className="bg-white rounded-xl border border-slate-200 p-12 text-center">
                <p className="text-slate-500">Loading profile...</p>
            </div>
        );
    }

    return (
        <div className="space-y-6">
            {/* Header */}
            <div>
                <h2 className="text-2xl font-bold text-slate-900">Profile</h2>
                <p className="text-slate-600 mt-1">View your manufacturer account information</p>
            </div>

            {/* Profile Card */}
            <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
                <div className="p-6 border-b border-slate-100 bg-gradient-to-r from-blue-50 to-cyan-50">
                    <div className="flex items-center gap-4">
                        <div className="w-20 h-20 rounded-full bg-white border-4 border-white shadow-lg flex items-center justify-center">
                            <User size={40} className="text-slate-600" />
                        </div>
                        <div>
                            <h3 className="text-2xl font-bold text-slate-900">
                                {manufacturerData.first_name} {manufacturerData.last_name}
                            </h3>
                            <p className="text-slate-600">{manufacturerData.email}</p>
                        </div>
                    </div>
                </div>

                <div className="p-6 space-y-6">
                    {/* Personal Information */}
                    <div>
                        <h4 className="text-sm font-bold text-slate-900 border-l-4 border-blue-500 pl-3 mb-4">
                            Personal Information
                        </h4>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            <DetailItem
                                icon={User}
                                label="Full Name"
                                value={`${manufacturerData.first_name || ''} ${manufacturerData.last_name || ''}`}
                            />
                            <DetailItem
                                icon={Mail}
                                label="Email Address"
                                value={manufacturerData.email}
                            />
                            <DetailItem icon={Phone} label="Phone Number" value={manufacturerData.phone_number} />
                            {/* <DetailItem 
                                icon={User}
                                label="Username"
                                value={manufacturerData.username}
                            /> */}
                        </div>
                    </div>

                    {/* Company Information */}
                    <div>
                        <h4 className="text-sm font-bold text-slate-900 border-l-4 border-blue-500 pl-3 mb-4">
                            Company Information
                        </h4>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            <DetailItem icon={Building} label="Company Name" value={manufacturerData.company_name} />
                            <DetailItem icon={MapPin} label="Street Address" value={manufacturerData.street_address} />
                            <DetailItem icon={MapPin} label="City" value={manufacturerData.city} />
                            <div className="grid grid-cols-2 gap-4">
                                <DetailItem icon={MapPin} label="State" value={manufacturerData.state} />
                                <DetailItem icon={MapPin} label="Zip Code" value={manufacturerData.zip_code} />
                            </div>
                        </div>
                    </div>

                    {/* Account Information of */}
                    <div>
                        <h4 className="text-sm font-bold text-slate-900 border-l-4 border-blue-500 pl-3 mb-4">
                            Account Information
                        </h4>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            <DetailItem
                                icon={Hash}
                                label="Manufacturer ID"
                                value={manufacturerData.id}
                            />
                            <DetailItem
                                icon={Calendar}
                                label="Date Joined"
                                value={formatDate(manufacturerData.date_joined)}
                            />
                            <div className="flex items-start gap-3 p-3 bg-slate-50 rounded-xl">
                                <div className="mt-0.5 text-slate-400">
                                    <ShieldCheck size={18} />
                                </div>
                                <div>
                                    <p className="text-xs font-semibold text-slate-400 uppercase tracking-wider">Account Status</p>
                                    <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium mt-1 ${manufacturerData.is_active
                                        ? 'bg-green-100 text-green-800'
                                        : 'bg-red-100 text-red-800'
                                        }`}>
                                        {manufacturerData.is_active ? 'Active' : 'Inactive'}
                                    </span>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default ManufacturerProfile;
