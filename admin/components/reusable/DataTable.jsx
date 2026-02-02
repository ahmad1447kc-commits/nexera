/**
 * Reusable DataTable Component
 *
 * Professional table with search, actions, and pagination
 */

import React, { useState } from 'react';
import { Eye, Edit, Trash2, Check, X, Filter } from 'lucide-react';
import SearchBar from './SearchBar';
import Pagination from './Pagination';

/**
 * @typedef {import('../../types').TableColumn} TableColumn
 */

/**
 * @param {Object} props
 * @param {TableColumn[]} props.columns - Table column definitions
 * @param {Array<any>} props.data - Table data array
 * @param {string} [props.title] - Table title
 * @param {boolean} [props.showSearch] - Show search bar
 * @param {boolean} [props.showFilter] - Show filter button
 * @param {boolean} [props.showCheckbox] - Show row checkboxes
 * @param {boolean} [props.showActions] - Show action buttons
 * @param {boolean} [props.showApproval] - Show approve/disapprove buttons
 * @param {function(any): void} [props.onView] - View action handler
 * @param {function(any): void} [props.onEdit] - Edit action handler
 * @param {function(any): void} [props.onDelete] - Delete action handler
 * @param {function(any): void} [props.onApprove] - Approve action handler
 * @param {function(any): void} [props.onDisapprove] - Disapprove action handler
 * @param {number} [props.itemsPerPage] - Items per page for pagination
 */
const DataTable = ({
  columns,
  data,
  title,
  showSearch = true,
  showFilter = true,
  showCheckbox = false,
  showActions = true,
  showApproval = false,
  onView,
  onEdit,
  onDelete,
  onApprove,
  onDisapprove,
  itemsPerPage = 10,
}) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [currentPage, setCurrentPage] = useState(1);
  const [selectedRows, setSelectedRows] = useState([]);

  // Filter data based on search
  const filteredData = data.filter((row) => {
    if (!searchQuery) return true;
    return columns.some((col) => {
      const value = row[col.key];
      return value?.toString().toLowerCase().includes(searchQuery.toLowerCase());
    });
  });

  // Pagination
  const totalPages = Math.ceil(filteredData.length / itemsPerPage);
  const startIndex = (currentPage - 1) * itemsPerPage;
  const paginatedData = filteredData.slice(startIndex, startIndex + itemsPerPage);

  const toggleRowSelection = (rowId) => {
    setSelectedRows((prev) =>
      prev.includes(rowId) ? prev.filter((id) => id !== rowId) : [...prev, rowId]
    );
  };

  const toggleAllRows = () => {
    if (selectedRows.length === paginatedData.length) {
      setSelectedRows([]);
    } else {
      setSelectedRows(paginatedData.map((row) => row.id));
    }
  };

  return (
    <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
      {/* Header */}
      {(title || showSearch || showFilter) && (
        <div className="p-4 border-b border-slate-100 flex items-center justify-between gap-4">
          {title && <h3 className="text-lg font-bold text-slate-800">{title}</h3>}
          {(showSearch || showFilter) && (
            <div className="flex items-center gap-4 flex-1 justify-end max-w-xl">
              {showSearch && (
                <SearchBar
                  placeholder="Search"
                  value={searchQuery}
                  onChange={setSearchQuery}
                />
              )}
              {showFilter && (
                <button className="p-2 border border-slate-200 rounded-lg text-slate-500 hover:bg-slate-50">
                  <Filter size={18} />
                </button>
              )}
            </div>
          )}
        </div>
      )}

      {/* Table */}
      <div className="overflow-x-auto">
        <table className="w-full text-left">
          <thead>
            <tr className="bg-slate-50 border-b border-slate-100">
              {showCheckbox && (
                <th className="px-6 py-4 w-12">
                  <input
                    type="checkbox"
                    checked={selectedRows.length === paginatedData.length && paginatedData.length > 0}
                    onChange={toggleAllRows}
                    className="rounded border-slate-300 text-blue-600 focus:ring-blue-100"
                  />
                </th>
              )}
              {columns.map((col) => (
                <th
                  key={col.key}
                  className={`px-6 py-4 text-[13px] font-semibold text-slate-600 ${col.className || ''}`}
                >
                  {col.label}
                </th>
              ))}
              {(showActions || showApproval) && (
                <th className="px-6 py-4 text-[13px] font-semibold text-slate-600 text-center">
                  Action
                </th>
              )}
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-50">
            {paginatedData.length === 0 ? (
              <tr>
                <td
                  colSpan={columns.length + (showCheckbox ? 1 : 0) + (showActions || showApproval ? 1 : 0)}
                  className="px-6 py-12 text-center text-slate-400"
                >
                  No data found
                </td>
              </tr>
            ) : (
              paginatedData.map((row, index) => (
                <tr key={row.id || index} className="hover:bg-slate-50/50 transition-colors">
                  {showCheckbox && (
                    <td className="px-6 py-4">
                      <input
                        type="checkbox"
                        checked={selectedRows.includes(row.id)}
                        onChange={() => toggleRowSelection(row.id)}
                        className="rounded border-slate-300 text-blue-600 focus:ring-blue-100"
                      />
                    </td>
                  )}
                  {columns.map((col) => (
                    <td key={col.key} className={`px-6 py-4 ${col.className || ''}`}>
                      {col.render ? col.render(row) : row[col.key]}
                    </td>
                  ))}
                  {(showActions || showApproval) && (
                    <td className="px-6 py-4">
                      <div className="flex items-center justify-center gap-3 text-slate-400">
                        {/* Show Approve/Disapprove buttons ONLY for pending status */}
                        {showApproval && row.isApproved === 'pending' && (
                          <>
                            <button
                              onClick={() => onApprove?.(row)}
                              className="hover:text-green-600 transition-colors p-1.5 hover:bg-green-50 rounded-lg"
                              title="Approve"
                            >
                              <Check size={18} />
                            </button>
                            <button
                              onClick={() => onDisapprove?.(row)}
                              className="hover:text-red-600 transition-colors p-1.5 hover:bg-red-50 rounded-lg"
                              title="Disapprove"
                            >
                              <X size={18} />
                            </button>
                          </>
                        )}
                        {showActions && (
                          <>
                            {onView && (
                              <button
                                onClick={() => onView(row)}
                                className="hover:text-blue-600 transition-colors p-1.5 hover:bg-blue-50 rounded-lg"
                                title="View"
                              >
                                <Eye size={18} />
                              </button>
                            )}
                            {/* Only show Edit and Delete if user is approved */}
                            {row.isApproved === 'approved' && onEdit && (
                              <button
                                onClick={() => onEdit(row)}
                                className="hover:text-amber-600 transition-colors p-1.5 hover:bg-amber-50 rounded-lg"
                                title="Edit"
                              >
                                <Edit size={18} />
                              </button>
                            )}
                            {row.isApproved === 'approved' && onDelete && (
                              <button
                                onClick={() => onDelete(row)}
                                className="hover:text-red-600 transition-colors p-1.5 hover:bg-red-50 rounded-lg"
                                title="Delete"
                              >
                                <Trash2 size={18} />
                              </button>
                            )}
                          </>
                        )}
                      </div>
                    </td>
                  )}
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      {/* Pagination */}
      {totalPages > 1 && (
        <Pagination
          currentPage={currentPage}
          totalPages={totalPages}
          onPageChange={setCurrentPage}
        />
      )}
    </div>
  );
};

export default DataTable;
