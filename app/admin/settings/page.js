"use client"
import AdminProtectedRoute from '@/admin/components/auth/AdminProtectedRoute';
import ProfileSettings from '@/admin/components/settings/ProfileSettings';

const SettingsPage = () => {
  return (
    <AdminProtectedRoute>
      <ProfileSettings />
    </AdminProtectedRoute>
  );
};

export default SettingsPage;
