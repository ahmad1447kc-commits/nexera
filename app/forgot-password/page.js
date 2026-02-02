import ForgotPasswordFlow from "@/components/auth/ForgotPasswordFlow";
import AuthLayout from "@/components/auth/AuthLayout";

export const metadata = {
  title: "Forgot Password - Nexera Bio",
  description: "Reset your password",
};

export default function ForgotPasswordPage() {
  return (
    <AuthLayout>
      <ForgotPasswordFlow />
    </AuthLayout>
  );
}
