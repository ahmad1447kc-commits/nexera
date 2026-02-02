"use client"

import React, { useState } from 'react';
import { Search } from 'lucide-react';
import { useTopSellingProducts } from '../../lib/hooks/useTopSellingProducts';

/**
 * Transform API product data to component format
 */
const transformProductData = (product) => {
  const images = product.images || [];
  const imageUrl = images.length > 0
    ? `${process.env.NEXT_PUBLIC_API_BASE_URL || ''}/media/${images[0].image}`
    : '/placeholder-product.png';

  return {
    id: product.product_id,
    name: product.name,
    sku: product.sku,
    category: product.category?.name || 'Uncategorized',
    image: imageUrl,
    price: product.total_amount,
    sold: product.total_sold,
  };
};

const TopProducts = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [activeFilter, setActiveFilter] = useState('week');

  const { data: productsData, isLoading } = useTopSellingProducts({ filter: activeFilter });

  const filters = [
    { value: 'week', label: 'This Week' },
    { value: 'month', label: 'This Month' },
    { value: 'year', label: 'This Year' },
  ];

  // Transform API data
  const products = productsData?.data?.map(transformProductData) || [];

  // Filter products by search query
  const filteredProducts = products.filter(product =>
    product.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    product.sku.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const handleFilterChange = (filter) => {
    if (filter !== activeFilter) {
      setActiveFilter(filter);
      setSearchQuery(''); // Clear search on filter change
    }
  };

  return (
    <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm flex flex-col h-full">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-6">
        <h3 className="text-lg font-bold text-slate-800">Top Selling Products</h3>
        <div className="flex items-center gap-2">
          {filters.map((filter) => (
            <button
              key={filter.value}
              onClick={() => handleFilterChange(filter.value)}
              className={`px-3 py-1.5 text-xs font-bold hover:cursor-pointer rounded-md border transition-all ${
                activeFilter === filter.value
                  ? 'bg-white text-slate-900 shadow-sm border-slate-200'
                  : 'font-medium text-slate-400 hover:text-slate-600 border-transparent'
              }`}
            >
              {filter.label}
            </button>
          ))}
        </div>
      </div>

      <div className="relative mb-6">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={16} />
        <input
          type="text"
          placeholder="Search"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          className="w-full bg-slate-50 border border-slate-100 rounded-lg py-2 pl-10 pr-4 text-sm focus:ring-1 focus:ring-blue-200 outline-none text-slate-600"
        />
      </div>

      <div className="space-y-6 flex-1 overflow-y-auto pr-1">
        {isLoading ? (
          // Loading skeleton
          Array(3).fill(null).map((_, i) => (
            <div key={i} className="flex items-center gap-4 animate-pulse">
              <div className="w-12 h-12 rounded-xl bg-slate-100"></div>
              <div className="flex-1">
                <div className="h-4 bg-slate-100 rounded w-3/4 mb-2"></div>
                <div className="h-3 bg-slate-100 rounded w-1/2"></div>
              </div>
              <div className="w-16">
                <div className="h-4 bg-slate-100 rounded w-full mb-1"></div>
                <div className="h-3 bg-slate-100 rounded w-1/2 ml-auto"></div>
              </div>
            </div>
          ))
        ) : filteredProducts.length > 0 ? (
          filteredProducts.map((product) => (
            <div key={product.id} className="flex items-center gap-4 group">
              {/* <div className="w-12 h-12 rounded-xl bg-slate-50 flex items-center justify-center border border-slate-100 group-hover:bg-slate-100 transition-colors">
                <img src={product.image} alt={product.name} className="w-8 h-8 rounded-md object-cover" />
              </div> */}
              <div className="flex-1 min-w-0">
                <h4 className="text-sm font-bold text-slate-800 truncate">{product.name}</h4>
                <div className="flex items-center gap-2 mt-0.5">
                  <span className="text-[11px] font-medium text-slate-400">SKU: {product.sku}</span>
                </div>
                <p className="text-[11px] font-bold text-slate-400 uppercase mt-1">{product.category}</p>
              </div>
              <div className="text-right">
                <div className="text-sm font-bold text-slate-900">${product.price}</div>
                <div className="text-[11px] text-slate-400">{product.sold} sold</div>
              </div>
            </div>
          ))
        ) : (
          // Empty state
          <div className="text-center py-12 text-slate-400 text-sm">
            No products found
          </div>
        )}
      </div>
    </div>
  );
};

export default TopProducts;
