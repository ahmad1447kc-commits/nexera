
import React from 'react';
import { SIDEBAR_MENU } from '../constants';
import { LogOut, ExternalLink, Globe } from 'lucide-react';



const Sidebar = ({ isOpen, onClose, activeId, onItemClick }) => {
  return (
    <aside className={`
      fixed inset-y-0 left-0 z-50 w-64 bg-white border-r border-slate-200 transform transition-transform duration-300 ease-in-out lg:translate-x-0 lg:static lg:inset-0
      ${isOpen ? 'translate-x-0' : '-translate-x-full'}
      flex flex-col h-full
    `}>
      {/* Header / Logo */}
      <div className="p-6 flex items-center gap-3">
        <div className="w-10 h-10 bg-slate-100 rounded-lg flex items-center justify-center">
            <svg viewBox="0 0 40 40" className="w-8 h-8 text-[#003366] fill-current" xmlns="http://www.w3.org/2000/svg">
                <path d="M20 5C11.7 5 5 11.7 5 20s6.7 15 15 15 15-6.7 15-15S28.3 5 20 5zm0 28c-7.2 0-13-5.8-13-13S12.8 7 20 7s13 5.8 13 13-5.8 13-13 13z"/>
                <path d="M20 12l-6 6 1.4 1.4L19 15.8V28h2V15.8l3.6 3.6L26 18l-6-6z"/>
            </svg>
        </div>
        <div>
          <h1 className="text-xl font-bold text-[#003366] tracking-tight leading-none uppercase">Nexera</h1>
          <p className="text-xs font-semibold text-teal-500 uppercase">Bio</p>
        </div>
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
                    onClick={() => {
                      onItemClick(item.id);
                      onClose?.();
                    }}
                    className={`
                      w-full flex items-center  gap-3 px-4 py-2.5 rounded-lg text-sm font-medium transition-colors
                      ${activeId === item.id 
                        ? 'bg-[#003366] text-white hover:cursor-pointer' 
                        : 'text-slate-500 hover:bg-slate-50 hover:text-slate-900 hover:cursor-pointer'}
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
              <p className="text-sm font-semibold text-slate-900 truncate">Dealport</p>
              <p className="text-xs text-slate-500 truncate">Mark@thedesigner...</p>
            </div>
          </div>
          <button className="text-slate-400 hover:text-slate-600">
            <LogOut size={18} />
          </button>
        </div>

        {/* Action Button */}
        {/* <button className="w-full flex items-center justify-between px-4 py-2.5 border border-slate-200 rounded-lg text-sm font-medium text-slate-700 hover:bg-slate-50 transition-colors">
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
