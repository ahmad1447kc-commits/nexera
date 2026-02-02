"use client";

import React, { useState, useEffect } from "react";
import { useRouter, usePathname } from "next/navigation";
import { MANUFACTURER_SIDEBAR_MENU } from "../../constants";
import { LogOut } from "lucide-react";
import toast from "react-hot-toast";
import Image from "next/image";

const ManufacturerSidebar = ({ isOpen, onClose }) => {
    const router = useRouter();
    const pathname = usePathname();
    const [manufacturerInfo, setManufacturerInfo] = useState({
        name: "Manufacturer",
        email: "manufacturer@nexera.com"
    });

    // Get manufacturer info from localStorage after component mounts (client-side only)
    useEffect(() => {
        try {
            const userStr = localStorage.getItem("manufacturer_user");
            if (userStr) {
                const user = JSON.parse(userStr);
                setManufacturerInfo({
                    name: `${user.first_name} ${user.last_name}`,
                    email: user.email,
                });
            }
        } catch (error) {
            console.error("Error parsing manufacturer_user:", error);
        }
    }, []);

    const handleLogout = () => {
        localStorage.removeItem("manufacturer_token");
        localStorage.removeItem("manufacturer_user");
        toast.success("Logged out successfully");
        router.push("/admin");
    };

    const handleNavigation = (href) => {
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
                {MANUFACTURER_SIDEBAR_MENU.map((section, idx) => (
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
                                {manufacturerInfo.name}
                            </p>
                            <p className="text-xs text-slate-500 truncate">
                                {manufacturerInfo.email}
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
            </div>
        </aside>
    );
};

export default ManufacturerSidebar;
