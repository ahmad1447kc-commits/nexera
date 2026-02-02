
import React from 'react';
import { Search, Bell, Menu, X } from 'lucide-react';

//add

const Navbar = ({ onMenuToggle, isSidebarOpen, pageTitle }) => {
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
