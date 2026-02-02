"use client"

import React, { useState, useEffect, useMemo } from 'react';
import { X } from 'lucide-react';
import { updateSalesAgent } from '@/lib/api/salesAgentApi';
import toast from 'react-hot-toast';
import { getStateAndCityPicklist } from '@/data/data';
import {
  getFieldError,
  getKeyboardHandlers,
  getFieldCharacterLimit,
  getFieldPlaceholder,
} from '@/lib/utils/validation';

// Input Field Component
const InputField = ({
  label,
  type = "text",
  name,
  value,
  onChange,
  onBlur,
  placeholder,
  error,
  touched,
  fullWidth = true,
  disabled = false
}) => {
  const hasError = touched && error;
  const maxLength = getFieldCharacterLimit(name);
  const handlers = name === 'phone' ? {} : getKeyboardHandlers(name, maxLength);
  const fieldPlaceholder = getFieldPlaceholder(name) || placeholder;

  return (
    <div className={`space-y-1.5 ${fullWidth ? 'col-span-2' : 'col-span-1'}`}>
      {label && (
        <label htmlFor={name} className="block text-xs font-bold text-gray-700 uppercase tracking-wide ml-1">
          {label}
        </label>
      )}
      <div className="relative group">
        <input
          type={type}
          id={name}
          name={name}
          value={value}
          onChange={onChange}
          onBlur={onBlur}
          placeholder={fieldPlaceholder}
          disabled={disabled}
          maxLength={maxLength}
          {...handlers}
          className={`w-full bg-gray-50 border rounded-lg px-4 py-3.5 text-sm text-gray-900 placeholder-gray-400 focus:outline-none focus:bg-white transition-all duration-300 ${disabled
            ? 'border-gray-200 bg-slate-50 text-slate-500 cursor-not-allowed'
            : hasError
              ? 'border-red-500 focus:border-red-500 focus:ring-1 focus:ring-red-500/20'
              : 'border-gray-200 focus:border-cyan-500 focus:ring-1 focus:ring-cyan-500/20'
            }`}
        />
      </div>
      {hasError && <p className="text-xs text-red-500 ml-1 mt-1">{error}</p>}
    </div>
  );
};

const EditAgentModal = ({ agent, onClose, onSuccess }) => {
  const [formData, setFormData] = useState({
    first_name: '',
    last_name: '',
    email: '',
    phone: '',
    company_name: '',
    ein: '',
    street: '',
    city: '',
    state: '',
    zip_code: '',
    country: 'United States',
    status: 'active',
  });
  const [errors, setErrors] = useState({});
  const [touched, setTouched] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);

  // State and City data
  const stateAndCityData = useMemo(() => getStateAndCityPicklist(), []);
  const statesList = useMemo(() => Object.keys(stateAndCityData), [stateAndCityData]);

  useEffect(() => {
    if (agent) {
      setFormData({
        first_name: agent.first_name || '',
        last_name: agent.last_name || '',
        email: agent.email || '',
        phone: agent.phone || '',
        company_name: agent.company_name || '',
        ein: agent.ein || '',
        street: agent.street || '',
        city: agent.city || '',
        state: agent.state || '',
        zip_code: agent.zip_code || '',
        country: agent.country || 'United States',
        status: agent.status || 'active',
      });
    }
  }, [agent]);

  if (!agent) return null;

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));

    // Clear error when user starts typing
    if (errors[name]) {
      setErrors((prev) => ({
        ...prev,
        [name]: '',
      }));
    }
  };

  const handleBlur = (e) => {
    const { name, value } = e.target;

    setTouched((prev) => ({
      ...prev,
      [name]: true,
    }));

    // Validate field and set error
    const error = getFieldError(name, value);
    if (error) {
      setErrors((prev) => ({
        ...prev,
        [name]: error,
      }));
    }
  };

  const handleStateChange = (e) => {
    const selectedState = e.target.value;
    setFormData((prev) => ({
      ...prev,
      state: selectedState,
    }));

    // Clear error when state changes
    if (errors.state) {
      setErrors((prev) => ({ ...prev, state: '' }));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    // Validate all required fields
    const newErrors = {};
    const requiredFields = [
      'first_name',
      'last_name',
      'email',
      'phone',
      'company_name',
      'ein',
      'street',
      'city',
      'state',
      'zip_code'
    ];

    // Check all required fields
    requiredFields.forEach((field) => {
      if (!formData[field]?.trim()) {
        newErrors[field] = 'This field is required';
      } else {
        // Validate field format
        const error = getFieldError(field, formData[field]);
        if (error) {
          newErrors[field] = error;
        }
      }
    });

    // If there are errors, mark all fields as touched and show errors
    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);

      // Mark all fields as touched
      const allTouched = {};
      requiredFields.forEach((field) => {
        allTouched[field] = true;
      });
      setTouched(allTouched);

      toast.error('Please fill in all required fields correctly');
      return;
    }

    setIsSubmitting(true);
    try {
      await updateSalesAgent(agent.id, formData);
      toast.success('Distributor updated successfully!');

      // Refresh agents list
      onSuccess();

      // Close modal
      onClose();
    } catch (error) {
      toast.error(error.message || 'Failed to update Distributor');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-black/50 backdrop-blur-sm"
        onClick={onClose}
      />

      {/* Modal */}
      <div className="relative bg-white  shadow-2xl max-w-3xl w-full z-10 max-h-[90vh] overflow-y-auto">
        {/* Header */}
        <div className="sticky z-10 top-0 bg-gradient-to-r from-[#0f3460] to-[#0a2342] px-6 py-5 flex items-center justify-between ">
          <div>
            <h2 className="text-xl font-bold text-white">Edit Distributor</h2>
            <p className="text-cyan-100 text-sm mt-0.5">Update Distributor Information</p>
          </div>
          <button
            onClick={onClose}
            className="text-white/80 hover:text-white transition-colors"
          >
            <X size={22} />
          </button>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="p-8">
          {/* Approval Status Badge */}
          {/* <div className="mb-6 flex items-center gap-3">
            <span className="px-4 py-2 bg-emerald-100 text-emerald-700 rounded-lg text-sm font-semibold inline-flex items-center gap-2">
              <div className="w-2 h-2 bg-emerald-500 rounded-full animate-pulse"></div>
              Approved Agent
            </span>
         
          </div> */}

          {/* Form Fields */}
          <div className="grid grid-cols-2 gap-x-6 gap-y-6">
            {/* Name Fields */}
            <InputField
              label="First Name"
              name="first_name"
              placeholder="First name"
              fullWidth={false}
              value={formData.first_name}
              onChange={handleChange}
              onBlur={handleBlur}
              error={errors.first_name}
              touched={touched.first_name}
            />
            <InputField
              label="Last Name"
              name="last_name"
              placeholder="Last name"
              fullWidth={false}
              value={formData.last_name}
              onChange={handleChange}
              onBlur={handleBlur}
              error={errors.last_name}
              touched={touched.last_name}
            />

            {/* Contact Fields */}
            <InputField
              label="Email"
              type="email"
              name="email"
              placeholder="Email address"
              value={formData.email}
              onChange={handleChange}
              onBlur={handleBlur}
              error={errors.email}
              touched={touched.email}
            />
            <InputField
              label="Phone"
              type="tel"
              name="phone"
              placeholder="Phone number"
              fullWidth={false}
              value={formData.phone}
              onChange={handleChange}
              onBlur={handleBlur}
              error={errors.phone}
              touched={touched.phone}
            />

            {/* Company Information */}
            <InputField
              label="Company Name"
              name="company_name"
              placeholder="Company name"
              value={formData.company_name}
              onChange={handleChange}
              onBlur={handleBlur}
              error={errors.company_name}
              touched={touched.company_name}
            />
            <InputField
              label="EIN Number"
              name="ein"
              placeholder="Employer Identification Number"
              fullWidth={false}
              value={formData.ein}
              onChange={handleChange}
              onBlur={handleBlur}
              error={errors.ein}
              touched={touched.ein}
            />

            {/* Country Dropdown */}
            {/* <div className="col-span-2 space-y-1.5">
              <label className="block text-xs font-bold text-gray-700 uppercase tracking-wide ml-1">
                Country
              </label>
              <div className="relative">
                <select
                  name="country"
                  value={formData.country}
                  onChange={handleChange}
                  className="w-full bg-gray-50 border border-gray-200 rounded-lg px-4 py-3.5 text-sm text-gray-900 focus:outline-none focus:bg-white focus:border-cyan-500 focus:ring-1 focus:ring-cyan-500/20 appearance-none cursor-pointer transition-all"
                >
                  <option value="United States">United States</option>
                </select>
                <div className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none text-gray-500">
                  <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="m6 9 6 6 6-6" />
                  </svg>
                </div>
              </div>
            </div> */}

            {/* Address Fields */}
            <InputField
              label="Street Address"
              name="street"
              placeholder="Street address"
              value={formData.street}
              onChange={handleChange}
              onBlur={handleBlur}
              error={errors.street}
              touched={touched.street}
            />

            {/* State Dropdown */}
       

            {/* City Input */}
            <InputField
              label="City"
              name="city"
              placeholder="City name"
              fullWidth={false}
              value={formData.city}
              onChange={handleChange}
              onBlur={handleBlur}
              error={errors.city}
              touched={touched.city}
            />
                 <div className="col-span-1 space-y-1.5">
              <label className="block text-xs font-bold text-gray-700 uppercase tracking-wide ml-1">
                State
              </label>
              <div className="relative">
                <select
                  name="state"
                  value={formData.state}
                  onChange={handleStateChange}
                  className="w-full bg-gray-50 border border-gray-200 rounded-lg px-4 py-3.5 text-sm text-gray-900 focus:outline-none focus:bg-white focus:border-cyan-500 focus:ring-1 focus:ring-cyan-500/20 appearance-none cursor-pointer transition-all"
                >
                  <option value="">Select State...</option>
                  {statesList.map((state) => (
                    <option key={state} value={state}>
                      {state}
                    </option>
                  ))}
                </select>
                <div className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none text-gray-500">
                  <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="m6 9 6 6 6-6" />
                  </svg>
                </div>
              </div>
            </div>

            {/* Zip Code */}
            <InputField
              label="Zip Code"
              name="zip_code"
              placeholder="Zip code"
              fullWidth={false}
              value={formData.zip_code}
              onChange={handleChange}
              onBlur={handleBlur}
              error={errors.zip_code}
              touched={touched.zip_code}
            />

            {/* Status Dropdown */}
            <div className="col-span-2 space-y-1.5">
              <label className="block text-xs font-bold text-gray-700 uppercase tracking-wide ml-1">
                Agent Status
              </label>
              <div className="relative">
                <select
                  name="status"
                  value={formData.status}
                  onChange={handleChange}
                  className="w-full bg-gray-50 border border-gray-200 rounded-lg px-4 py-3.5 text-sm text-gray-900 focus:outline-none focus:bg-white focus:border-cyan-500 focus:ring-1 focus:ring-cyan-500/20 appearance-none cursor-pointer transition-all"
                >
                  <option value="active">Active</option>
                  <option value="inactive">Inactive</option>
                </select>
                <div className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none text-gray-500">
                  <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="m6 9 6 6 6-6" />
                  </svg>
                </div>
              </div>
              <p className="text-xs text-gray-500 ml-1 mt-1.5">
                Change the distributor's activity status. This does not affect their approval status.
              </p>
            </div>
          </div>

          {/* Actions */}
          <div className="flex gap-4 pt-8 mt-6 border-t border-gray-100">
            <button
              type="button"
              onClick={onClose}
              disabled={isSubmitting}
              className="flex-1 px-6 py-3.5 bg-gray-100 text-gray-700 rounded-lg font-semibold hover:bg-gray-200 transition-all disabled:opacity-50 disabled:cursor-not-allowed"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={isSubmitting}
              className="flex-1 px-6 py-3.5 bg-[#0f3460] text-white rounded-lg font-semibold hover:bg-[#0a2342] transition-all shadow-lg hover:shadow-xl active:scale-[0.99] disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {isSubmitting ? (
                <span className="flex items-center justify-center gap-2">
                  <svg className="animate-spin h-4 w-4" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none"></circle>
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                  </svg>
                  Updating...
                </span>
              ) : (
                'Update Agent'
              )}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default EditAgentModal;
