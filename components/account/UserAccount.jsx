import React, { useState } from 'react';
import Orders from './Orders';
import MyInfo from './MyInfo';
import ServiceProvidersList from './service-providers/ServiceProvidersList';
import SpecialPricingRequestList from './special-pricing/SpecialPricingRequestList';
import { getAuthUser } from '@/lib/utils/auth';

// --- Logout Confirmation Modal ---
const LogoutConfirmModal = ({ isOpen, onClose, onConfirm, isLoading }) => {
    if (!isOpen) return null;

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            {/* Backdrop */}
            <div
                className="absolute inset-0 bg-black/50 backdrop-blur-sm"
                onClick={!isLoading ? onClose : undefined}
            />

            {/* Modal */}
            <div className="relative bg-white rounded-2xl shadow-2xl w-full max-w-md p-8 animate-fadeIn">
                {/* Icon */}
                <div className="flex justify-center mb-6">
                    <div className="w-16 h-16 bg-red-100 rounded-full flex items-center justify-center">
                        <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="#ef4444" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                            <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4" />
                            <polyline points="16 17 21 12 16 7" />
                            <line x1="21" y1="12" x2="9" y2="12" />
                        </svg>
                    </div>
                </div>

                {/* Content */}
                <h3 className="text-xl font-bold text-gray-900 text-center mb-2">
                    Sign Out
                </h3>
                <p className="text-gray-500 text-center mb-8">
                    Are you sure you want to sign out of your account?
                </p>

                {/* Actions */}
                <div className="flex gap-4">
                    <button
                        onClick={onClose}
                        disabled={isLoading}
                        className="flex-1 px-6 py-3 bg-gray-100 text-gray-700 rounded-lg font-semibold hover:bg-gray-200 transition-all disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                        Cancel
                    </button>
                    <button
                        onClick={onConfirm}
                        disabled={isLoading}
                        className="flex-1 px-6 py-3 bg-red-500 text-white rounded-lg font-semibold hover:bg-red-600 transition-all disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
                    >
                        {isLoading ? (
                            <>
                                <svg className="animate-spin h-5 w-5" viewBox="0 0 24 24">
                                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none" />
                                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                                </svg>
                                Signing out...
                            </>
                        ) : (
                            'Yes, Sign Out'
                        )}
                    </button>
                </div>
            </div>
        </div>
    );
};

// --- Icons ---
const UserIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2" />
        <circle cx="12" cy="7" r="4" />
    </svg>
);

const ShoppingBagIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z" />
        <line x1="3" y1="6" x2="21" y2="6" />
        <path d="M16 10a4 4 0 0 1-8 0" />
    </svg>
);

const UsersIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
        <circle cx="9" cy="7" r="4" />
        <path d="M23 21v-2a4 4 0 0 0-3-3.87" />
        <path d="M16 3.13a4 4 0 0 1 0 7.75" />
    </svg>
);

const DollarSignIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <line x1="12" y1="1" x2="12" y2="23" />
        <path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6" />
    </svg>
);

const LogOutIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4" />
        <polyline points="16 17 21 12 16 7" />
        <line x1="21" y1="12" x2="9" y2="12" />
    </svg>
);

// --- Main UserAccount Component ---



const UserAccount = ({ onSignOut }) => {
    const [activeTab, setActiveTab] = useState('orders');
    const [showLogoutModal, setShowLogoutModal] = useState(false);
    const [isLoggingOut, setIsLoggingOut] = useState(false);

    // Get user data
    const user = getAuthUser();
    const isSalesAgent = user?.role === 'sales_agent';
    const userName = user?.first_name || user?.name || 'User';

    // Handle logout confirmation
    const handleLogoutClick = () => {
        setShowLogoutModal(true);
    };

    const handleLogoutCancel = () => {
        setShowLogoutModal(false);
    };

    const handleLogoutConfirm = async () => {
        setIsLoggingOut(true);
        try {
            await onSignOut();
        } catch (error) {
            console.error('Logout error:', error);
        } finally {
            setIsLoggingOut(false);
            setShowLogoutModal(false);
        }
    };

    return (
        <section className="w-full bg-white min-h-screen pt-32 pb-24 px-4 md:px-8">
            <div className="max-w-[1400px] mx-auto flex flex-col lg:flex-row gap-16 items-start">

                {/* Sidebar */}
                <div className="w-full lg:w-64 flex-shrink-0 print:hidden">
                    <h1 className="text-4xl font-bold text-gray-900 mb-8">My Account</h1>

                    <div className="flex items-center gap-2 mb-2">
                        <div className="w-1 h-6 bg-black rounded-full"></div>
                        <span className="text-xl font-bold text-gray-900">Hello {userName}</span>
                    </div>
                    <p className="text-sm text-gray-400 mb-8 pl-3">Welcome to your Account</p>

                    <nav className="flex flex-col gap-2">
                        <button
                            onClick={() => setActiveTab('orders')}
                            className={`flex items-center gap-4 px-4 py-3 hover:cursor-pointer rounded-md transition-colors text-sm font-medium ${activeTab === 'orders'
                                    ? 'bg-[#f3f4f6] text-gray-900'
                                    : 'bg-white text-gray-600 hover:bg-gray-50'
                                }`}
                        >
                            <ShoppingBagIcon />
                            My orders
                        </button>

                        <button
                            onClick={() => setActiveTab('info')}
                            className={`flex items-center gap-4 px-4 py-3 hover:cursor-pointer  rounded-md transition-colors text-sm font-medium ${activeTab === 'info'
                                    ? 'bg-[#f3f4f6] text-gray-900'
                                    : 'bg-white text-gray-600 hover:bg-gray-50'
                                }`}
                        >
                            <UserIcon />
                            My info
                        </button>

                        {/* Only show Service Providers tab for Sales Agents */}
                        {isSalesAgent && (
                            <button
                                onClick={() => setActiveTab('providers')}
                                className={`flex items-center gap-4 px-4 py-3 hover:cursor-pointer  rounded-md transition-colors text-sm font-medium ${activeTab === 'providers'
                                        ? 'bg-[#f3f4f6] text-gray-900'
                                        : 'bg-white text-gray-600 hover:bg-gray-50'
                                    }`}
                            >
                                <UsersIcon />
                                Service Providers
                            </button>
                        )}

                        {/* Only show Request Special Pricing tab for Sales Agents */}
                        {isSalesAgent && (
                            <button
                                onClick={() => setActiveTab('specialPricing')}
                                className={`flex items-center hover:cursor-pointer  gap-4 px-4 py-3 rounded-md transition-colors text-sm font-medium ${activeTab === 'specialPricing'
                                        ? 'bg-[#f3f4f6] text-gray-900'
                                        : 'bg-white text-gray-600 hover:bg-gray-50'
                                    }`}
                            >
                                <DollarSignIcon />
                                Request Special Pricing
                            </button>
                        )}

                        <button
                            onClick={handleLogoutClick}
                            className="flex items-center gap-4 hover:cursor-pointer  px-4 py-3 rounded-md transition-colors text-sm font-medium bg-white text-gray-600 hover:bg-gray-50 text-left"
                        >
                            <LogOutIcon />
                            Sign out
                        </button>
                    </nav>
                </div>

                {/* Main Content Area */}
                <div className="flex-1 w-full overflow-hidden">
                    {activeTab === 'orders' && <Orders />}
                    {activeTab === 'info' && <MyInfo user={user} />}
                    {activeTab === 'providers' && isSalesAgent && <ServiceProvidersList />}
                    {activeTab === 'specialPricing' && isSalesAgent && <SpecialPricingRequestList />}
                </div>

            </div>

            {/* Logout Confirmation Modal */}
            <LogoutConfirmModal
                isOpen={showLogoutModal}
                onClose={handleLogoutCancel}
                onConfirm={handleLogoutConfirm}
                isLoading={isLoggingOut}
            />
        </section>
    );
};

export default UserAccount;