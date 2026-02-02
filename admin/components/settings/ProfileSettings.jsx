"use client"
import { useState, useEffect } from 'react';
import { User, Mail, Shield, Lock, Eye, EyeOff, Check, X, Edit2, Copy, Calendar } from 'lucide-react';
import { changePassword } from '@/admin/lib/api/adminApi';

const ProfileSettings = () => {
  const [userData, setUserData] = useState(null);
  const [passwordData, setPasswordData] = useState({
    old_password: '',
    new_password: '',
    confirm_password: ''
  });
  const [showPasswords, setShowPasswords] = useState({
    old: false,
    new: false,
    confirm: false
  });
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);
  const [successMessage, setSuccessMessage] = useState('');
  const [errorMessage, setErrorMessage] = useState('');

  useEffect(() => {
    // Get user data from localStorage
    const adminUser = localStorage.getItem('admin_user');
    if (adminUser) {
      try {
        const user = JSON.parse(adminUser);
        setUserData(user);
      } catch (error) {
        console.error('Error parsing user data:', error);
      }
    }
  }, []);

  const validatePassword = (password) => {
    const minLength = 8;
    const hasUpperCase = /[A-Z]/.test(password);
    const hasLowerCase = /[a-z]/.test(password);
    const hasNumbers = /\d/.test(password);
    const hasSpecialChar = /[!@#$%^&*(),.?":{}|<>]/.test(password);

    return {
      minLength: password.length >= minLength,
      hasUpperCase,
      hasLowerCase,
      hasNumbers,
      hasSpecialChar,
      isValid: password.length >= minLength && hasUpperCase && hasLowerCase && hasNumbers && hasSpecialChar
    };
  };

  const handlePasswordChange = (e) => {
    const { name, value } = e.target;
    setPasswordData(prev => ({
      ...prev,
      [name]: value
    }));

    // Clear errors when user types
    if (errors[name]) {
      setErrors(prev => ({
        ...prev,
        [name]: ''
      }));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setErrors({});
    setSuccessMessage('');
    setErrorMessage('');

    // Validation
    const newErrors = {};

    if (!passwordData.old_password) {
      newErrors.old_password = 'Current password is required';
    }

    if (!passwordData.new_password) {
      newErrors.new_password = 'New password is required';
    } else {
      const validation = validatePassword(passwordData.new_password);
      if (!validation.isValid) {
        newErrors.new_password = 'Password does not meet requirements';
      }
    }

    if (!passwordData.confirm_password) {
      newErrors.confirm_password = 'Please confirm your new password';
    } else if (passwordData.new_password !== passwordData.confirm_password) {
      newErrors.confirm_password = 'Passwords do not match';
    }

    if (passwordData.old_password === passwordData.new_password) {
      newErrors.new_password = 'New password must be different from current password';
    }

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    setLoading(true);

    try {
      const token = localStorage.getItem('admin_token');
      const response = await changePassword({
        user_id: userData.id,
        email: userData.email,
        old_password: passwordData.old_password,
        new_password: passwordData.new_password
      }, token);

      setSuccessMessage('Password changed successfully!');
      setPasswordData({
        old_password: '',
        new_password: '',
        confirm_password: ''
      });

      // Clear success message after 3 seconds
      setTimeout(() => {
        setSuccessMessage('');
      }, 3000);

    } catch (error) {
      setErrorMessage(error.message || 'Failed to change password. Please check your current password and try again.');
    } finally {
      setLoading(false);
    }
  };

  const togglePasswordVisibility = (field) => {
    setShowPasswords(prev => ({
      ...prev,
      [field]: !prev[field]
    }));
  };

  const passwordValidation = validatePassword(passwordData.new_password);

  if (!userData) {
    return (
      <div className="flex items-center justify-center h-96">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto p-6">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Change Password Section */}
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
          <h2 className="text-xl font-semibold text-gray-800 mb-6">Change Password</h2>
          
          <form onSubmit={handleSubmit} className="space-y-4">
            {/* Current Password */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Current Password
              </label>
              <div className="relative">
                <input
                  type={showPasswords.old ? "text" : "password"}
                  name="old_password"
                  value={passwordData.old_password}
                  onChange={handlePasswordChange}
                  className={`w-full px-4 py-2.5 pr-12 border rounded-md focus:outline-none focus:ring-1 focus:ring-blue-500 focus:border-blue-500 ${
                    errors.old_password ? 'border-red-500' : 'border-gray-300'
                  }`}
                  placeholder="Enter password"
                />
                <button
                  type="button"
                  onClick={() => togglePasswordVisibility('old')}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600"
                >
                  {showPasswords.old ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                </button>
              </div>
              {errors.old_password && (
                <p className="mt-1 text-sm text-red-500">{errors.old_password}</p>
              )}
              {/* <a href="#" className="text-sm text-blue-600 hover:text-blue-700 mt-2 inline-block">
                Forgot Current Password? Click here
              </a> */}
            </div>

            {/* New Password */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                New Password
              </label>
              <div className="relative">
                <input
                  type={showPasswords.new ? "text" : "password"}
                  name="new_password"
                  value={passwordData.new_password}
                  onChange={handlePasswordChange}
                  className={`w-full px-4 py-2.5 pr-12 border rounded-md focus:outline-none focus:ring-1 focus:ring-blue-500 focus:border-blue-500 ${
                    errors.new_password ? 'border-red-500' : 'border-gray-300'
                  }`}
                  placeholder="Enter password"
                />
                <button
                  type="button"
                  onClick={() => togglePasswordVisibility('new')}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600"
                >
                  {showPasswords.new ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                </button>
              </div>
              {errors.new_password && (
                <p className="mt-1 text-sm text-red-500">{errors.new_password}</p>
              )}
            </div>

            {/* Re-enter Password */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Re-enter Password
              </label>
              <div className="relative">
                <input
                  type={showPasswords.confirm ? "text" : "password"}
                  name="confirm_password"
                  value={passwordData.confirm_password}
                  onChange={handlePasswordChange}
                  className={`w-full px-4 py-2.5 pr-12 border rounded-md focus:outline-none focus:ring-1 focus:ring-blue-500 focus:border-blue-500 ${
                    errors.confirm_password ? 'border-red-500' : 'border-gray-300'
                  }`}
                  placeholder="Enter password"
                />
                <button
                  type="button"
                  onClick={() => togglePasswordVisibility('confirm')}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600"
                >
                  {showPasswords.confirm ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                </button>
              </div>
              {errors.confirm_password && (
                <p className="mt-1 text-sm text-red-500">{errors.confirm_password}</p>
              )}
            </div>

            {successMessage && (
              <div className="p-3 bg-green-50 border border-green-200 text-green-800 rounded-md text-sm flex items-center">
                <Check className="w-4 h-4 mr-2" />
                {successMessage}
              </div>
            )}

            {errorMessage && (
              <div className="p-3 bg-red-50 border border-red-200 text-red-800 rounded-md text-sm flex items-center">
                <X className="w-4 h-4 mr-2" />
                {errorMessage}
              </div>
            )}

            <button
              type="submit"
              className="w-full px-6 py-3 bg-blue-900 text-white rounded-md hover:bg-blue-800 transition-colors font-medium disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center"
              disabled={loading}
            >
              {loading ? (
                <>
                  <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white mr-2"></div>
                  Saving...
                </>
              ) : (
                'Save Change'
              )}
            </button>
          </form>
        </div>

        {/* Profile Update Section */}
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-xl font-semibold text-gray-800">Profile Update</h2>
            {/* <button className="text-gray-500 hover:text-gray-700 flex items-center text-sm">
              <Edit2 className="w-4 h-4 mr-1" />
              Edit
            </button> */}
          </div>

          {/* Profile Avatar and Email */}
          <div className="flex items-center mb-6">
            <div className="w-16 h-16 bg-gray-300 rounded-full flex items-center justify-center overflow-hidden">
              {userData.first_name && userData.last_name ? (
                <span className="text-2xl font-semibold text-gray-600">
                  {userData.first_name.charAt(0)}{userData.last_name.charAt(0)}
                </span>
              ) : (
                <User className="w-8 h-8 text-gray-500" />
              )}
            </div>
            <div className="ml-4">
              <h3 className="text-lg font-semibold text-gray-800">
                {userData.first_name && userData.last_name
                  ? `${userData.first_name} ${userData.last_name}`
                  : userData.username}
              </h3>
              <div className="flex items-center text-sm text-gray-600">
                <span>{userData.email}</span>
                {/* <button className="ml-2 text-gray-400 hover:text-gray-600">
                  <Copy className="w-4 h-4" />
                </button> */}
              </div>
            </div>
          </div>

          {/* Profile Form */}
          <div className="space-y-4">
            {/* First Name and Last Name */}
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  First Name
                </label>
                <input
                  type="text"
                  disabled={true}
                  value={userData.first_name || ''}
                  readOnly
                  className="w-full px-4 hover:cursor-not-allowed py-2.5 border border-gray-300 rounded-md bg-gray-50 text-gray-800"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Last Name
                </label>
                <input
                  type="text"
                    disabled={true}
                  value={userData.last_name || ''}
                  readOnly
                  className="w-full hover:cursor-not-allowed px-4 py-2.5 border border-gray-300 rounded-md bg-gray-50 text-gray-800"
                />
              </div>
            </div>

            {/* Password and Phone Number */}
            <div className="grid grid-cols-2 gap-4">
               <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  E-mail
                </label>
                <input
                  type="email"
                    disabled={true}
                  value={userData.email || ''}
                  readOnly
                  className="w-full hover:cursor-not-allowed px-4 py-2.5 border border-gray-300 rounded-md bg-gray-50 text-gray-800"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Password
                </label>
                <div className="relative">
                  <input
                    type="password"
                    value="**********"
                    readOnly
                      disabled={true}
                    className="w-full px-4 hover:cursor-not-allowed py-2.5 pr-12 border border-gray-300 rounded-md bg-gray-50 text-gray-800"
                  />
                  {/* <button className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400">
                    <Eye className="w-5 h-5" />
                  </button> */}
                </div>
              </div>
             
            </div>

           
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProfileSettings;