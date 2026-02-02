"use client"
import UserAccount from "@/components/account/UserAccount";
import ProtectedRoute from "@/components/guards/ProtectedRoute";
import { useLogout } from "@/lib/hooks/useAuth";

export default function AccountPage() {
  const handleLogout = useLogout();

  return (
    <ProtectedRoute>
      <UserAccount onSignOut={handleLogout} />
    </ProtectedRoute>
  );
}
