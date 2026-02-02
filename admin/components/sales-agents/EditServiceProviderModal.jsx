/**
 * Edit Service Provider Modal (Under Sales Agent)
 * Allows editing of service provider details created by sales agents
 */

import React, { useState, useMemo, useEffect } from 'react';
import { X, Save, ShieldCheck, Hash, MapPin, User, Mail, Phone, ChevronDown, Building2 } from 'lucide-react';
import { updateServiceProvider } from '@/lib/api/serviceProviderApi';
import toast from 'react-hot-toast';
import { getStateAndCityPicklist } from '@/data/data';
import {
    getFieldError,
    getKeyboardHandlers,
    getFieldCharacterLimit,
    isValidEmail,
    isValidPhone,
    isValidName,
} from '@/lib/utils/validation';

// InputField component
const InputField = ({ label, name, type = "text", icon: Icon, value, onChange, onBlur, error, touched }) => {
    const hasError = touched && error;
    const maxLength = getFieldCharacterLimit(name);
    const handlers = getKeyboardHandlers(name, maxLength);

    return (
        <div className="space-y-1.5">
            <label className="text-xs font-bold text-slate-500 uppercase tracking-wider pl-1">{label}</label>
            <div className="relative">
                {Icon && <div className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"><Icon size={16} /></div>}
                <input
                    type={type}
                    name={name}
                    value={value || ""}
                    onChange={onChange}
                    onBlur={onBlur}
                    maxLength={maxLength}
                    {...handlers}
                    className={`w-full bg-slate-50 border ${hasError ? 'border-red-500' : 'border-slate-200'} rounded-xl py-2.5 ${Icon ? 'pl-10' : 'pl-4'} pr-4 text-sm focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 outline-none transition-all`}
                />
            </div>
            {hasError && <p className="text-xs text-red-500 pl-1">{error}</p>}
        </div>
    );
};

const EditServiceProviderModal = ({ isOpen, onClose, provider, salesAgentId, onSuccess }) => {
    const [formData, setFormData] = useState({
        first_name: '',
        last_name: '',
        email: '',
        phone: '',
        provider_name: '',
        group: '',
        npi_type: '',
        npin: '',
        personal_npin: '',
        ein: '',
        street: '',
        city: '',
        state: '',
        zip_code: '',
    });
    const [errors, setErrors] = useState({});
    const [touched, setTouched] = useState({});
    const [isSubmitting, setIsSubmitting] = useState(false);

    // State data
    const stateAndCityData = useMemo(() => getStateAndCityPicklist(), []);
    const statesList = useMemo(() => Object.keys(stateAndCityData), [stateAndCityData]);

    // Initialize form data when provider changes
    useEffect(() => {
        if (provider) {
            setFormData({
                first_name: provider.first_name || '',
                last_name: provider.last_name || '',
                email: provider.email || '',
                phone: provider.phone || '',
                provider_name: provider.provider_name || '',
                group: provider.group || '',
                npi_type: provider.npi_type || '',
                npin: provider.npin || '',
                personal_npin: provider.personal_npin || '',
                ein: provider.ein || '',
                street: provider.street || '',
                city: provider.city || '',
                state: provider.state || '',
                zip_code: provider.zip_code || '',
            });
        }
    }, [provider]);

    if (!isOpen || !provider) return null;

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({
            ...prev,
            [name]: value
        }));
        // Clear error when user types
        if (errors[name]) {
            setErrors(prev => ({
                ...prev,
                [name]: ''
            }));
        }
    };

    const handleBlur = (e) => {
        const { name, value } = e.target;
        setTouched(prev => ({
            ...prev,
            [name]: true
        }));

        // Validate field and set error
        const error = getFieldError(name, value);
        if (error) {
            setErrors(prev => ({
                ...prev,
                [name]: error
            }));
        }
    };

    const validateForm = () => {
        const newErrors = {};

        if (!formData.first_name.trim()) newErrors.first_name = 'First name is required';
        if (!formData.last_name.trim()) newErrors.last_name = 'Last name is required';
        if (!formData.email.trim()) {
            newErrors.email = 'Email is required';
        } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
            newErrors.email = 'Please enter a valid email';
        }
        if (!formData.phone.trim()) newErrors.phone = 'Phone number is required';
        if (!formData.provider_name.trim()) newErrors.provider_name = 'Provider name is required';
        if (!formData.group.trim()) newErrors.group = 'Clinic/Practice name is required';
        if (!formData.npi_type) newErrors.npi_type = 'NPI type is required';

        // Conditional NPI validation
        if (formData.npi_type === 'Individual Provider' && !formData.personal_npin.trim()) {
            newErrors.personal_npin = 'Individual NPI is required';
        }
        if (formData.npi_type === 'Organization/Group' && !formData.npin.trim()) {
            newErrors.npin = 'Group NPI is required';
        }

        setErrors(newErrors);
        return Object.keys(newErrors).length === 0;
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        if (!validateForm()) {
            // Mark all fields as touched to show errors
            const allTouched = {
                first_name: true,
                last_name: true,
                email: true,
                phone: true,
                provider_name: true,
                group: true,
                npi_type: true,
                npin: true,
                personal_npin: true,
                ein: true,
                street: true,
                city: true,
                state: true,
                zip_code: true,
            };
            setTouched(allTouched);
            toast.error('Please fill in all required fields correctly');
            return;
        }

        setIsSubmitting(true);
        try {
            await updateServiceProvider(salesAgentId, {
                provider_id: provider.id,
                ...formData
            });
            toast.success('Service provider updated successfully!');
            onSuccess();
            onClose();
        } catch (error) {
            toast.error(error?.message || 'Failed to update service provider');
        } finally {
            setIsSubmitting(false);
        }
    };

    return (
        <div className="fixed inset-0 z-[110] flex items-center justify-center p-4">
            <div className="absolute inset-0 bg-black/50 backdrop-blur-sm" onClick={onClose} />
            <form onSubmit={handleSubmit} className="relative bg-white rounded-2xl shadow-2xl w-full max-w-3xl max-h-[90vh] overflow-hidden flex flex-col">
                <div className="flex items-center justify-between p-6 border-b">
                    <h2 className="text-xl font-bold text-slate-900">Edit Service Provider</h2>
                    <button type="button" onClick={onClose} className="p-2 hover:bg-slate-100 rounded-full transition-colors"><X size={20} /></button>
                </div>

                <div className="flex-1 overflow-y-auto p-6 space-y-6">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-x-6 gap-y-4">
                        <InputField label="First Name *" name="first_name" icon={User} value={formData.first_name} onChange={handleChange} onBlur={handleBlur} error={errors.first_name} touched={touched.first_name} />
                        <InputField label="Last Name *" name="last_name" icon={User} value={formData.last_name} onChange={handleChange} onBlur={handleBlur} error={errors.last_name} touched={touched.last_name} />
                        <InputField label="Email Address *" name="email" type="email" icon={Mail} value={formData.email} onChange={handleChange} onBlur={handleBlur} error={errors.email} touched={touched.email} />
                        <InputField label="Phone Number *" name="phone" icon={Phone} value={formData.phone} onChange={handleChange} onBlur={handleBlur} error={errors.phone} touched={touched.phone} />

                        {/* Professional Details */}
                        <InputField label="Provider Name *" name="provider_name" icon={User} value={formData.provider_name} onChange={handleChange} onBlur={handleBlur} error={errors.provider_name} touched={touched.provider_name} />
                        <InputField label="Clinic/Practice Name *" name="group" icon={Building2} value={formData.group} onChange={handleChange} onBlur={handleBlur} error={errors.group} touched={touched.group} />

                        {/* NPI Type Dropdown */}
                        <div className="space-y-1.5">
                            <label className="text-xs font-bold text-slate-500 uppercase tracking-wider pl-1">NPI Type *</label>
                            <div className="relative">
                                <div className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"><ShieldCheck size={16} /></div>
                                <select
                                    name="npi_type"
                                    value={formData.npi_type || ""}
                                    onChange={handleChange}
                                    className={`w-full bg-slate-50 border ${errors.npi_type ? 'border-red-500' : 'border-slate-200'} rounded-xl py-2.5 pl-10 pr-10 text-sm focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 outline-none transition-all appearance-none`}
                                >
                                    <option value="">Select NPI Type...</option>
                                    <option value="Individual Provider">Individual Provider</option>
                                    <option value="Organization/Group">Organization/Group</option>
                                </select>
                                <div className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none">
                                    <ChevronDown size={16} />
                                </div>
                            </div>
                            {errors.npi_type && <p className="text-xs text-red-500 pl-1">{errors.npi_type}</p>}
                        </div>

                        {/* Conditional NPI Fields */}
                        {formData.npi_type === "Individual Provider" && (
                            <InputField label="Individual NPI *" name="personal_npin" icon={ShieldCheck} value={formData.personal_npin} onChange={handleChange} onBlur={handleBlur} error={errors.personal_npin} touched={touched.personal_npin} />
                        )}
                        {formData.npi_type === "Organization/Group" && (
                            <InputField label="Group NPI *" name="npin" icon={ShieldCheck} value={formData.npin} onChange={handleChange} onBlur={handleBlur} error={errors.npin} touched={touched.npin} />
                        )}

                        <InputField label="EIN (Tax ID)" name="ein" icon={Hash} value={formData.ein} onChange={handleChange} onBlur={handleBlur} touched={touched.ein} />
                        <InputField label="Street Address" name="street" icon={MapPin} value={formData.street} onChange={handleChange} onBlur={handleBlur} touched={touched.street} />

                        {/* State Dropdown */}
                        
                        {/* City Input */}
                        <InputField label="City" name="city" icon={MapPin} value={formData.city} onChange={handleChange} onBlur={handleBlur} touched={touched.city} />
                        <div className="space-y-1.5">
                            <label className="text-xs font-bold text-slate-500 uppercase tracking-wider pl-1">State</label>
                            <div className="relative">
                                <select
                                    name="state"
                                    value={formData.state || ""}
                                    onChange={handleChange}
                                    className="w-full bg-slate-50 border border-slate-200 rounded-xl py-2.5 pl-4 pr-10 text-sm focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 outline-none transition-all appearance-none"
                                >
                                    <option value="">Select State...</option>
                                    {statesList.map((state) => (
                                        <option key={state} value={state}>
                                            {state}
                                        </option>
                                    ))}
                                </select>
                                <div className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none">
                                    <ChevronDown size={16} />
                                </div>
                            </div>
                        </div>

                        <InputField label="Zip Code" name="zip_code" value={formData.zip_code} onChange={handleChange} onBlur={handleBlur} touched={touched.zip_code} />
                    </div>
                </div>

                <div className="p-6 border-t bg-slate-50 flex items-center justify-end gap-3">
                    <button type="button" onClick={onClose} disabled={isSubmitting} className="px-6 py-2.5 text-sm font-semibold text-slate-600 hover:bg-slate-200 rounded-lg transition-colors disabled:opacity-50">Cancel</button>
                    <button type="submit" disabled={isSubmitting} className="flex items-center gap-2 px-8 py-2.5 bg-[#0D0D0D] text-white rounded-lg text-sm font-semibold hover:bg-[#2b2828] transition-all shadow-md active:scale-95 disabled:opacity-50">
                        <Save size={18} />
                        {isSubmitting ? "Saving..." : "Save Changes"}
                    </button>
                </div>
            </form>
        </div>
    );
};

export default EditServiceProviderModal;
