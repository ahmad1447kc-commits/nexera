
import React from 'react';
import { Search } from 'lucide-react';
import { PRODUCTS_DATA } from '../constants';

const TopProducts = () => {
  return (
    <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm flex flex-col h-full">
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-lg font-bold text-slate-800">Top Selling Products</h3>
        <button className="text-xs font-semibold text-blue-600 hover:text-blue-800">All Orders</button>
      </div>

      <div className="relative mb-6">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={16} />
        <input 
          type="text" 
          placeholder="Search"
          className="w-full bg-slate-50 border border-slate-100 rounded-lg py-2 pl-10 pr-4 text-sm focus:ring-1 focus:ring-blue-200 outline-none text-slate-600"
        />
      </div>

      <div className="space-y-6 flex-1 overflow-y-auto pr-1">
        {PRODUCTS_DATA.map((product) => (
          <div key={product.id} className="flex items-center gap-4 group">
            <div className="w-12 h-12 rounded-xl bg-slate-50 flex items-center justify-center border border-slate-100 group-hover:bg-slate-100 transition-colors">
              <img src={product.image} alt={product.name} className="w-8 h-8 rounded-md object-cover" />
            </div>
            <div className="flex-1 min-w-0">
              <h4 className="text-sm font-bold text-slate-800 truncate">{product.name}</h4>
              <div className="flex items-center gap-2 mt-0.5">
                <span className="text-[11px] font-medium text-slate-400">SKU: {product.sku}</span>
              </div>
              <p className="text-[11px] font-bold text-slate-400 uppercase mt-1">{product.size}</p>
            </div>
            <div className="text-sm font-bold text-slate-900">{product.price}</div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default TopProducts;
