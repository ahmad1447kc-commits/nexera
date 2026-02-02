"use client";

import React from "react";
import { useRouter, usePathname } from "next/navigation";
import { SIDEBAR_MENU } from "../../constants";
import { LogOut, ExternalLink, Globe } from "lucide-react";
import toast from "react-hot-toast";
import Image from "next/image";
import { useSelector } from "react-redux";
import { selectBehalfMode } from "@/store/slices/behalfSlice";

const Sidebar = ({ isOpen, onClose }) => {
  const router = useRouter();
  const pathname = usePathname();
  const isBehalfMode = useSelector(selectBehalfMode);

  const handleLogout = () => {
    localStorage.removeItem("admin_token");
    localStorage.removeItem("admin_user");
    toast.success("Logged out successfully");
    router.push("/admin");
  };

  const handleNavigation = (href) => {
    // Intercept Place Order / Shop navigation
    if (href === '/admin/shop' && !isBehalfMode) {
      toast.error("Please select a Service Provider from the list first to place an order.", {
        duration: 4000,
        icon: '⚠️'
      });
      router.push('/admin/service-providers'); // Redirect to provider list
      onClose?.();
      return;
    }

    router.push(href);
    onClose?.();
  };

  return (
    <aside
      className={`
      fixed inset-y-0 left-0 z-50 w-64 bg-white border-r border-slate-200
      transform transition-transform duration-300 ease-in-out
      ${isOpen ? "translate-x-0" : "-translate-x-full"}
      lg:relative lg:translate-x-0 lg:inset-auto lg:min-h-screen
      flex flex-col
    `}
    >
      {/* Header / Logo */}
      <div className="p-6 flex items-center gap-3">
        <Image src="/assets/web-logo.png" alt="Logo" width={120} height={120} />
      </div>

      {/* Navigation Links */}
      <nav className="flex-1 overflow-y-auto px-4 py-2 space-y-6">
        {SIDEBAR_MENU.map((section, idx) => (
          <div key={idx}>
            <h3 className="px-4 text-[11px] font-semibold text-slate-400 uppercase tracking-wider mb-2">
              {section.title}
            </h3>
            <ul className="space-y-1">
              {section.items.map((item) => (
                <li key={item.id}>
                  <button
                    onClick={() => handleNavigation(item.href)}
                    className={`
                      w-full flex items-center gap-3 px-4 hover:cursor-pointer py-2.5 rounded-lg text-sm font-medium transition-colors
                      ${pathname === item.href
                        ? "bg-[#003366] text-white"
                        : "text-slate-500 hover:bg-slate-50 hover:text-slate-900"
                      }
                    `}
                  >
                    {item.icon}
                    {item.name}
                  </button>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </nav>

      {/* Footer Area */}
      <div className="p-4 border-t border-slate-100 space-y-4">
        {/* Profile Card */}
        <div className="flex items-center justify-between p-2">
          <div className="flex items-center gap-3">
            <img
              src="/assets/logo-symbol.png"
              alt="User"
              className="w-10 h-10 rounded-full border border-slate-200"
            />
            <div className="overflow-hidden">
              <p className="text-sm font-semibold text-slate-900 truncate">
                Admin User
              </p>
              <p className="text-xs text-slate-500 truncate">
                admin@nexera.com
              </p>
            </div>
          </div>
          <button
            onClick={handleLogout}
            className="text-slate-400 hover:text-slate-600"
            title="Logout"
          >
            <LogOut size={18} />
          </button>
        </div>

        {/* Action Button */}
        {/* <button
          onClick={() => window.open('/', '_blank')}
          className="w-full flex items-center justify-between px-4 py-2.5 border border-slate-200 rounded-lg text-sm font-medium text-slate-700 hover:bg-slate-50 transition-colors"
        >
          <div className="flex items-center gap-2">
            <Globe size={18} className="text-slate-400" />
            Visit Website
          </div>
          <ExternalLink size={16} className="text-slate-400" />
        </button> */}
      </div>
    </aside>
  );
};

export default Sidebar;
