import Login from "@/components/auth/Login";
import AuthLayout from "@/components/auth/AuthLayout";

export const metadata = {
  title: "Login - Nexera Bio",
  description: "Sign in to your account",
};

export default function LoginPage() {
  return (
    <AuthLayout>
      <Login />
    </AuthLayout>
  );
}
