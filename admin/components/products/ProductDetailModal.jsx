"use client"

import React, { useState } from 'react';
import { X } from 'lucide-react';
import { formatTierRange } from '@/lib/utils/pricingUtils';

const ProductDetailModal = ({ product, onClose }) => {
  const [selectedImageIndex, setSelectedImageIndex] = useState(0);

  if (!product) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm p-4">
      <div className="bg-white rounded-2xl shadow-2xl max-w-5xl w-full max-h-[90vh] overflow-y-auto">
        {/* Header */}
        <div className="sticky top-0 bg-white border-b border-slate-200 px-6 py-4 flex items-center justify-between">
          <div>
            <h2 className="text-xl font-bold text-slate-900">Product Details</h2>
            <p className="text-sm text-slate-500">ID: #{product.id}</p>
          </div>
          <button
            onClick={onClose}
            className="p-2 hover:bg-slate-100 rounded-lg transition-colors"
          >
            <X size={24} className="text-slate-500" />
          </button>
        </div>

        <div className="p-6">
          {/* Product Info Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
            {/* Left: Images */}
            <div>
              <h3 className="text-sm font-bold text-slate-800 mb-4">Product Images</h3>
              <div className="bg-slate-50 rounded-xl p-6 mb-4">
                <img
                  src={product.images?.[selectedImageIndex]?.url || product.image}
                  alt={product.name}
                  className="w-full h-64 object-contain"
                />
              </div>
              {/* Thumbnails */}
              {product.images && product.images.length > 1 && (
                <div className="flex gap-2 flex-wrap">
                  {product.images.map((img, idx) => (
                    <div
                      key={img.id || idx}
                      onClick={() => setSelectedImageIndex(idx)}
                      className={`w-16 h-16 bg-slate-50 rounded-lg cursor-pointer border-2 transition-colors ${
                        selectedImageIndex === idx ? 'border-blue-500' : 'border-transparent hover:border-slate-200'
                      }`}
                    >
                      <img
                        src={img.url}
                        alt="Thumbnail"
                        className="w-full h-full object-contain p-1"
                      />
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Right: Basic Info */}
            <div className="space-y-4">
              <div>
                <label className="text-xs font-bold text-slate-600 uppercase">Product Name</label>
                <p className="text-lg font-bold text-slate-900 mt-1">{product.name}</p>
              </div>

              <div>
                <label className="text-xs font-bold text-slate-600 uppercase">Category</label>
                <p className="text-sm text-slate-700 mt-1">{product.categoryName || 'N/A'}</p>
              </div>

              <div>
                <label className="text-xs font-bold text-slate-600 uppercase">Stock Status</label>
                <div className="mt-1">
                  <span className={`inline-flex items-center gap-2 px-3 py-1 rounded-full border text-[11px] font-bold ${
                    product.stockStatus === 'In stock'
                      ? 'bg-emerald-50 text-emerald-600 border-emerald-100'
                      : 'bg-red-50 text-red-600 border-red-100'
                  }`}>
                    {product.stockStatus}
                  </span>
                </div>
              </div>

              <div>
                <label className="text-xs font-bold text-slate-600 uppercase">Available Strengths</label>
                <div className="flex gap-2 flex-wrap mt-2">
                  {product.strengthOptions?.map((strength, idx) => (
                    <span
                      key={idx}
                      className="px-3 py-1 bg-slate-100 text-slate-700 text-xs font-medium rounded-md"
                    >
                      {strength}
                    </span>
                  ))}
                </div>
              </div>

              {product.createdAt && (
                <div>
                  <label className="text-xs font-bold text-slate-600 uppercase">Created Date</label>
                  <p className="text-sm text-slate-700 mt-1">
                    {new Date(product.createdAt).toLocaleString()}
                  </p>
                </div>
              )}

              {product.updatedAt && (
                <div>
                  <label className="text-xs font-bold text-slate-600 uppercase">Last Updated</label>
                  <p className="text-sm text-slate-700 mt-1">
                    {new Date(product.updatedAt).toLocaleString()}
                  </p>
                </div>
              )}
            </div>
          </div>

          {/* Product Details per Strength */}
          <div className="space-y-6">
            <h3 className="text-lg font-bold text-slate-800 border-b border-slate-200 pb-3">
              Inventory & Pricing Details
            </h3>

            {product.productDetails?.map((detail, idx) => (
              <div key={idx} className="border border-slate-200 rounded-xl overflow-hidden">
                {/* Detail Header */}
                <div className="bg-slate-50 px-6 py-4 border-b border-slate-200">
                  <div className="flex items-center justify-between">
                    <div>
                      <h4 className="text-sm font-bold text-slate-900">
                        Strength: {detail.strength}
                      </h4>
 {detail.child_sku && (
                        <p className="text-xs text-slate-400">
                          Sku: {detail.child_sku}
                        </p>
                      )}
                      <p className="text-xs text-slate-500 mt-0.5">
                        Available Quantity: {detail.quantity} units
                      </p>
                    </div>
                     
                    <div className="text-right">
                      <p className="text-xs text-slate-500">Base Price</p>
                      <p className="text-lg font-bold text-slate-900">
                        ${parseFloat(detail.price).toFixed(2)}
                      </p>
                      {detail.floor_price && (
                        <p className="text-xs text-slate-400">
                          Floor: ${parseFloat(detail.floor_price).toFixed(2)}
                        </p>
                      )}

                    </div>
                  </div>
                </div>

                {/* Tier Pricing Table */}
                {detail.tier_prices && detail.tier_prices.length > 0 && (
                  <div className="p-6 ">
                    <h5 className="text-xs font-bold text-slate-700 uppercase mb-3">
                      Volume Pricing Tiers
                    </h5>
                    <div className="border border-slate-200 rounded-lg overflow-hidden">
                      <table className="w-full">
                        <thead>
                          <tr className="bg-[#0f3460] text-white text-xs font-semibold">
                            <th className="px-4 py-3 text-left">Quantity Range</th>
                            <th className="px-4 py-3 text-right">Price per Unit</th>
                            <th className="px-4 py-3 text-right">Discount</th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-100">
                          {detail.tier_prices
                            .sort((a, b) => parseInt(a.min_quantity) - parseInt(b.min_quantity))
                            .map((tier, tierIdx) => {
                              const minQty = parseInt(tier.min_quantity);
                              const maxQty = tier.max_quantity ? parseInt(tier.max_quantity) : null;
                              const tierPrice = parseFloat(tier.price_per_unit);
                              const basePrice = parseFloat(detail.tier_prices[0].price_per_unit);
                              const discount = basePrice > tierPrice
                                ? (((basePrice - tierPrice) / basePrice) * 100).toFixed(1)
                                : 0;

                              return (
                                <tr key={tierIdx} className="hover:bg-slate-50">
                                  <td className="px-4 py-3 text-sm font-medium text-slate-700">
                                    {formatTierRange(minQty, maxQty)} units
                                  </td>
                                  <td className="px-4 py-3 text-sm font-bold text-slate-900 text-right">
                                    ${tierPrice.toFixed(2)}
                                  </td>
                                  <td className="px-4 py-3 text-sm text-right">
                                    {discount > 0 ? (
                                      <span className="text-green-600 font-semibold">
                                        -{discount}%
                                      </span>
                                    ) : (
                                      <span className="text-slate-400">-</span>
                                    )}
                                  </td>
                                </tr>
                              );
                            })}
                        </tbody>
                      </table>
                    </div>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Footer Actions */}
        <div className="sticky bottom-0 bg-white border-t border-slate-200 px-6 py-4 flex items-center justify-end gap-3">
          <button
            onClick={onClose}
            className="px-4 py-2 border border-slate-200 rounded-lg text-sm font-semibold text-slate-600 hover:bg-slate-50"
          >
            Close
          </button>
          {/* <button
            onClick={() => {
              toast.success('Edit feature coming soon');
              onClose();
            }}
            className="px-4 py-2 bg-blue-600 text-white rounded-lg text-sm font-semibold hover:bg-blue-700"
          >
            Edit Product
          </button> */}
        </div>
      </div>
    </div>
  );
};

export default ProductDetailModal;
