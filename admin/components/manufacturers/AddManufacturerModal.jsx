import React, { useState, useMemo } from 'react';
import { X, Eye, EyeOff } from 'lucide-react';
import { useCreateManufacturer } from '@/lib/hooks/useManufacturers';
import toast from 'react-hot-toast';
import { getStateAndCityPicklist } from '@/data/data';

const AddManufacturerModal = ({ isOpen, onClose, onSuccess }) => {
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
        password: '',
        confirm_password: '',
    });
    const [errors, setErrors] = useState({});
    const [showPassword, setShowPassword] = useState(false);
    const [showConfirmPassword, setShowConfirmPassword] = useState(false);

    const createMutation = useCreateManufacturer();

    // Get states list
    const stateAndCityData = useMemo(() => getStateAndCityPicklist(), []);
    const statesList = useMemo(() => Object.keys(stateAndCityData), [stateAndCityData]);

    if (!isOpen) return null;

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

        // Password
        if (!formData.password) {
            newErrors.password = 'Password is required';
        } else if (formData.password.length < 8) {
            newErrors.password = 'Password must be at least 8 characters';
        } else if (!/(?=.*[a-z])(?=.*[A-Z])(?=.*\d)/.test(formData.password)) {
            newErrors.password = 'Password must contain uppercase, lowercase, and number';
        }

        // Confirm password
        if (!formData.confirm_password) {
            newErrors.confirm_password = 'Please confirm your password';
        } else if (formData.password !== formData.confirm_password) {
            newErrors.confirm_password = 'Passwords do not match';
        }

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
            // Remove confirm_password before sending to API
            const { confirm_password, ...dataToSend } = formData;

            await createMutation.mutateAsync(dataToSend);
            toast.success('Manufacturer created successfully!');

            // Reset form
            setFormData({
                first_name: '',
                last_name: '',
                email: '',
                phone_number: '',
                company_name: '',
                street_address: '',
                city: '',
                state: '',
                zip_code: '',
                password: '',
                confirm_password: '',
            });
            setErrors({});

            onSuccess();
        }catch (error) {
    console.log('AddManufacturerModal error:', error);
    
    let errorMessage = 'Failed to create manufacturer';

    try {
        let data = error?.response?.data;
        
        if (!data) {
            errorMessage = error?.message || errorMessage;
            toast.error(errorMessage);
            return;
        }

        console.log('Raw data type:', typeof data);
        console.log('Raw data value:', data);

        // Parse JSON strings (handle double-encoding)
        while (typeof data === 'string') {
            try {
                data = JSON.parse(data);
                console.log('After parsing:', data);
            } catch {
                // If parsing fails, it's a plain string message
                errorMessage = data;
                break;
            }
        }

        // Extract message from object
        if (typeof data === 'object' && data !== null) {
            // Helper to get first string value
            const getFirstString = (val) => {
                if (typeof val === 'string') return val;
                if (Array.isArray(val)) return val[0] || '';
                return JSON.stringify(val);
            };

            // Check common error keys
            if (data.error) {
                errorMessage = getFirstString(data.error);
            } else if (data.message) {
                errorMessage = getFirstString(data.message);
            } else if (data.detail) {
                errorMessage = getFirstString(data.detail);
            } else if (data.non_field_errors) {
                errorMessage = getFirstString(data.non_field_errors);
            } else {
                // Field-specific errors
                const firstKey = Object.keys(data)[0];
                if (firstKey) {
                    const fieldName = firstKey.charAt(0).toUpperCase() + 
                                    firstKey.slice(1).replace(/_/g, ' ');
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

    // Handle close
    const handleClose = () => {
        if (!createMutation.isPending) {
            setFormData({
                first_name: '',
                last_name: '',
                email: '',
                phone_number: '',
                company_name: '',
                street_address: '',
                city: '',
                state: '',
                zip_code: '',
                password: '',
                confirm_password: '',
            });
            setErrors({});
            onClose();
        }
    };

    return (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
            {/* Backdrop */}
            <div className="absolute inset-0 bg-black/50 backdrop-blur-sm" onClick={handleClose} />

            {/* Modal Content */}
            <div className="relative bg-white rounded-2xl shadow-2xl w-full max-w-2xl max-h-[90vh] overflow-hidden flex flex-col">
                {/* Header */}
                <div className="flex items-center justify-between p-6 border-b">
                    <h2 className="text-xl font-bold text-slate-900">Add New Manufacturer</h2>
                    <button
                        onClick={handleClose}
                        disabled={createMutation.isPending}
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
                                className={`w-full px-4 py-2 border rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/20 ${errors.first_name ? 'border-red-500' : 'border-gray-300'
                                    }`}
                                placeholder="Enter first name"
                            />
                            {errors.first_name && (
                                <p className="text-red-500 text-xs mt-1">{errors.first_name}</p>
                            )}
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
                                className={`w-full px-4 py-2 border rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/20 ${errors.last_name ? 'border-red-500' : 'border-gray-300'
                                    }`}
                                placeholder="Enter last name"
                            />
                            {errors.last_name && (
                                <p className="text-red-500 text-xs mt-1">{errors.last_name}</p>
                            )}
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
                                className={`w-full px-4 py-2 border rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/20 ${errors.email ? 'border-red-500' : 'border-gray-300'
                                    }`}
                                placeholder="manufacturer@example.com"
                            />
                            {errors.email && (
                                <p className="text-red-500 text-xs mt-1">{errors.email}</p>
                            )}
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
                                className={`w-full px-4 py-2 border rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/20 ${errors.phone_number ? 'border-red-500' : 'border-gray-300'
                                    }`}
                                placeholder="+1-555-123-4567"
                            />
                            {errors.phone_number && (
                                <p className="text-red-500 text-xs mt-1">{errors.phone_number}</p>
                            )}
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
                                className={`w-full px-4 py-2 border rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/20 ${errors.company_name ? 'border-red-500' : 'border-gray-300'
                                    }`}
                                placeholder="Company Name"
                            />
                            {errors.company_name && (
                                <p className="text-red-500 text-xs mt-1">{errors.company_name}</p>
                            )}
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
                                className={`w-full px-4 py-2 border rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/20 ${errors.street_address ? 'border-red-500' : 'border-gray-300'
                                    }`}
                                placeholder="Street Address"
                            />
                            {errors.street_address && (
                                <p className="text-red-500 text-xs mt-1">{errors.street_address}</p>
                            )}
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
                                className={`w-full px-4 py-2 border rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/20 ${errors.city ? 'border-red-500' : 'border-gray-300'
                                    }`}
                                placeholder="City"
                            />
                            {errors.city && (
                                <p className="text-red-500 text-xs mt-1">{errors.city}</p>
                            )}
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
                                className={`w-full px-4 py-2 border rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/20 ${errors.state ? 'border-red-500' : 'border-gray-300'
                                    }`}
                            >
                                <option value="">Select State</option>
                                {statesList.map(state => (
                                    <option key={state} value={state}>{state}</option>
                                ))}
                            </select>
                            {errors.state && (
                                <p className="text-red-500 text-xs mt-1">{errors.state}</p>
                            )}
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
                                className={`w-full px-4 py-2 border rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/20 ${errors.zip_code ? 'border-red-500' : 'border-gray-300'
                                    }`}
                                placeholder="Zip Code"
                            />
                            {errors.zip_code && (
                                <p className="text-red-500 text-xs mt-1">{errors.zip_code}</p>
                            )}
                        </div>

                        {/* Password */}
                        <div>
                            <label className="block text-sm font-semibold text-slate-700 mb-2">
                                Password <span className="text-red-500">*</span>
                            </label>
                            <div className="relative">
                                <input
                                    type={showPassword ? 'text' : 'password'}
                                    name="password"
                                    value={formData.password}
                                    onChange={handleChange}
                                    className={`w-full px-4 py-2 border rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/20 pr-10 ${errors.password ? 'border-red-500' : 'border-gray-300'
                                        }`}
                                    placeholder="Enter password"
                                />
                                <button
                                    type="button"
                                    onClick={() => setShowPassword(!showPassword)}
                                    className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600"
                                >
                                    {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                                </button>
                            </div>
                            {errors.password && (
                                <p className="text-red-500 text-xs mt-1">{errors.password}</p>
                            )}
                        </div>

                        {/* Confirm Password */}
                        <div>
                            <label className="block text-sm font-semibold text-slate-700 mb-2">
                                Confirm Password <span className="text-red-500">*</span>
                            </label>
                            <div className="relative">
                                <input
                                    type={showConfirmPassword ? 'text' : 'password'}
                                    name="confirm_password"
                                    value={formData.confirm_password}
                                    onChange={handleChange}
                                    className={`w-full px-4 py-2 border rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/20 pr-10 ${errors.confirm_password ? 'border-red-500' : 'border-gray-300'
                                        }`}
                                    placeholder="Confirm password"
                                />
                                <button
                                    type="button"
                                    onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                                    className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600"
                                >
                                    {showConfirmPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                                </button>
                            </div>
                            {errors.confirm_password && (
                                <p className="text-red-500 text-xs mt-1">{errors.confirm_password}</p>
                            )}
                        </div>
                    </div>

                    {/* Password Requirements */}
                    <div className="mt-4 p-3 bg-blue-50 rounded-lg">
                        <p className="text-xs font-semibold text-blue-900 mb-1">Password Requirements:</p>
                        <ul className="text-xs text-blue-700 space-y-0.5 list-disc list-inside">
                            <li>At least 8 characters long</li>
                            <li>Contains uppercase and lowercase letters</li>
                            <li>Contains at least one number</li>
                        </ul>
                    </div>
                </form>

                {/* Footer */}
                <div className="p-6 border-t bg-slate-50 flex justify-end gap-3">
                    <button
                        type="button"
                        onClick={handleClose}
                        disabled={createMutation.isPending}
                        className="px-6 py-2 border border-gray-300 rounded-lg text-sm font-semibold text-gray-700 hover:bg-gray-50 transition-colors disabled:opacity-50"
                    >
                        Cancel
                    </button>
                    <button
                        onClick={handleSubmit}
                        disabled={createMutation.isPending}
                        className="px-6 py-2 bg-[#00152D] text-white rounded-lg text-sm font-semibold hover:bg-[#163558] transition-colors disabled:opacity-50 flex items-center gap-2"
                    >
                        {createMutation.isPending ? (
                            <>
                                <svg className="animate-spin h-4 w-4" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                                </svg>
                                Creating...
                            </>
                        ) : (
                            'Create Manufacturer'
                        )}
                    </button>
                </div>
            </div>
        </div>
    );
};

export default AddManufacturerModal;
