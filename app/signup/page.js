import SignUp from "@/components/auth/SignUp";
import AuthLayout from "@/components/auth/AuthLayout";

export const metadata = {
  title: "Sign Up - Nexera Bio",
  description: "Create your Distributor account",
};

export default function SignUpPage() {
  return (
    <AuthLayout>
      <SignUp />
    </AuthLayout>
  );
}
