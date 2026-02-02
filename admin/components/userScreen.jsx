
import React, { useState } from 'react';
import { Search, Filter, Eye, Edit, Trash2, ChevronDown, ChevronLeft, ChevronRight } from 'lucide-react';
import { AGENTS_DATA } from '../constants';

const UsersScreen = () => {
  const [activeTab, setActiveTab] = useState<'agents' | 'providers'>('agents');

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-6">
        {/* Heading & Tabs */}
        <div>
          <h2 className="text-xl font-bold text-slate-800 mb-6">Sale Agents List</h2>
          <div className="inline-flex p-1 bg-slate-100 rounded-lg border border-slate-200">
            <button 
              onClick={() => setActiveTab('agents')}
              className={`px-6 py-2 text-sm font-semibold rounded-md transition-all ${
                activeTab === 'agents' 
                ? 'bg-white text-slate-900 shadow-sm' 
                : 'text-slate-500 hover:text-slate-700'
              }`}
            >
              Sale Agents
            </button>
            <button 
              onClick={() => setActiveTab('providers')}
              className={`px-6 py-2 text-sm font-semibold rounded-md transition-all ${
                activeTab === 'providers' 
                ? 'bg-white text-slate-900 shadow-sm' 
                : 'text-slate-500 hover:text-slate-700'
              }`}
            >
              Service Providers
            </button>
          </div>
        </div>

        {/* Total Stat Card */}
        <div className="w-full max-w-[320px]">
          <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
            <h4 className="text-sm font-bold text-slate-800">Total Distributor</h4>
            <p className="text-xs text-slate-400 mt-0.5">Till this day</p>
            <div className="flex items-baseline gap-3 mt-4">
              <span className="text-4xl font-bold text-slate-900">128</span>
              <div className="flex items-center gap-1.5">
                <span className="text-xs font-semibold text-slate-500">Distributor</span>
                <span className="text-xs font-bold text-teal-500">↑ 14.4%</span>
              </div>
            </div>
            <p className="text-xs text-slate-400 font-medium mt-3">
              Previous 7days <span className="text-blue-600">(56)</span>
            </p>
          </div>
        </div>

        {/* Data Table Container */}
        <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
          <div className="p-4 border-b border-slate-100 flex items-center justify-between gap-4">
            <div className="relative max-w-sm flex-1">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
              <input 
                type="text" 
                placeholder="Search"
                className="w-full bg-slate-50 border border-slate-200 rounded-lg py-2 pl-10 pr-4 text-sm focus:ring-1 focus:ring-blue-100 outline-none"
              />
            </div>
            <button className="flex items-center gap-2 px-4 py-2 border border-slate-200 rounded-lg text-sm font-medium text-slate-600 hover:bg-slate-50">
              Filter
              <Filter size={16} />
            </button>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left">
              <thead>
                <tr className="bg-slate-50 border-b border-slate-100">
                  <th className="px-6 py-4 text-[13px] font-semibold text-slate-600">No.</th>
                  <th className="px-6 py-4 text-[13px] font-semibold text-slate-600">Agent Name</th>
                  <th className="px-6 py-4 text-[13px] font-semibold text-slate-600">Phone Number</th>
                  <th className="px-6 py-4 text-[13px] font-semibold text-slate-600">Orders</th>
                  <th className="px-6 py-4 text-[13px] font-semibold text-slate-600">Associated Providers</th>
                  <th className="px-6 py-4 text-[13px] font-semibold text-slate-600">Created on</th>
                  <th className="px-6 py-4 text-[13px] font-semibold text-slate-600">Status</th>
                  <th className="px-6 py-4 text-[13px] font-semibold text-slate-600 text-center">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-50">
                {AGENTS_DATA.map((agent, i) => (
                  <tr key={i} className="hover:bg-slate-50/50 transition-colors">
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-3">
                        <input type="checkbox" className="rounded border-slate-300 text-blue-600 focus:ring-blue-100" />
                        <span className="text-sm font-medium text-slate-700">{agent.id}</span>
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <div>
                        <p className="text-sm font-bold text-slate-900">{agent.name}</p>
                        <p className="text-xs text-slate-400">{agent.email}</p>
                      </div>
                    </td>
                    <td className="px-6 py-4 text-sm text-slate-600">{agent.phone}</td>
                    <td className="px-6 py-4 text-sm text-slate-600 font-medium">{agent.orders}</td>
                    <td className="px-6 py-4 text-sm text-slate-600 font-medium">{agent.providers}</td>
                    <td className="px-6 py-4">
                      <div className="text-xs text-slate-500 font-medium whitespace-pre-line">
                        {agent.createdOn.replace(' ', '\n')}
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <div className={`inline-flex items-center gap-2 px-3 py-1 rounded-full border text-[11px] font-bold ${
                        agent.status === 'Active' 
                        ? 'bg-emerald-50 text-emerald-600 border-emerald-100' 
                        : 'bg-red-50 text-red-600 border-red-100'
                      }`}>
                        {agent.status}
                        <ChevronDown size={14} className="text-slate-400" />
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex items-center justify-center gap-4 text-slate-400">
                        <button className="hover:text-blue-600 transition-colors"><Eye size={18} /></button>
                        <button className="hover:text-amber-600 transition-colors"><Edit size={18} /></button>
                        <button className="hover:text-red-600 transition-colors"><Trash2 size={18} /></button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="p-4 border-t border-slate-100 flex items-center justify-between">
            <button className="flex items-center gap-2 px-4 py-2 border border-slate-200 rounded-lg text-sm font-medium text-slate-600 hover:bg-slate-50">
              <ChevronLeft size={18} />
              Previous
            </button>
            <div className="flex items-center gap-1">
              {[1, 2, 3, 4, 5, '...', 24].map((p, i) => (
                <button 
                  key={i}
                  className={`w-8 h-8 flex items-center justify-center rounded-lg text-sm font-medium transition-colors ${
                    p === 1 ? 'bg-blue-50 text-blue-600 border border-blue-100' : 'text-slate-500 hover:bg-slate-50'
                  }`}
                >
                  {p}
                </button>
              ))}
            </div>
            <button className="flex items-center gap-2 px-4 py-2 border border-slate-200 rounded-lg text-sm font-medium text-slate-600 hover:bg-slate-50">
              Next
              <ChevronRight size={18} />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default UsersScreen;
