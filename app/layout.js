import { Onest } from "next/font/google";
import "./globals.css";
import ConditionalLayout from "@/components/layout/ConditionalLayout";
import ReduxProvider from "@/store/ReduxProvider";
import QueryProvider from "@/lib/providers/QueryProvider";
import { Toaster } from 'react-hot-toast';

const onest = Onest({
  variable: "--font-onest",
  subsets: ["latin"],
});

export const metadata = {
  title: "Nexera Bio",
  description: "Premium peptides, supplements, and research compounds",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body
        className={`${onest.variable} antialiased`}
      >
        <QueryProvider>
          <ReduxProvider>
            <Toaster
              position="top-right"
              toastOptions={{
                duration: 3000,
                style: {
                  background: '#fff',
                  color: '#363636',
                  fontSize: '14px',
                  padding: '16px',
                  borderRadius: '8px',
                  boxShadow: '0 4px 12px rgba(0, 0, 0, 0.15)',
                },
                success: {
                  iconTheme: {
                    primary: '#10b981',
                    secondary: '#fff',
                  },
                },
              }}
            />
            <ConditionalLayout>
              {children}
            </ConditionalLayout>
          </ReduxProvider>
        </QueryProvider>
      </body>
    </html>
  );
}
