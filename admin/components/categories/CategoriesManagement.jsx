"use client"

import React, { useState } from 'react';
import { useCategories } from '@/lib/hooks/useCategories';
import { deleteCategory } from '@/lib/api/categoryApi';
import { Search, Plus, Pencil, Trash2 } from 'lucide-react';
import toast from 'react-hot-toast';
import AddCategoryModal from './AddCategoryModal';
import EditCategoryModal from './EditCategoryModal';
import ConfirmDeleteModal from './ConfirmDeleteModal';

const CategoriesManagement = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [addModal, setAddModal] = useState(false);
  const [editModal, setEditModal] = useState({ isOpen: false, category: null });
  const [deleteModal, setDeleteModal] = useState({ isOpen: false, category: null });
  const [isDeleting, setIsDeleting] = useState(false);

  // Fetch categories from API
  const { data: categories = [], isLoading, isError, refetch } = useCategories();

  // Client-side search filter
  const filteredCategories = categories.filter((category) => {
    if (!searchQuery) return true;
    const searchLower = searchQuery.toLowerCase();
    return (
      category.name?.toLowerCase().includes(searchLower) ||
      category.description?.toLowerCase().includes(searchLower) ||
      category.id?.toString().includes(searchLower)
    );
  });

  // Action handlers
  const handleEdit = (category) => {
    setEditModal({ isOpen: true, category });
  };

  const handleDelete = (category) => {
    setDeleteModal({ isOpen: true, category });
  };

  const confirmDelete = async () => {
    if (!deleteModal.category) return;

    setIsDeleting(true);
    try {
      await deleteCategory(deleteModal.category.id);
      toast.success(`${deleteModal.category.name} deleted successfully`);

      // Close modal
      setDeleteModal({ isOpen: false, category: null });

      // Refetch categories
      refetch();
    } catch (error) {
     
      toast.error(error.message || 'Failed to delete category');
    } finally {
      setIsDeleting(false);
    }
  };

  const handleCloseDeleteModal = () => {
    if (!isDeleting) {
      setDeleteModal({ isOpen: false, category: null });
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-bold text-slate-900">Categories Management</h2>
        <button
          onClick={() => setAddModal(true)}
          className="flex items-center space-x-2 px-6 py-2.5 bg-[#0f3460] text-white rounded-lg text-sm font-semibold hover:bg-[#0a2342] transition-colors"
        >
          <Plus size={20} />
          <span>Add New Category</span>
        </button>
      </div>

      {/* Total Categories Card */}
      <div className="w-full max-w-[280px]">
        <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
          <h4 className="text-sm font-bold text-slate-500">Total Categories</h4>
          <div className="mt-4">
            <span className="text-4xl font-bold text-slate-900">{categories.length}</span>
          </div>
        </div>
      </div>

      {/* Loading State */}
      {isLoading && (
        <div className="bg-white rounded-xl border border-slate-200 p-12 text-center">
          <p className="text-slate-500">Loading categories...</p>
        </div>
      )}

      {/* Error State */}
      {isError && (
        <div className="bg-white rounded-xl border border-slate-200 p-12 text-center">
          <p className="text-red-500">Failed to load categories. Please try again.</p>
        </div>
      )}

      {/* Categories Table */}
      {!isLoading && !isError && (
        <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
          <div className="p-6 flex flex-col md:flex-row md:items-center justify-between gap-4">
            <h3 className="text-xl font-bold text-slate-800">Categories Listing</h3>

            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
              <input
                type="text"
                placeholder="Search category"
                className="pl-10 pr-4 py-2 bg-gray-50 border border-gray-100 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-slate-200 w-full md:w-64"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </div>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-slate-50/50 border-y border-gray-50">
                  <th className="px-6 py-4 text-[13px] font-semibold text-gray-500 uppercase tracking-wider">No.</th>
                  <th className="px-6 py-4 text-[13px] font-semibold text-gray-500 uppercase tracking-wider">Category Name</th>
                  <th className="px-6 py-4 text-[13px] font-semibold text-gray-500 uppercase tracking-wider">SKU</th>
                  <th className="px-6 py-4 text-[13px] font-semibold text-gray-500 uppercase tracking-wider">Description</th>
                  <th className="px-6 py-4 text-[13px] font-semibold text-gray-500 uppercase tracking-wider text-right">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {filteredCategories.length === 0 ? (
                  <tr>
                    <td colSpan="5" className="px-6 py-20 text-center text-gray-400 italic">
                      No categories found matching your search.
                    </td>
                  </tr>
                ) : (
                  filteredCategories.map((category) => (
                    <tr key={category.id}>
                      <td className="px-6 py-4 text-sm text-gray-500">
                        {category.id}
                      </td>
                      <td className="px-6 py-4">
                        <div className="flex items-center space-x-3">
                          {category.image && (
                            <div className="w-10 h-10 rounded bg-gray-100 overflow-hidden flex-shrink-0">
                              <img
                                src={category.image}
                                alt={category.name}
                                className="w-full h-full object-cover"
                              />
                            </div>
                          )}
                          <span className="text-sm font-medium text-slate-700">{category.name}</span>
                        </div>
                      </td>
                      <td className="px-6 py-4 text-sm text-gray-500">
                        {category.sku || 'N/A'}
                      </td>
                      <td className="px-6 py-4 text-sm text-gray-500">
                        {category.description || 'N/A'}
                        
                      </td>
                      <td className="px-6 py-4 text-right">
                        <div className="flex items-center justify-end space-x-2 text-gray-400">
                          <button
                            type="button"
                            onClick={() => handleEdit(category)}
                            className="p-1 hover:text-slate-600 transition-colors"
                            title="Edit Category"
                          >
                            <Pencil size={18} />
                          </button>
                          <button
                            type="button"
                            onClick={() => handleDelete(category)}
                            className="p-1 hover:text-red-500 transition-colors"
                            title="Delete Category"
                          >
                            <Trash2 size={18} />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Add Category Modal */}
      {addModal && (
        <AddCategoryModal
          isOpen={addModal}
          onClose={() => setAddModal(false)}
          onSuccess={refetch}
        />
      )}

      {/* Edit Category Modal */}
      {editModal.isOpen && (
        <EditCategoryModal
          isOpen={editModal.isOpen}
          category={editModal.category}
          onClose={() => setEditModal({ isOpen: false, category: null })}
          onSuccess={refetch}
        />
      )}

      {/* Delete Confirmation Modal */}
      <ConfirmDeleteModal
        isOpen={deleteModal.isOpen}
        onClose={handleCloseDeleteModal}
        onConfirm={confirmDelete}
        categoryName={deleteModal.category?.name || ''}
        isDeleting={isDeleting}
      />
    </div>
  );
};

export default CategoriesManagement;
