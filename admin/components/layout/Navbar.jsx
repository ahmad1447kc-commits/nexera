"use client"
//dd
import { useSelector } from 'react-redux';
import { selectBehalfMode, selectServiceProvider } from '@/store/slices/behalfSlice';
import { selectTotalItems } from '@/store/slices/cartSlice';
import Link from 'next/link';
import { Search, Bell, Menu, X, ShoppingCart } from 'lucide-react';

const Navbar = ({ onMenuToggle, isSidebarOpen, pageTitle }) => {
  const isBehalfMode = useSelector(selectBehalfMode);
  const serviceProvider = useSelector(selectServiceProvider);
  const totalItems = useSelector(selectTotalItems);

  return (
    <header className="sticky top-0 z-40 bg-white border-b border-slate-200 px-4 py-3 lg:px-8 flex items-center justify-between transition-all">
      <div className="flex items-center gap-4">
        <button
          onClick={onMenuToggle}
          className="lg:hidden p-2 text-slate-600 hover:bg-slate-50 rounded-lg"
        >
          {isSidebarOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
        <h2 className="text-xl font-bold text-slate-800">{pageTitle}</h2>
      </div>

      <div className="flex items-center gap-4 flex-1 justify-end max-w-2xl ml-4">
        {/* Behalf Mode Banner & Cart */}
        {isBehalfMode && (
          <div className="flex items-center gap-3 mr-2">
            <div className="hidden md:block bg-indigo-600 text-white px-3 py-1.5 rounded-full text-xs font-semibold shadow-sm animate-pulse">
              Placing order for: {serviceProvider?.first_name} {serviceProvider?.last_name}
            </div>
            <Link
              href="/admin/cart"
              className="p-2.5 text-slate-500 hover:text-indigo-600 hover:bg-indigo-50 rounded-full relative transition-colors"
              title="View Cart"
            >
              <ShoppingCart size={20} />
              {totalItems > 0 && (
                <span className="absolute top-1 right-1 w-4 h-4 bg-red-500 border-2 border-white text-white text-[10px] font-bold rounded-full flex items-center justify-center">
                  {totalItems}
                </span>
              )}
            </Link>
          </div>
        )}

        {/* Search Bar */}
        <div className="relative flex-1 hidden md:block">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
          <input
            type="text"
            placeholder="Search data, users, or reports"
            className="w-full bg-slate-50 border-none rounded-full py-2.5 pl-11 pr-4 text-sm focus:ring-2 focus:ring-blue-100 transition-all outline-none text-slate-600"
          />
        </div>

        {/* Notifications */}
        <div className="flex items-center gap-3">
          <button className="p-2.5 text-slate-500 hover:bg-slate-50 rounded-full relative transition-colors">
            <Bell size={20} />
            <span className="absolute top-2 right-2 w-2 h-2 bg-red-500 rounded-full border-2 border-white"></span>
          </button>

          <button className="flex items-center gap-2 p-1 hover:bg-slate-50 rounded-full transition-colors">
            <img
              src="/assets/logo-symbol.png"
              alt="User"
              className="w-8 h-8 rounded-full border border-slate-200"
            />
          </button>
        </div>
      </div>
    </header>
  );
};

export default Navbar;
