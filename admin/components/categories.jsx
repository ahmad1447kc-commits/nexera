
import React from 'react';
import { Search, Filter, Edit, Trash2, Plus, ChevronLeft, ChevronRight } from 'lucide-react';
import { CATEGORIES_DATA } from '../constants';

const CategoriesScreen = () => {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-xl font-bold text-slate-800">Categories List</h2>
        <button className="flex items-center gap-2 px-6 py-2.5 bg-[#003366] text-white rounded-lg text-sm font-bold shadow-lg hover:bg-blue-900 transition-all">
          <Plus size={18} />
          Add New Category
        </button>
      </div>

      {/* Total Categories Stat Card */}
      <div className="w-full max-w-[280px]">
        <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
          <h4 className="text-sm font-bold text-slate-500">Total Categories</h4>
          <div className="mt-4">
            <span className="text-4xl font-bold text-slate-900">17</span>
          </div>
        </div>
      </div>

      {/* Categories Listing Table Container */}
      <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
        <div className="p-4 border-b border-slate-100 flex items-center justify-between gap-4">
          <h3 className="text-lg font-bold text-slate-800">Categories Listing</h3>
          <div className="flex items-center gap-4 flex-1 justify-end max-w-xl">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
              <input 
                type="text" 
                placeholder="Search service"
                className="w-full bg-slate-50 border border-slate-200 rounded-lg py-2 pl-10 pr-4 text-sm focus:ring-1 focus:ring-blue-100 outline-none"
              />
            </div>
            <button className="p-2 border border-slate-200 rounded-lg text-slate-500 hover:bg-slate-50">
              <Filter size={18} />
            </button>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr className="bg-slate-50 border-b border-slate-100">
                <th className="px-6 py-4 text-[13px] font-semibold text-slate-500">No.</th>
                <th className="px-6 py-4 text-[13px] font-semibold text-slate-500">Category Name</th>
                <th className="px-6 py-4 text-[13px] font-semibold text-slate-500">No. of products</th>
                <th className="px-6 py-4 text-[13px] font-semibold text-slate-500">Description</th>
                <th className="px-6 py-4 text-[13px] font-semibold text-slate-500">Status</th>
                <th className="px-6 py-4 text-[13px] font-semibold text-slate-500 text-center">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-50">
              {CATEGORIES_DATA.map((category, i) => (
                <tr key={i} className="hover:bg-slate-50/30 transition-colors">
                  <td className="px-6 py-4 text-sm font-medium text-slate-700">{category.id}</td>
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-lg bg-slate-100 flex items-center justify-center p-1.5 border border-slate-200">
                        <img src={category.image} alt={category.name} className="w-full h-full object-contain rounded-md" />
                      </div>
                      <span className="text-sm font-bold text-slate-800">{category.name}</span>
                    </div>
                  </td>
                  <td className="px-6 py-4 text-sm text-slate-600 font-medium">{category.productsCount}</td>
                  <td className="px-6 py-4 text-sm text-slate-400 font-medium">{category.description}</td>
                  <td className="px-6 py-4">
                    <button className="relative inline-flex items-center h-6 w-11 flex-shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-colors duration-200 ease-in-out focus:outline-none bg-emerald-500">
                      <span className="pointer-events-none inline-block h-5 w-5 translate-x-5 transform rounded-full bg-white shadow ring-0 transition duration-200 ease-in-out"></span>
                    </button>
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex items-center justify-center gap-3 text-slate-400">
                      <button className="hover:text-blue-600 transition-colors p-1.5 hover:bg-blue-50 rounded-lg">
                        <Edit size={18} />
                      </button>
                      <button className="hover:text-red-600 transition-colors p-1.5 hover:bg-red-50 rounded-lg">
                        <Trash2 size={18} />
                      </button>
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
                  p === 1 ? 'bg-blue-50 text-blue-600 border border-blue-100' : 'text-slate-400 hover:text-slate-600'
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
  );
};

export default CategoriesScreen;
