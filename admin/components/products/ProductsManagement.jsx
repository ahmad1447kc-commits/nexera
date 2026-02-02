"use client"

import React, { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useAdminProducts } from '@/lib/hooks/useAdminProducts';
import { deleteProduct } from '@/lib/api/productApi';
import { useDebounce } from '@/lib/hooks/useDebounce';
import { Search, ListFilter, Pencil, Trash2, CheckCircle2, XCircle, Eye, Plus, Package } from 'lucide-react';
import toast from 'react-hot-toast';
import ProductDetailModal from './ProductDetailModal';
import ConfirmDeleteModal from './ConfirmDeleteModal';

// VariantRow Component
const VariantRow = ({ variant, isFirst, product, onView, onEdit, onDelete }) => {
  return (
    <tr className={`${isFirst ? '' : ' border-gray-50'}`}>
      {/* Grouped Columns (Only show on first variant) */}
      <td className="px-6 py-4 text-sm text-gray-500 align-top">
        {isFirst ? product.id : ''}
      </td>
      <td className="px-6 py-4 align-top">
        {isFirst && (
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 rounded bg-gray-100 overflow-hidden flex-shrink-0">
              <img src={product.image} alt={product.name} className="w-full h-full object-cover" />
            </div>
            <span className="text-sm font-medium text-slate-700">{product.name}</span>
          </div>
        )}
      </td>
      <td className="px-6 py-4 text-sm text-gray-500 align-top">
        {isFirst ? (product.sku || 'N/A') : ''}
      </td>
      <td className="px-6 py-4 text-sm text-gray-500 align-top">
        {isFirst ? (product.categoryName || 'N/A') : ''}
      </td>

      {/* Variant Specific Columns */}
      <td className="px-6 py-4 text-sm text-slate-700 text-center font-medium">
        ${parseFloat(variant.price || 0).toFixed(2)}
      </td>
      <td className="px-6 py-4 text-sm text-gray-500 text-center">
        {variant.strength || 'N/A'}
      </td>
        
      <td className={`px-6 py-4 text-sm text-center ${variant.quantity === 0 ? 'text-red-500' : 'text-gray-500'}`}>
        {variant.quantity}
      </td>
      <td className="px-6 py-4">
        <div className="flex justify-center">
          {!variant.isOutOfStock ? (
            <span className="flex items-center text-emerald-500 text-sm font-medium">
              <CheckCircle2 size={16} className="mr-1.5" /> In Stock
            </span>
          ) : (
            <span className="flex items-center text-red-400 text-sm font-medium">
              <XCircle size={16} className="mr-1.5" /> Out of Stock
            </span>
          )}
        </div>
      </td>

      {/* Action Column (Only show on first variant) */}
      <td className="px-6 py-4 text-right align-top">
        {isFirst && (
          <div className="flex items-center justify-end space-x-2 text-gray-400">
            <button
              type="button"
              onClick={() => onView(product)}
              className="p-1 hover:text-blue-600 transition-colors"
              title="View Details"
            >
              <Eye size={18} />
            </button>
            <button
              type="button"
              onClick={() => onEdit(product)}
              className="p-1 hover:text-slate-600 transition-colors"
              title="Edit Product"
            >
              <Pencil size={18} />
            </button>
            <button
              type="button"
              onClick={() => onDelete(product)}
              className="p-1 hover:text-red-500 transition-colors"
              title="Delete Product"
            >
              <Trash2 size={18} />
            </button>
          </div>
        )}
      </td>
    </tr>
  );
};

const ProductsManagement = () => {
  const router = useRouter();
  const [currentPage, setCurrentPage] = useState(1);
  const [selectedStock, setSelectedStock] = useState(null);
  const [viewProduct, setViewProduct] = useState(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [deleteModal, setDeleteModal] = useState({ isOpen: false, product: null });
  const [isDeleting, setIsDeleting] = useState(false);

  const ITEMS_PER_PAGE = 10;

  // Debounce search query
  const debouncedSearch = useDebounce(searchQuery, 500);

  // Reset to page 1 when search changes
  useEffect(() => {
    setCurrentPage(1);
  }, [debouncedSearch]);

  // Fetch products from API with server-side search (admin context - no user_id/role)
  const { data: productsData, isLoading, isError, refetch } = useAdminProducts({
    page: currentPage,
    pageSize: ITEMS_PER_PAGE,
    stock: selectedStock,
    search: debouncedSearch,
  });

  const products = productsData?.products || [];
  const pagination = productsData?.pagination || null;

  // Transform products with variants
  const productsWithVariants = products.map((product) => {
    if (!product.productDetails || product.productDetails.length === 0) {
      return {
        ...product,
        variants: [{
          id: `${product.id}-default`,
          strength: 'N/A',
          quantity: 0,
          price: product.price || 0,
          isOutOfStock: product.stockStatus !== 'In stock',
        }]
      };
    }
    return {
      ...product,
      variants: product.productDetails.map((detail) => ({
        id: `${product.id}-${detail.strength}`,
        strength: detail.strength,
        quantity: parseInt(detail.quantity) || 0,
        price: detail.price,
        floorPrice: detail.floor_price,
        isOutOfStock: parseInt(detail.quantity) === 0,
      }))
    };
  });

  // Action handlers
  const handleEdit = (product) => {

    // Store product data in localStorage for edit form (more persistent than sessionStorage)
    try {
      const productString = JSON.stringify(product);
      localStorage.setItem('editProduct', productString);
      // Verify it was stored
      const verify = localStorage.getItem('editProduct');


      const editUrl = `/admin/products/edit/${product.id}`;

      router.push(editUrl);
    } catch (error) {

      toast.error('Failed to prepare edit form');
    }
  };

  const handleDelete = (product) => {
    setDeleteModal({ isOpen: true, product });
  };

  const confirmDelete = async () => {
    if (!deleteModal.product) return;

    setIsDeleting(true);
    try {
      await deleteProduct(deleteModal.product.id);
      toast.success(`${deleteModal.product.name} deleted successfully`);

      // Close modal
      setDeleteModal({ isOpen: false, product: null });

      // Refetch products
      refetch();
    } catch (error) {

      toast.error(error.message || 'Failed to delete product');
    } finally {
      setIsDeleting(false);
    }
  };

  const handleView = (product) => {
    setViewProduct(product);
  };

  const handleCloseModal = () => {
    setViewProduct(null);
  };

  const handleCloseDeleteModal = () => {
    if (!isDeleting) {
      setDeleteModal({ isOpen: false, product: null });
    }
  };

  const handlePageChange = (page) => {
    setCurrentPage(page);
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-bold text-slate-900">Products Management</h2>
        <button
          onClick={() => router.push('/admin/products/add')}
          className="flex items-center space-x-2 px-6 py-2.5 bg-[#0f3460] text-white rounded-lg text-sm font-semibold hover:bg-[#0a2342] transition-colors"
        >
          <Plus size={20} />
          <span>Add New Product</span>
        </button>
      </div>

      {/* Total Products Card */}
      {!isLoading && pagination && (
        <div className="w-full max-w-[280px]">
          <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
            <h4 className="text-md font-medium text-slate-500">Total Products</h4>
            <span className='text-sm  text-slate-500'>Till the day</span>
            <div className="mt-4 flex justify-between">
              <span className="text-4xl font-bold text-slate-900">{pagination.totalCount || 0}</span>
              <Package className="w-8 h-8 text-slate-900" />

            </div>
          </div>
        </div>
      )}

      {/* Loading State */}
      {isLoading && (
        <div className="bg-white rounded-xl border border-slate-200 p-12 text-center">
          <p className="text-slate-500">Loading products...</p>
        </div>
      )}

      {/* Error State */}
      {isError && (
        <div className="bg-white rounded-xl border border-slate-200 p-12 text-center">
          <p className="text-red-500">Failed to load products. Please try again.</p>
        </div>
      )}

      {/* Products Table */}
      {!isLoading && !isError && (
        <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
          <div className="p-6 flex flex-col md:flex-row md:items-center justify-between gap-4">
            <h3 className="text-xl font-bold text-slate-800">Products Listing</h3>

            <div className="flex items-center space-x-3">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
                <input
                  type="text"
                  placeholder="Search product"
                  className="pl-10 pr-4 py-2 bg-gray-50 border border-gray-100 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-slate-200 w-full md:w-64"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                />
              </div>
              <button className="p-2 border border-gray-100 rounded-lg bg-gray-50 text-gray-500 hover:bg-gray-100 transition-colors">
                <ListFilter size={18} />
              </button>
            </div>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-slate-50/50 border-y border-gray-50">
                  <th className="px-6 py-4 text-[13px] font-semibold text-gray-500 uppercase tracking-wider">No.</th>
                  <th className="px-6 py-4 text-[13px] font-semibold text-gray-500 uppercase tracking-wider">Product Name</th>
                  <th className="px-6 py-4 text-[13px] font-semibold text-gray-500 uppercase tracking-wider">SKU</th>
                  <th className="px-6 py-4 text-[13px] font-semibold text-gray-500 uppercase tracking-wider">Category</th>
                  <th className="px-6 py-4 text-[13px] font-semibold text-gray-500 uppercase tracking-wider text-center">Price ($)</th>
                  <th className="px-6 py-4 text-[13px] font-semibold text-gray-500 uppercase tracking-wider text-center">MG-ML</th>
                  <th className="px-6 py-4 text-[13px] font-semibold text-gray-500 uppercase tracking-wider text-center">Quantity</th>
                  <th className="px-6 py-4 text-[13px] font-semibold text-gray-500 uppercase tracking-wider text-center">Status</th>
                  <th className="px-6 py-4 text-[13px] font-semibold text-gray-500 uppercase tracking-wider text-right">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {productsWithVariants.length === 0 ? (
                  <tr>
                    <td colSpan="9" className="px-6 py-20 text-center text-gray-400 italic">
                      No products found matching your search.
                    </td>
                  </tr>
                ) : (
                  productsWithVariants.map((product) => (
                    <React.Fragment key={product.id}>
                      {product.variants.map((variant, index) => (
                        <VariantRow
                          key={variant.id}
                          variant={variant}
                          isFirst={index === 0}
                          product={product}
                          onView={handleView}
                          onEdit={handleEdit}
                          onDelete={handleDelete}
                        />
                      ))}
                    </React.Fragment>
                  ))
                )}
              </tbody>
            </table>
          </div>

          {/* Pagination */}
          {pagination && pagination.totalPages > 1 && (
            <div className="border-t border-slate-200 px-6 py-4 flex items-center justify-between">
              <div className="text-sm text-slate-600">
                Showing {((currentPage - 1) * ITEMS_PER_PAGE) + 1} to {Math.min(currentPage * ITEMS_PER_PAGE, pagination.totalCount)} of {pagination.totalCount} products
              </div>
              <div className="flex items-center gap-2">
                <button
                  onClick={() => handlePageChange(currentPage - 1)}
                  disabled={!pagination.hasPrevious}
                  className="px-3 py-1.5 border border-slate-200 rounded text-sm font-medium text-slate-600 hover:bg-slate-50 disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  Previous
                </button>
                <span className="px-3 py-1.5 text-sm text-slate-600">
                  Page {pagination.currentPage} of {pagination.totalPages}
                </span>
                <button
                  onClick={() => handlePageChange(currentPage + 1)}
                  disabled={!pagination.hasNext}
                  className="px-3 py-1.5 border border-slate-200 rounded text-sm font-medium text-slate-600 hover:bg-slate-50 disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  Next
                </button>
              </div>
            </div>
          )}
        </div>
      )}

      {/* Product Detail Modal */}
      {viewProduct && (
        <ProductDetailModal product={viewProduct} onClose={handleCloseModal} />
      )}

      {/* Delete Confirmation Modal */}
      <ConfirmDeleteModal
        isOpen={deleteModal.isOpen}
        onClose={handleCloseDeleteModal}
        onConfirm={confirmDelete}
        productName={deleteModal.product?.name || ''}
        isDeleting={isDeleting}
      />
    </div>
  );
};

export default ProductsManagement;
