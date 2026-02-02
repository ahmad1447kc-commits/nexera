import { Suspense } from 'react';
import EmailVerificationSuccess from '@/components/auth/EmailVerificationSuccess';

export const metadata = {
    title: 'Email Verification Success',
    description: 'Your email has been verified successfully. Waiting for admin approval.',
};

export default function VerificationSuccessPage() {
    return (
        <Suspense fallback={<div>Loading...</div>}>
            <EmailVerificationSuccess />
        </Suspense>
    );
}
