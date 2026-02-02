// import React, { useState, useEffect, useRef, useMemo } from 'react';
// import PhoneInput from 'react-phone-input-2';
// import 'react-phone-input-2/lib/style.css';
// import { getStateAndCityPicklist } from '@/data/data';

// // --- Icons ---
// const ChevronDownIcon = () => (
//     <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
//         <path d="m6 9 6 6 6-6" />
//     </svg>
// );

// const ArrowLeftIcon = () => (
//     <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
//         <line x1="19" y1="12" x2="5" y2="12" />
//         <polyline points="12 19 5 12 12 5" />
//     </svg>
// );

// const EyeIcon = () => (
//     <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-gray-400">
//         <path d="M2 12s3-7 10-7 10 7 10 7-3 7-10 7-10-7-10-7Z" />
//         <circle cx="12" cy="12" r="3" />
//     </svg>
// );

// const EyeOffIcon = () => (
//     <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-gray-400">
//         <path d="M9.88 9.88a3 3 0 1 0 4.24 4.24" />
//         <path d="M10.73 5.08A10.43 10.43 0 0 1 12 5c7 0 10 7 10 7a13.16 13.16 0 0 1-1.9 3.23" />
//         <path d="M17.73 17.73A10.5 10.5 0 0 1 12 19c-7 0-10-7-10-7a16 16 0 0 1 2.7-3.69" />
//         <line x1="2" y1="2" x2="22" y2="22" />
//     </svg>
// );

// // --- Form Components ---
// const ScreenInput = React.forwardRef(({ label, placeholder, type = "text", name, value, onChange, error, className = "" }, ref) => (
//     <div className={`space-y-1.5 ${className}`}>
//         <label className="block text-[11px] font-bold text-gray-900 ml-0.5">{label}</label>
//         <input
//             ref={ref}
//             type={type}
//             name={name}
//             value={value}
//             onChange={onChange}
//             placeholder={placeholder}
//             className={`w-full bg-white border ${error ? 'border-red-300' : 'border-gray-200'} rounded-md px-4 py-3 text-sm text-gray-900 placeholder-gray-300 focus:outline-none focus:border-gray-400 focus:ring-1 focus:ring-gray-100 transition-all`}
//         />
//         {error && <p className="text-xs text-red-500 ml-0.5">{error}</p>}
//     </div>
// ));

// const ScreenSelect = React.forwardRef(({ label, options, name, value, onChange, error, className = "" }, ref) => (
//     <div className={`space-y-1.5 ${className}`}>
//         <label className="block text-[11px] font-bold text-gray-900 ml-0.5">{label}</label>
//         <div className="relative">
//             <select
//                 ref={ref}
//                 name={name}
//                 value={value}
//                 onChange={onChange}
//                 className={`w-full appearance-none bg-white border ${error ? 'border-red-300' : 'border-gray-200'} rounded-md px-4 py-3 text-sm ${value ? 'text-gray-900' : 'text-gray-400'} focus:outline-none focus:border-gray-400 focus:ring-1 focus:ring-gray-100 cursor-pointer transition-all`}
//             >
//                 {options.map((opt, i) => (
//                     <option key={i} value={opt.value || opt}>
//                         {opt.label || opt}
//                     </option>
//                 ))}
//             </select>
//             <div className="absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none text-gray-400">
//                 <ChevronDownIcon />
//             </div>
//         </div>
//         {error && <p className="text-xs text-red-500 ml-0.5">{error}</p>}
//     </div>
// ));

// const PasswordInput = React.forwardRef(({ label, placeholder, name, value, onChange, error, className = "" }, ref) => {
//     const [showPassword, setShowPassword] = useState(false);

//     return (
//         <div className={`space-y-1.5 ${className}`}>
//             <label className="block text-[11px] font-bold text-gray-900 ml-0.5">{label}</label>
//             <div className="relative">
//                 <input
//                     ref={ref}
//                     type={showPassword ? "text" : "password"}
//                     name={name}
//                     value={value}
//                     onChange={onChange}
//                     placeholder={placeholder}
//                     className={`w-full bg-white border ${error ? 'border-red-300' : 'border-gray-200'} rounded-md px-4 py-3 text-sm text-gray-900 placeholder-gray-300 focus:outline-none focus:border-gray-400 focus:ring-1 focus:ring-gray-100 transition-all`}
//                 />
//                 <button
//                     type="button"
//                     onClick={() => setShowPassword(!showPassword)}
//                     className="absolute right-3 top-1/2 -translate-y-1/2 p-1 hover:bg-gray-100 rounded-md transition-colors"
//                 >
//                     {showPassword ? <EyeOffIcon /> : <EyeIcon />}
//                 </button>
//             </div>
//             {error && <p className="text-xs text-red-500 ml-0.5">{error}</p>}
//         </div>
//     );
// });

// const ServiceProviderForm = ({ provider = null, onCancel, onSubmit, isLoading = false }) => {
//     const isEdit = !!provider;

//     // State data for dropdown
//     const stateAndCityData = useMemo(() => getStateAndCityPicklist(), []);
//     const statesList = useMemo(() => Object.keys(stateAndCityData), [stateAndCityData]);

//     const [formData, setFormData] = useState({
//         first_name: '',
//         last_name: '',
//         email: '',
//         phone: '',
//         provider_name: '',
//         group: '',
//         npi_type: '',
//         npin: '',
//         personal_npin: '',
//         ein: '',
//         street: '',
//         city: '',
//         state: 'Select...',
//         zip_code: '',
//         country: 'United States',
//         password: ''
//     });

//     const [errors, setErrors] = useState({});

//     // Create refs for all form fields
//     const fieldRefs = useRef({
//         first_name: null,
//         last_name: null,
//         email: null,
//         phone: null,
//         provider_name: null,
//         group: null,
//         npi_type: null,
//         npin: null,
//         personal_npin: null,
//         ein: null,
//         street: null,
//         city: null,
//         state: null,
//         zip_code: null,
//         password: null
//     });

//     // Populate form if editing
//     useEffect(() => {
//         if (provider) {
//             setFormData({
//                 first_name: provider.first_name || '',
//                 last_name: provider.last_name || '',
//                 email: provider.email || '',
//                 phone: provider.phone || '',
//                 provider_name: provider.provider_name || '',
//                 group: provider.group || '',
//                 npi_type: provider.npi_type || '',
//                 npin: provider.npin || '',
//                 personal_npin: provider.personal_npin || '',
//                 ein: provider.ein || '',
//                 street: provider.street || '',
//                 city: provider.city || '',
//                 state: provider.state || '',
//                 zip_code: provider.zip_code || provider.zip_code || '',
//                 country: 'United States',
//                 password: '' // Never pre-fill password
//             });
//         }
//     }, [provider]);

//     const handleChange = (e) => {
//         const { name, value } = e.target;
//         setFormData(prev => ({
//             ...prev,
//             [name]: value
//         }));
//         // Clear error when user starts typing
//         if (errors[name]) {
//             setErrors(prev => ({
//                 ...prev,
//                 [name]: ''
//             }));
//         }
//     };

//     const validateForm = () => {
//         const newErrors = {};

//         // Required fields
//         if (!formData.first_name.trim()) newErrors.first_name = 'First name is required';
//         if (!formData.last_name.trim()) newErrors.last_name = 'Last name is required';
//         if (!formData.email.trim()) {
//             newErrors.email = 'Email is required';
//         } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
//             newErrors.email = 'Invalid email format';
//         }
//         if (!formData.phone.trim()) newErrors.phone = 'Phone number is required';
//         if (!formData.provider_name.trim()) newErrors.provider_name = 'Provider name is required';
//         if (!formData.group.trim()) newErrors.group = 'Clinic/Practice name is required';
//         if (!formData.street.trim()) newErrors.street = 'Street address is required';
//         if (!formData.city.trim()) newErrors.city = 'City is required';
//         if (!formData.zip_code.trim()) newErrors.zip_code = 'Zip code is required';

//         // NPI Type validation
//         if (!formData.npi_type || formData.npi_type === 'Select...') {
//             newErrors.npi_type = 'Please select NPI type';
//         }

//         // Conditional NPI validation based on type
//         if (formData.npi_type === 'Individual Provider') {
//             if (!formData.personal_npin || formData.personal_npin.trim() === '') {
//                 newErrors.personal_npin = 'Individual NPI is required';
//             }
//         } else if (formData.npi_type === 'Organization/Group') {
//             if (!formData.npin || formData.npin.trim() === '') {
//                 newErrors.npin = 'NPI is required';
//             }
//         }

//         // Dropdown validations
//         if (formData.state === 'Select...') newErrors.state = 'Please select state';

//         // Password required only for new providers
//         if (!isEdit && !formData.password.trim()) {
//             newErrors.password = 'Password is required';
//         } else if (!isEdit && formData.password.length < 6) {
//             newErrors.password = 'Password must be at least 6 characters';
//         }

//         setErrors(newErrors);
//         return Object.keys(newErrors).length === 0;
//     };

//     const handleSubmit = async (e) => {
//         e.preventDefault();

//         if (validateForm()) {
//             // Prepare data for submission
//             const submitData = { ...formData };

//             // Remove password field if editing and it's empty
//             if (isEdit && !submitData.password) {
//                 delete submitData.password;
//             }

//             // Call onSubmit and handle response
//             const result = await onSubmit(submitData);

//             // Check if there are field-specific errors from backend
//             if (result && !result.success && result.fieldErrors) {
//                 const backendErrors = {};

//                 // Transform backend errors to form error format
//                 // Backend: {email: ["error message"]} -> Form: {email: "error message"}
//                 Object.keys(result.fieldErrors).forEach(field => {
//                     const errorMessages = result.fieldErrors[field];
//                     if (Array.isArray(errorMessages) && errorMessages.length > 0) {
//                         backendErrors[field] = errorMessages[0]; // Take first error message
//                     }
//                 });

//                 setErrors(backendErrors);

//                 // Scroll to first error field
//                 const firstErrorField = Object.keys(backendErrors)[0];
//                 if (firstErrorField && fieldRefs.current[firstErrorField]) {
//                     fieldRefs.current[firstErrorField].scrollIntoView({
//                         behavior: 'smooth',
//                         block: 'center'
//                     });
//                     fieldRefs.current[firstErrorField].focus();
//                 }
//             }
//         }
//     };

//     return (
//         <div className="w-full animate-fadeIn pb-20">
//             {/* Header */}
//             <div className="mb-10">
//                 <button
//                     type="button"
//                     onClick={onCancel}
//                     className="flex items-center gap-2 text-gray-500 hover:text-gray-900 transition-colors mb-4 group"
//                 >
//                     <ArrowLeftIcon />
//                     <span className="text-sm font-medium">Back to Service Providers</span>
//                 </button>
//                 <h2 className="text-3xl font-bold text-gray-900">
//                     {isEdit ? 'Edit Service Provider' : 'Add New Service Provider'}
//                 </h2>
//                 <p className="text-gray-400 text-xs mt-1">Please fill in the required information.</p>
//             </div>

//             <form onSubmit={handleSubmit}>
//                 {/* Content Sections */}
//                 <div className="space-y-10">

//                     {/* Personal Information */}
//                     <div className="bg-white border border-gray-100 rounded-lg p-8 shadow-sm space-y-8">
//                         <h3 className="text-2xl font-medium text-gray-900">Personal information</h3>
//                         <div className="grid grid-cols-1 md:grid-cols-2 gap-x-10 gap-y-6">
//                             <ScreenInput
//                                 ref={el => fieldRefs.current.first_name = el}
//                                 label="First Name *"
//                                 name="first_name"
//                                 value={formData.first_name}
//                                 onChange={handleChange}
//                                 error={errors.first_name}
//                                 placeholder="Enter first name"
//                             />
//                             <ScreenInput
//                                 ref={el => fieldRefs.current.last_name = el}
//                                 label="Last Name *"
//                                 name="last_name"
//                                 value={formData.last_name}
//                                 onChange={handleChange}
//                                 error={errors.last_name}
//                                 placeholder="Enter last name"
//                             />
//                             <ScreenInput
//                                 ref={el => fieldRefs.current.email = el}
//                                 label="Email Address *"
//                                 type="email"
//                                 name="email"
//                                 value={formData.email}
//                                 onChange={handleChange}
//                                 error={errors.email}
//                                 placeholder="Enter email address"
//                             />
//                             <div className={`space-y-1.5 col-span-2`}>
//                                 <label className="block text-[11px] font-bold text-gray-900 ml-0.5">Phone Number *</label>
//                                 <div className="phone-input-container">
//                                     <PhoneInput
//                                         country={'us'}
//                                         onlyCountries={['us']}
//                                         disableDropdown={true}
//                                         countryCodeEditable={false}
//                                         value={formData.phone}
//                                         onChange={(value) => {
//                                             setFormData(prev => ({ ...prev, phone: value }));
//                                             if (errors.phone) setErrors(prev => ({ ...prev, phone: '' }));
//                                         }}
//                                         inputProps={{
//                                             name: 'phone',
//                                             required: true,
//                                             className: `w-full bg-white border ${errors.phone ? 'border-red-300' : 'border-gray-200'} rounded-md px-4 py-3 pl-12 text-sm text-gray-900 placeholder-gray-300 focus:outline-none focus:border-gray-400 focus:ring-1 focus:ring-gray-100 transition-all`
//                                         }}
//                                         containerClass="!w-full"
//                                         inputStyle={{ width: '100%', height: '46px' }}
//                                         buttonStyle={{ background: 'transparent', border: 'none', left: '8px' }}
//                                     />
//                                 </div>
//                                 {errors.phone && <p className="text-xs text-red-500 ml-0.5">{errors.phone}</p>}
//                             </div>
//                             {!isEdit && (
//                                 <PasswordInput
//                                     ref={el => fieldRefs.current.password = el}
//                                     label="Password *"
//                                     name="password"
//                                     value={formData.password}
//                                     onChange={handleChange}
//                                     error={errors.password}
//                                     placeholder="Enter password"
//                                     className="col-span-2"
//                                 />
//                             )}
//                         </div>
//                     </div>

//                     {/* Professional Details */}
//                     <div className="bg-white border border-gray-100 rounded-lg p-8 shadow-sm space-y-8">
//                         <h3 className="text-2xl font-medium text-gray-900">Professional Details</h3>
//                         <div className="space-y-6">
//                             <ScreenInput
//                                 ref={el => fieldRefs.current.provider_name = el}
//                                 label="Provider Name *"
//                                 name="provider_name"
//                                 value={formData.provider_name}
//                                 onChange={handleChange}
//                                 error={errors.provider_name}
//                                 placeholder="Enter provider name"
//                             />
//                             <ScreenInput
//                                 ref={el => fieldRefs.current.group = el}
//                                 label="Clinic/Practice Name *"
//                                 name="group"
//                                 value={formData.group}
//                                 onChange={handleChange}
//                                 error={errors.group}
//                                 placeholder="Enter clinic/practice name"
//                             />

//                             {/* NPI Type Dropdown */}
//                             <ScreenSelect
//                                 ref={el => fieldRefs.current.npi_type = el}
//                                 label="NPI Type *"
//                                 name="npi_type"
//                                 value={formData.npi_type}
//                                 onChange={handleChange}
//                                 error={errors.npi_type}
//                                 options={["Select...", "Individual Provider", "Organization/Group"]}
//                             />

//                             <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
//                                 {/* Conditional NPI Fields */}
//                                 {formData.npi_type === "Organization/Group" && (
//                                     <ScreenInput
//                                         ref={el => fieldRefs.current.npin = el}
//                                         label="NPI *"
//                                         name="npin"
//                                         value={formData.npin}
//                                         onChange={handleChange}
//                                         error={errors.npin}
//                                         placeholder="Enter NPI"
//                                     />
//                                 )}
//                                 {formData.npi_type === "Individual Provider" && (
//                                     <ScreenInput
//                                         ref={el => fieldRefs.current.personal_npin = el}
//                                         label="Individual NPI *"
//                                         name="personal_npin"
//                                         value={formData.personal_npin}
//                                         onChange={handleChange}
//                                         error={errors.personal_npin}
//                                         placeholder="Enter Individual NPI"
//                                     />
//                                 )}
//                                 <ScreenInput
//                                     ref={el => fieldRefs.current.ein = el}
//                                     label="EIN *"
//                                     name="ein"
//                                     value={formData.ein}
//                                     onChange={handleChange}
//                                     error={errors.ein}
//                                     placeholder="Enter EIN"
//                                 />
//                             </div>
//                         </div>
//                     </div>

//                     {/* Location */}
//                     <div className="bg-white border border-gray-100 rounded-lg p-8 shadow-sm space-y-8">
//                         <h3 className="text-2xl font-medium text-gray-900">Location</h3>
//                         <div className="space-y-6">
//                             <ScreenInput
//                                 label="Street Address *"
//                                 name="street"
//                                 value={formData.street}
//                                 onChange={handleChange}
//                                 error={errors.street}
//                                 placeholder="Enter street address"
//                             />
//                             <div className="grid grid-cols-1 md:grid-cols-3 gap-10">

//                                 <ScreenSelect
//                                     ref={el => fieldRefs.current.state = el}
//                                     label="State *"
//                                     name="state"
//                                     value={formData.state}
//                                     onChange={handleChange}
//                                     error={errors.state}
//                                     options={["Select...", ...statesList]}
//                                 />
//                                 <ScreenInput
//                                     ref={el => fieldRefs.current.city = el}
//                                     label="City *"
//                                     name="city"
//                                     value={formData.city}
//                                     onChange={handleChange}
//                                     error={errors.city}
//                                     placeholder="Enter city name"
//                                 />
//                                 <ScreenInput
//                                     ref={el => fieldRefs.current.zip_code = el}
//                                     label="Zip Code *"
//                                     name="zip_code"
//                                     value={formData.zip_code}
//                                     onChange={handleChange}
//                                     error={errors.zip_code}
//                                     placeholder="Enter zip code"
//                                 />
//                             </div>
//                         </div>
//                     </div>
//                 </div>

//         </div>

//                 {/* Footer Actions */ }
//     <div className="mt-12 flex justify-end items-center gap-6">
//         <button
//             type="button"
//             onClick={onCancel}
//             disabled={isLoading}
//             className="px-10 py-3  hover:cursor-pointer rounded-full border border-gray-200 text-sm font-medium text-gray-500 hover:bg-gray-50 transition-all disabled:opacity-50 disabled:cursor-not-allowed"
//         >
//             Cancel
//         </button>
//         <button
//             type="submit"
//             disabled={isLoading}
//             className="px-12 py-3 rounded-full hover:cursor-pointer bg-[#0b1b32] text-white text-sm font-bold  hover:bg-black transition-all disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2"
//         >
//             {isLoading ? (
//                 <>
//                     <svg className="animate-spin h-4 w-4 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
//                         <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
//                         <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
//                     </svg>
//                     Saving...
//                 </>
//             ) : (
//                 `${isEdit ? 'Update' : 'Save'} Provider`
//             )}
//         </button>

//     </div>
//             </form >
//         </div >
//     );
// };

// export default ServiceProviderForm;

import React, { useState, useEffect, useRef, useMemo } from 'react';
import PhoneInput from 'react-phone-input-2';
import 'react-phone-input-2/lib/style.css';
import { getStateAndCityPicklist } from '@/data/data';

// --- Icons ---
const ChevronDownIcon = () => (
    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
    </svg>
);

const ArrowLeftIcon = () => (
    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
    </svg>
);

const EyeIcon = () => (
    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
    </svg>
);

const EyeOffIcon = () => (
    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13.875 18.825A10.05 10.05 0 0112 19c-4.478 0-8.268-2.943-9.543-7a9.97 9.97 0 011.563-3.029m5.858.908a3 3 0 114.243 4.243M9.878 9.878l4.242 4.242M9.88 9.88l-3.29-3.29m7.532 7.532l3.29 3.29M3 3l3.59 3.59m0 0A9.953 9.953 0 0112 5c4.478 0 8.268 2.943 9.543 7a10.025 10.025 0 01-4.132 5.411m0 0L21 21" />
    </svg>
);

// --- Form Components ---
const ScreenInput = React.forwardRef(({ label, placeholder, type = "text", name, value, onChange, error, className = "" }, ref) => (
    <div className={className}>
        <label className="block text-sm font-medium text-gray-700 mb-2">
            {label}
        </label>
        <input
            ref={ref}
            type={type}
            name={name}
            value={value}
            onChange={onChange}
            placeholder={placeholder}
            className={`w-full px-4 py-3 border ${error ? 'border-red-300' : 'border-gray-200'} rounded-md text-sm text-gray-900 placeholder-gray-300 focus:outline-none focus:border-gray-400 focus:ring-1 focus:ring-gray-100 transition-all`}
        />
        {error && <p className="mt-1 text-sm text-red-600">{error}</p>}
    </div>
));

const ScreenSelect = React.forwardRef(({ label, options, name, value, onChange, error, className = "" }, ref) => (
    <div className={className}>
        <label className="block text-sm font-medium text-gray-700 mb-2">
            {label}
        </label>
        <div className="relative">
            <select
                ref={ref}
                name={name}
                value={value}
                onChange={onChange}
                className={`w-full px-4 py-3 pr-10 border ${error ? 'border-red-300' : 'border-gray-200'} rounded-md text-sm text-gray-900 appearance-none focus:outline-none focus:border-gray-400 focus:ring-1 focus:ring-gray-100 transition-all bg-white`}
            >
                {options.map((opt, i) => (
                    <option key={i} value={typeof opt === 'object' ? opt.value : opt}>
                        {opt.label || opt}
                    </option>
                ))}
            </select>
            <div className="absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none text-gray-400">
                <ChevronDownIcon />
            </div>
        </div>
        {error && <p className="mt-1 text-sm text-red-600">{error}</p>}
    </div>
));

const PasswordInput = React.forwardRef(({ label, placeholder, name, value, onChange, error, className = "" }, ref) => {
    const [showPassword, setShowPassword] = useState(false);

    return (
        <div className={className}>
            <label className="block text-sm font-medium text-gray-700 mb-2">
                {label}
            </label>
            <div className="relative">
                <input
                    ref={ref}
                    type={showPassword ? "text" : "password"}
                    name={name}
                    value={value}
                    onChange={onChange}
                    placeholder={placeholder}
                    className={`w-full px-4 py-3 pr-12 border ${error ? 'border-red-300' : 'border-gray-200'} rounded-md text-sm text-gray-900 placeholder-gray-300 focus:outline-none focus:border-gray-400 focus:ring-1 focus:ring-gray-100 transition-all`}
                />
                <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 p-1 hover:bg-gray-100 rounded-md transition-colors"
                >
                    {showPassword ? <EyeOffIcon /> : <EyeIcon />}
                </button>
            </div>
            {error && <p className="mt-1 text-sm text-red-600">{error}</p>}
        </div>
    );
});

const ServiceProviderForm = ({ provider = null, onCancel, onSubmit, isLoading = false }) => {
    const isEdit = !!provider;

    // State data for dropdown
    const stateAndCityData = useMemo(() => getStateAndCityPicklist(), []);
    const statesList = useMemo(() => Object.keys(stateAndCityData), [stateAndCityData]);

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
        state: 'Select...',
        zip_code: '',
        country: 'United States',
        password: ''
    });

    const [errors, setErrors] = useState({});

    // Create refs for all form fields
    const fieldRefs = useRef({
        first_name: null,
        last_name: null,
        email: null,
        phone: null,
        provider_name: null,
        group: null,
        npi_type: null,
        npin: null,
        personal_npin: null,
        ein: null,
        street: null,
        city: null,
        state: null,
        zip_code: null,
        password: null
    });

    // Populate form if editing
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
                zip_code: provider.zip_code || provider.zip_code || '',
                country: 'United States',
                password: '' // Never pre-fill password
            });
        }
    }, [provider]);

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));

        // Clear error when user starts typing
        if (errors[name]) {
            setErrors(prev => ({ ...prev, [name]: '' }));
        }
    };

    const validateForm = () => {
        const newErrors = {};

        // Required fields
        if (!formData.first_name.trim()) newErrors.first_name = 'First name is required';
        if (!formData.last_name.trim()) newErrors.last_name = 'Last name is required';

        if (!formData.email.trim()) {
            newErrors.email = 'Email is required';
        } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
            newErrors.email = 'Invalid email format';
        }

        if (!formData.phone.trim()) newErrors.phone = 'Phone number is required';
        if (!formData.provider_name.trim()) newErrors.provider_name = 'Provider name is required';
        if (!formData.group.trim()) newErrors.group = 'Clinic/Practice name is required';
        if (!formData.street.trim()) newErrors.street = 'Street address is required';
        if (!formData.city.trim()) newErrors.city = 'City is required';
        if (!formData.zip_code.trim()) newErrors.zip_code = 'Zip code is required';

        // NPI Type validation
        if (!formData.npi_type || formData.npi_type === 'Select...') {
            newErrors.npi_type = 'Please select NPI type';
        }

        // Conditional NPI validation based on type
        if (formData.npi_type === 'Individual Provider') {
            if (!formData.personal_npin || formData.personal_npin.trim() === '') {
                newErrors.personal_npin = 'Individual NPI is required';
            }
        } else if (formData.npi_type === 'Organization/Group') {
            if (!formData.npin || formData.npin.trim() === '') {
                newErrors.npin = 'NPI is required';
            }
        }

        // Dropdown validations
        if (formData.state === 'Select...') newErrors.state = 'Please select state';

        // Password required only for new providers
        if (!isEdit && !formData.password.trim()) {
            newErrors.password = 'Password is required';
        } else if (!isEdit && formData.password.length < 6) {
            newErrors.password = 'Password must be at least 6 characters';
        }

        setErrors(newErrors);
        return Object.keys(newErrors).length === 0;
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        if (validateForm()) {
            // Prepare data for submission
            const submitData = { ...formData };

            // Remove password field if editing and it's empty
            if (isEdit && !submitData.password) {
                delete submitData.password;
            }

            // Call onSubmit and handle response
            const result = await onSubmit(submitData);

            // Check if there are field-specific errors from backend
            if (result && !result.success && result.fieldErrors) {
                const backendErrors = {};

                // Transform backend errors to form error format
                // Backend: {email: ["error message"]} -> Form: {email: "error message"}
                Object.keys(result.fieldErrors).forEach(field => {
                    const errorMessages = result.fieldErrors[field];
                    if (Array.isArray(errorMessages) && errorMessages.length > 0) {
                        backendErrors[field] = errorMessages[0]; // Take first error message
                    }
                });

                setErrors(backendErrors);

                // Scroll to first error field
                const firstErrorField = Object.keys(backendErrors)[0];
                if (firstErrorField && fieldRefs.current[firstErrorField]) {
                    fieldRefs.current[firstErrorField].scrollIntoView({
                        behavior: 'smooth',
                        block: 'center'
                    });
                    fieldRefs.current[firstErrorField].focus();
                }
            }
        }
    };

    return (
        <div className="min-h-screen bg-gray-50">
            {/* Header */}
            <div className="bg-white border-b border-gray-200 px-6 py-4">
                <button
                    onClick={onCancel}
                    className="flex items-center gap-2 text-gray-600 hover:text-gray-900 mb-4 transition-colors"
                >
                    <ArrowLeftIcon />
                    <span className="text-sm font-medium">Back to Service Providers</span>
                </button>

                <div>
                    <h1 className="text-2xl font-semibold text-gray-900">
                        {isEdit ? 'Edit Service Provider' : 'Add New Service Provider'}
                    </h1>
                    <p className="text-sm text-gray-500 mt-1">
                        Please fill in the required information.
                    </p>
                </div>
            </div>

            {/* Content Sections */}
            <form onSubmit={handleSubmit} className="max-w-5xl mx-auto p-6 space-y-6">
                {/* Personal Information */}
                <div className="bg-white rounded-lg border border-gray-200 p-6">
                    <h2 className="text-lg font-semibold text-gray-900 mb-6">Personal information</h2>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <ScreenInput
                            ref={el => fieldRefs.current.first_name = el}
                            label="First Name *"
                            name="first_name"
                            value={formData.first_name}
                            onChange={handleChange}
                            error={errors.first_name}
                            placeholder="Enter first name"
                        />

                        <ScreenInput
                            ref={el => fieldRefs.current.last_name = el}
                            label="Last Name *"
                            name="last_name"
                            value={formData.last_name}
                            onChange={handleChange}
                            error={errors.last_name}
                            placeholder="Enter last name"
                        />

                        <ScreenInput
                            ref={el => fieldRefs.current.email = el}
                            label="Email Address *"
                            type="email"
                            name="email"
                            value={formData.email}
                            onChange={handleChange}
                            error={errors.email}
                            placeholder="Enter email address"
                        />

                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-2">
                                Phone Number *
                            </label>
                            <PhoneInput
                                country={'us'}
                                value={formData.phone}
                                onChange={(value) => {
                                    setFormData(prev => ({ ...prev, phone: value }));
                                    if (errors.phone) setErrors(prev => ({ ...prev, phone: '' }));
                                }}
                                inputProps={{
                                    name: 'phone',
                                    required: true,
                                    className: `w-full bg-white border ${errors.phone ? 'border-red-300' : 'border-gray-200'} rounded-md px-4 py-3 pl-12 text-sm text-gray-900 placeholder-gray-300 focus:outline-none focus:border-gray-400 focus:ring-1 focus:ring-gray-100 transition-all`
                                }}
                                containerClass="!w-full"
                                inputStyle={{ width: '100%', height: '46px' }}
                                buttonStyle={{ background: 'transparent', border: 'none', left: '8px' }}
                            />
                            {errors.phone && <p className="mt-1 text-sm text-red-600">{errors.phone}</p>}
                        </div>

                        {!isEdit && (
                            <PasswordInput
                                ref={el => fieldRefs.current.password = el}
                                label="Password *"
                                name="password"
                                value={formData.password}
                                onChange={handleChange}
                                error={errors.password}
                                placeholder="Enter password"
                                className="col-span-2"
                            />
                        )}
                    </div>
                </div>

                {/* Professional Details */}
                <div className="bg-white rounded-lg border border-gray-200 p-6">
                    <h2 className="text-lg font-semibold text-gray-900 mb-6">Professional Details</h2>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <ScreenInput
                            ref={el => fieldRefs.current.provider_name = el}
                            label="Provider Name *"
                            name="provider_name"
                            value={formData.provider_name}
                            onChange={handleChange}
                            error={errors.provider_name}
                            placeholder="Enter provider name"
                        />

                        <ScreenInput
                            ref={el => fieldRefs.current.group = el}
                            label="Clinic/Practice Name *"
                            name="group"
                            value={formData.group}
                            onChange={handleChange}
                            error={errors.group}
                            placeholder="Enter clinic/practice name"
                        />

                        {/* NPI Type Dropdown */}
                        <ScreenSelect
                            ref={el => fieldRefs.current.npi_type = el}
                            label="NPI Type *"
                            name="npi_type"
                            value={formData.npi_type}
                            onChange={handleChange}
                            error={errors.npi_type}
                            options={["Select...", "Individual Provider", "Organization/Group"]}
                        />

                        {/* Conditional NPI Fields */}
                        {formData.npi_type === "Organization/Group" && (
                            <ScreenInput
                                ref={el => fieldRefs.current.npin = el}
                                label="NPI *"
                                name="npin"
                                value={formData.npin}
                                onChange={handleChange}
                                error={errors.npin}
                                placeholder="Enter NPI"
                            />
                        )}

                        {formData.npi_type === "Individual Provider" && (
                            <ScreenInput
                                ref={el => fieldRefs.current.personal_npin = el}
                                label="Individual NPI *"
                                name="personal_npin"
                                value={formData.personal_npin}
                                onChange={handleChange}
                                error={errors.personal_npin}
                                placeholder="Enter Individual NPI"
                            />
                        )}

                        <ScreenInput
                            ref={el => fieldRefs.current.ein = el}
                            label="EIN *"
                            name="ein"
                            value={formData.ein}
                            onChange={handleChange}
                            error={errors.ein}
                            placeholder="Enter EIN"
                        />
                    </div>
                </div>

                {/* Location */}
                <div className="bg-white rounded-lg border border-gray-200 p-6">
                    <h2 className="text-lg font-semibold text-gray-900 mb-6">Location</h2>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <ScreenInput
                            ref={el => fieldRefs.current.street = el}
                            label="Street Address *"
                            name="street"
                            value={formData.street}
                            onChange={handleChange}
                            error={errors.street}
                            placeholder="Enter street address"
                            className="col-span-2"
                        />

                        <ScreenSelect
                            ref={el => fieldRefs.current.state = el}
                            label="State *"
                            name="state"
                            value={formData.state}
                            onChange={handleChange}
                            error={errors.state}
                            options={["Select...", ...statesList]}
                        />

                        <ScreenInput
                            ref={el => fieldRefs.current.city = el}
                            label="City *"
                            name="city"
                            value={formData.city}
                            onChange={handleChange}
                            error={errors.city}
                            placeholder="Enter city name"
                        />

                        <ScreenInput
                            ref={el => fieldRefs.current.zip_code = el}
                            label="Zip Code *"
                            name="zip_code"
                            value={formData.zip_code}
                            onChange={handleChange}
                            error={errors.zip_code}
                            placeholder="Enter zip code"
                        />
                    </div>
                </div>

                {/* Footer Actions */}
                <div className="flex justify-end gap-4 pt-4">
                    <button
                        type="button"
                        onClick={onCancel}
                        className="px-6 py-3 border border-gray-300 rounded-md text-sm font-medium text-gray-700 hover:bg-gray-50 transition-colors"
                    >
                        Cancel
                    </button>

                    <button
                        type="submit"
                        disabled={isLoading}
                        className="px-6 py-3 bg-blue-600 text-white rounded-md text-sm font-medium hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                    >
                        {isLoading ? (
                            <>
                                <span className="inline-block animate-spin mr-2">⏳</span>
                                Saving...
                            </>
                        ) : (
                            `${isEdit ? 'Update' : 'Save'} Provider`
                        )}
                    </button>
                </div>
            </form>
        </div>
    );
};

export default ServiceProviderForm;