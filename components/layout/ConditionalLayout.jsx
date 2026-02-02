"use client"
import { usePathname, useRouter } from 'next/navigation';
import { useEffect } from 'react';
import Navbar from "@/components/navbar/navbar";
import Footer from "@/components/footer/FooterLayout";

const ConditionalLayout = ({ children }) => {
  const pathname = usePathname();
  const router = useRouter();

  // Check if admin/manufacturer is logged in and trying to access non-admin/manufacturer routes
  useEffect(() => {
    if (typeof window !== 'undefined') {
      const adminToken = localStorage.getItem('admin_token');
      const manufacturerToken = localStorage.getItem('manufacturer_token');
      const isAdminRoute = pathname.startsWith('/admin');
      const isManufacturerRoute = pathname.startsWith('/manufacturer');

      // If manufacturer is logged in and trying to access non-manufacturer routes
      if (manufacturerToken && !isManufacturerRoute) {
        // Redirect manufacturer to their orders page
        window.location.replace('/manufacturer/orders');
        return;
      }

      // If admin is logged in and trying to access non-admin routes
      if (adminToken && !isAdminRoute) {
        // Redirect admin to dashboard
        window.location.replace('/admin/dashboard');
      }
    }
  }, [pathname, router]);

  // Pages where navbar and footer should be hidden (all auth pages and admin pages)
  const hideNavAndFooter = pathname.startsWith('/reser-password') || pathname.startsWith('/admin') || pathname.startsWith('/manufacturer');

  return (
    <>
      {!hideNavAndFooter && <div className="print:hidden"><Navbar /></div>}
      {children}
      {!hideNavAndFooter && <div className="print:hidden"><Footer /></div>}
    </>
  );
};

export default ConditionalLayout;
