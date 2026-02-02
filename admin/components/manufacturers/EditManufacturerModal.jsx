import React, { useState, useEffect, useMemo } from 'react';
import { X } from 'lucide-react';
import { useUpdateManufacturer } from '@/lib/hooks/useManufacturers';
import toast from 'react-hot-toast';
import { getStateAndCityPicklist } from '@/data/data';

const EditManufacturerModal = ({ isOpen, onClose, onSuccess, manufacturer }) => {
    const [formData, setFormData] = useState({
        first_name: '',
        last_name: '',
        email: '',
        phone_number: '',
        company_name: '',
        street_address: '',
        city: '',
        state: '',
        zip_code: '',
    });
    const [errors, setErrors] = useState({});

    const updateMutation = useUpdateManufacturer();

    // Get states list
    const stateAndCityData = useMemo(() => getStateAndCityPicklist(), []);
    const statesList = useMemo(() => Object.keys(stateAndCityData), [stateAndCityData]);

    useEffect(() => {
        if (manufacturer) {
            setFormData({
                first_name: manufacturer.first_name || '',
                last_name: manufacturer.last_name || '',
                email: manufacturer.email || '',
                phone_number: manufacturer.phone_number || '',
                company_name: manufacturer.company_name || '',
                street_address: manufacturer.street_address || '',
                city: manufacturer.city || '',
                state: manufacturer.state || '',
                zip_code: manufacturer.zip_code || '',
            });
        }
    }, [manufacturer]);

    if (!isOpen || !manufacturer) return null;

    // Validation
    const validate = () => {
        const newErrors = {};

        // Required fields
        if (!formData.first_name.trim()) newErrors.first_name = 'First name is required';
        if (!formData.last_name.trim()) newErrors.last_name = 'Last name is required';

        // Email
        if (!formData.email.trim()) {
            newErrors.email = 'Email is required';
        } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
            newErrors.email = 'Invalid email format';
        }

        if (!formData.phone_number.trim()) newErrors.phone_number = 'Phone number is required';
        if (!formData.company_name.trim()) newErrors.company_name = 'Company name is required';
        if (!formData.street_address.trim()) newErrors.street_address = 'Street address is required';
        if (!formData.city.trim()) newErrors.city = 'City is required';
        if (!formData.state) newErrors.state = 'State is required';
        if (!formData.zip_code.trim()) newErrors.zip_code = 'Zip code is required';

        setErrors(newErrors);
        return Object.keys(newErrors).length === 0;
    };

    // Handle input change
    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
        // Clear error for this field
        if (errors[name]) {
            setErrors(prev => ({ ...prev, [name]: '' }));
        }
    };

    // Handle submit
    const handleSubmit = async (e) => {
        e.preventDefault();

        if (!validate()) return;

        try {
            await updateMutation.mutateAsync({
                id: manufacturer.id,
                ...formData
            });
            toast.success('Manufacturer updated successfully!');

            setErrors({});
            onSuccess();
            onClose();
        } catch (error) {
            console.log('EditManufacturerModal error:', error);

            let errorMessage = 'Failed to update manufacturer';

            try {
                let data = error?.response?.data;

                if (!data) {
                    errorMessage = error?.message || errorMessage;
                    toast.error(errorMessage);
                    return;
                }

                // Parse JSON strings (handle double-encoding)
                while (typeof data === 'string') {
                    try {
                        data = JSON.parse(data);
                    } catch {
                        errorMessage = data;
                        break;
                    }
                }

                if (typeof data === 'object' && data !== null) {
                    const getFirstString = (val) => {
                        if (typeof val === 'string') return val;
                        if (Array.isArray(val)) return val[0] || '';
                        return JSON.stringify(val);
                    };

                    if (data.error) errorMessage = getFirstString(data.error);
                    else if (data.message) errorMessage = getFirstString(data.message);
                    else if (data.detail) errorMessage = getFirstString(data.detail);
                    else if (data.non_field_errors) errorMessage = getFirstString(data.non_field_errors);
                    else {
                        const firstKey = Object.keys(data)[0];
                        if (firstKey) {
                            const fieldName = firstKey.charAt(0).toUpperCase() + firstKey.slice(1).replace(/_/g, ' ');
                            errorMessage = `${fieldName}: ${getFirstString(data[firstKey])}`;
                        }
                    }
                }
            } catch (parseError) {
                console.error('Error parsing error message:', parseError);
            }

            toast.error(errorMessage);
        }
    };

    return (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
            {/* Backdrop */}
            <div className="absolute inset-0 bg-black/50 backdrop-blur-sm" onClick={onClose} />

            {/* Modal Content */}
            <div className="relative bg-white rounded-2xl shadow-2xl w-full max-w-2xl max-h-[90vh] overflow-hidden flex flex-col">
                {/* Header */}
                <div className="flex items-center justify-between p-6 border-b">
                    <h2 className="text-xl font-bold text-slate-900">Edit Manufacturer</h2>
                    <button
                        onClick={onClose}
                        disabled={updateMutation.isPending}
                        className="p-2 hover:bg-slate-100 rounded-full transition-colors disabled:opacity-50"
                    >
                        <X size={20} />
                    </button>
                </div>

                {/* Form */}
                <form onSubmit={handleSubmit} className="flex-1 overflow-y-auto p-6">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        {/* First Name */}
                        <div>
                            <label className="block text-sm font-semibold text-slate-700 mb-2">
                                First Name <span className="text-red-500">*</span>
                            </label>
                            <input
                                type="text"
                                name="first_name"
                                value={formData.first_name}
                                onChange={handleChange}
                                className={`w-full px-4 py-2 border rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/20 ${errors.first_name ? 'border-red-500' : 'border-gray-300'}`}
                                placeholder="Enter first name"
                            />
                            {errors.first_name && <p className="text-red-500 text-xs mt-1">{errors.first_name}</p>}
                        </div>

                        {/* Last Name */}
                        <div>
                            <label className="block text-sm font-semibold text-slate-700 mb-2">
                                Last Name <span className="text-red-500">*</span>
                            </label>
                            <input
                                type="text"
                                name="last_name"
                                value={formData.last_name}
                                onChange={handleChange}
                                className={`w-full px-4 py-2 border rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/20 ${errors.last_name ? 'border-red-500' : 'border-gray-300'}`}
                                placeholder="Enter last name"
                            />
                            {errors.last_name && <p className="text-red-500 text-xs mt-1">{errors.last_name}</p>}
                        </div>

                        {/* Email */}
                        <div>
                            <label className="block text-sm font-semibold text-slate-700 mb-2">
                                Email <span className="text-red-500">*</span>
                            </label>
                            <input
                                type="email"
                                name="email"
                                value={formData.email}
                                onChange={handleChange}
                                className={`w-full px-4 py-2 border rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/20 ${errors.email ? 'border-red-500' : 'border-gray-300'}`}
                                placeholder="manufacturer@example.com"
                            />
                            {errors.email && <p className="text-red-500 text-xs mt-1">{errors.email}</p>}
                        </div>

                        {/* Phone Number */}
                        <div>
                            <label className="block text-sm font-semibold text-slate-700 mb-2">
                                Phone Number <span className="text-red-500">*</span>
                            </label>
                            <input
                                type="tel"
                                name="phone_number"
                                value={formData.phone_number}
                                onChange={handleChange}
                                className={`w-full px-4 py-2 border rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/20 ${errors.phone_number ? 'border-red-500' : 'border-gray-300'}`}
                                placeholder="+1-555-123-4567"
                            />
                            {errors.phone_number && <p className="text-red-500 text-xs mt-1">{errors.phone_number}</p>}
                        </div>

                        {/* Company Name */}
                        <div>
                            <label className="block text-sm font-semibold text-slate-700 mb-2">
                                Company Name <span className="text-red-500">*</span>
                            </label>
                            <input
                                type="text"
                                name="company_name"
                                value={formData.company_name}
                                onChange={handleChange}
                                className={`w-full px-4 py-2 border rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/20 ${errors.company_name ? 'border-red-500' : 'border-gray-300'}`}
                                placeholder="Company Name"
                            />
                            {errors.company_name && <p className="text-red-500 text-xs mt-1">{errors.company_name}</p>}
                        </div>

                        {/* Street Address */}
                        <div>
                            <label className="block text-sm font-semibold text-slate-700 mb-2">
                                Street Address <span className="text-red-500">*</span>
                            </label>
                            <input
                                type="text"
                                name="street_address"
                                value={formData.street_address}
                                onChange={handleChange}
                                className={`w-full px-4 py-2 border rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/20 ${errors.street_address ? 'border-red-500' : 'border-gray-300'}`}
                                placeholder="Street Address"
                            />
                            {errors.street_address && <p className="text-red-500 text-xs mt-1">{errors.street_address}</p>}
                        </div>

                        {/* City */}
                        <div>
                            <label className="block text-sm font-semibold text-slate-700 mb-2">
                                City <span className="text-red-500">*</span>
                            </label>
                            <input
                                type="text"
                                name="city"
                                value={formData.city}
                                onChange={handleChange}
                                className={`w-full px-4 py-2 border rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/20 ${errors.city ? 'border-red-500' : 'border-gray-300'}`}
                                placeholder="City"
                            />
                            {errors.city && <p className="text-red-500 text-xs mt-1">{errors.city}</p>}
                        </div>

                        {/* State Dropdown */}
                        <div>
                            <label className="block text-sm font-semibold text-slate-700 mb-2">
                                State <span className="text-red-500">*</span>
                            </label>
                            <select
                                name="state"
                                value={formData.state}
                                onChange={handleChange}
                                className={`w-full px-4 py-2 border rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/20 ${errors.state ? 'border-red-500' : 'border-gray-300'}`}
                            >
                                <option value="">Select State</option>
                                {statesList.map(state => (
                                    <option key={state} value={state}>{state}</option>
                                ))}
                            </select>
                            {errors.state && <p className="text-red-500 text-xs mt-1">{errors.state}</p>}
                        </div>

                        {/* Zip Code */}
                        <div>
                            <label className="block text-sm font-semibold text-slate-700 mb-2">
                                Zip Code <span className="text-red-500">*</span>
                            </label>
                            <input
                                type="text"
                                name="zip_code"
                                value={formData.zip_code}
                                onChange={handleChange}
                                className={`w-full px-4 py-2 border rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/20 ${errors.zip_code ? 'border-red-500' : 'border-gray-300'}`}
                                placeholder="Zip Code"
                            />
                            {errors.zip_code && <p className="text-red-500 text-xs mt-1">{errors.zip_code}</p>}
                        </div>
                    </div>
                </form>

                {/* Footer */}
                <div className="p-6 border-t bg-slate-50 flex justify-end gap-3">
                    <button
                        type="button"
                        onClick={onClose}
                        disabled={updateMutation.isPending}
                        className="px-6 py-2 border border-gray-300 rounded-lg text-sm font-semibold text-gray-700 hover:bg-gray-50 transition-colors disabled:opacity-50"
                    >
                        Cancel
                    </button>
                    <button
                        onClick={handleSubmit}
                        disabled={updateMutation.isPending}
                        className="px-6 py-2 bg-[#00152D] text-white rounded-lg text-sm font-semibold hover:bg-[#163558] transition-colors disabled:opacity-50 flex items-center gap-2"
                    >
                        {updateMutation.isPending ? (
                            <>
                                <svg className="animate-spin h-4 w-4" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                                </svg>
                                Updating...
                            </>
                        ) : (
                            'Update Manufacturer'
                        )}
                    </button>
                </div>
            </div>
        </div>
    );
};

export default EditManufacturerModal;
