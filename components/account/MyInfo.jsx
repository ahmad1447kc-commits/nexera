import React from 'react';

const MyInfo = ({ user }) => {
    const isSalesAgent = user?.role === 'sales_agent';
    const isServiceProvider = user?.role === 'service_provider';

    return (
        <div className="w-full animate-fadeIn">
            <h2 className="text-3xl font-bold text-gray-900 mb-8">My Info</h2>

            <h3 className="text-xl font-medium text-gray-900 mb-6">Personal Information</h3>

            <div className="border-b border-gray-100 pb-8 space-y-6">
                {/* First Name - Common for both roles */}
                <div className="flex justify-between items-center group">
                    <div className="space-y-1">
                        <label className="block text-sm text-gray-400">First Name</label>
                        <div className="font-bold text-gray-900">{user?.first_name || 'N/A'}</div>
                    </div>
                </div>

                {/* Last Name - Common for both roles */}
                <div className="flex justify-between items-center group">
                    <div className="space-y-1">
                        <label className="block text-sm text-gray-400">Last Name</label>
                        <div className="font-bold text-gray-900">{user?.last_name || 'N/A'}</div>
                    </div>
                </div>

                {/* Date of Birth - Service Provider Only */}
                {isServiceProvider && (
                    <div className="flex justify-between items-center group">
                        <div className="space-y-1">
                            <label className="block text-sm text-gray-400">Date of Birth</label>
                            <div className="font-bold text-gray-900">{user?.date_of_birth || 'N/A'}</div>
                        </div>
                    </div>
                )}

                {/* Email - Common for both roles */}
                <div className="flex justify-between items-center group">
                    <div className="space-y-1">
                        <label className="block text-sm text-gray-400">Email Address</label>
                        <div className="font-bold text-gray-900">{user?.email || 'N/A'}</div>
                    </div>
                </div>

                {/* Phone Number - Common for both roles */}
                <div className="flex justify-between items-center group">
                    <div className="space-y-1">
                        <label className="block text-sm text-gray-400">Phone Number</label>
                        <div className="font-bold text-gray-900">{user?.phone || 'N/A'}</div>
                    </div>
                </div>

                {/* Password - Common for both roles */}
                <div className="flex justify-between items-center group">
                    <div className="space-y-1">
                        <label className="block text-sm text-gray-400">Password</label>
                        <div className="font-bold text-gray-900 tracking-widest text-lg">••••••••</div>
                    </div>
                </div>
            </div>

            {/* Professional Details - Service Provider Only */}
            {isServiceProvider && (
                <>
                    <h3 className="text-xl font-medium text-gray-900 mb-6 mt-12">Professional Details</h3>
                    <div className="border-b border-gray-100 pb-8 space-y-6">
                        <div className="flex justify-between items-center group">
                            <div className="space-y-1">
                                <label className="block text-sm text-gray-400">Group Name (Clinic)</label>
                                <div className="font-bold text-gray-900">{user?.group || 'N/A'}</div>
                            </div>
                        </div>

                        <div className="flex justify-between items-center group">
                            <div className="space-y-1">
                                <label className="block text-sm text-gray-400">NPIN</label>
                                <div className="font-bold text-gray-900">{user?.npin || 'N/A'}</div>
                            </div>
                        </div>

                        <div className="flex justify-between items-center group">
                            <div className="space-y-1">
                                <label className="block text-sm text-gray-400">Individual NPIN</label>
                                <div className="font-bold text-gray-900">{user?.personal_npin || 'N/A'}</div>
                            </div>
                        </div>

                        <div className="flex justify-between items-center group">
                            <div className="space-y-1">
                                <label className="block text-sm text-gray-400">EIN</label>
                                <div className="font-bold text-gray-900">{user?.ein || 'N/A'}</div>
                            </div>
                        </div>

                        <div className="flex justify-between items-center group">
                            <div className="space-y-1">
                                <label className="block text-sm text-gray-400">Fulfillment Method</label>
                                <div className="font-bold text-gray-900">{user?.fulfillment || 'N/A'}</div>
                            </div>
                        </div>
                    </div>
                </>
            )}

            {/* Address Section */}
            <h3 className="text-xl font-medium text-gray-900 mb-6 mt-12">Address</h3>
            <div className="border-b border-gray-100 pb-8 space-y-6">
                {/* Country - Sales Agent Only */}
                {isSalesAgent && (
                    <div className="flex justify-between items-center group">
                        <div className="space-y-1">
                            <label className="block text-sm text-gray-400">Country</label>
                            <div className="font-bold text-gray-900">{user?.country || 'N/A'}</div>
                        </div>
                    </div>
                )}

                {/* Street - Common for both roles */}
                <div className="flex justify-between items-center group">
                    <div className="space-y-1">
                        <label className="block text-sm text-gray-400">Street Address</label>
                        <div className="font-bold text-gray-900">{user?.street || 'N/A'}</div>
                    </div>
                </div>

                {/* City - Sales Agent Only */}
                {isSalesAgent && (
                    <div className="flex justify-between items-center group">
                        <div className="space-y-1">
                            <label className="block text-sm text-gray-400">City</label>
                            <div className="font-bold text-gray-900">{user?.city || 'N/A'}</div>
                        </div>
                    </div>
                )}

                {/* State - Common for both roles */}
                <div className="flex justify-between items-center group">
                    <div className="space-y-1">
                        <label className="block text-sm text-gray-400">State</label>
                        <div className="font-bold text-gray-900">{user?.state || 'N/A'}</div>
                    </div>
                </div>

                {/* Zip Code - Service Provider Only */}
                {isServiceProvider && (
                    <>
                        <div className="flex justify-between items-center group">
                            <div className="space-y-1">
                                <label className="block text-sm text-gray-400">Zip Code</label>
                                <div className="font-bold text-gray-900">{user?.zip_code || 'N/A'}</div>
                            </div>
                        </div>

                        <div className="flex justify-between items-center group">
                            <div className="space-y-1">
                                <label className="block text-sm text-gray-400">Country</label>
                                <div className="font-bold text-gray-900">{user?.country || 'N/A'}</div>
                            </div>
                        </div>
                    </>
                )}
            </div>

            {/* Admin Approval Status - Sales Agent Only */}
            {isSalesAgent && (
                <>
                    <h3 className="text-xl font-medium text-gray-900 mb-6 mt-12">Account Status</h3>
                    <div className="pb-8 space-y-6">
                        <div className="flex justify-between items-center group">
                            <div className="space-y-1">
                                <label className="block text-sm text-gray-400">Approval Status</label>
                                <div className="font-bold text-gray-900">
                                    {user?.admin_approved ? (
                                        <span className="text-green-600">Approved</span>
                                    ) : (
                                        <span className="text-orange-600">Pending Approval</span>
                                    )}
                                </div>
                            </div>
                        </div>
                    </div>
                </>
            )}

        

          

        </div>
    );
}

export default MyInfo;
