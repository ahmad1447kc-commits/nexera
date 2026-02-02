"use client"

/**
 * Transaction History Component
 *
 * Displays payment transaction history with pagination and search
 */

import React, { useState, useEffect } from 'react';
import { MoreVertical } from 'lucide-react';
import StatsCard from '../dashboard/StatsCard';
import SearchBar from '../reusable/SearchBar';
import { getTransactionHistory } from '@/admin/lib/api/adminApi';

const TransactionHistory = () => {
    const [searchQuery, setSearchQuery] = useState('');
    const [currentPage, setCurrentPage] = useState(1);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const [transactions, setTransactions] = useState([]);
    const [pagination, setPagination] = useState({
        total_count: 0,
        total_pages: 0,
        current_page: 1,
        page_size: 10,
        has_next: false,
        has_previous: false,
    });

    const itemsPerPage = 10;

    // Fetch transactions from API
    useEffect(() => {
        const fetchTransactions = async () => {
            setLoading(true);
            setError(null);

            try {
                const response = await getTransactionHistory({
                    page: currentPage,
                    pageSize: itemsPerPage,
                    search: searchQuery,
                });

                // Transform API data to table format
                const transformedTransactions = response.data.map((transaction) => ({
                    id: transaction.id,
                    transactionId: transaction.transaction_id,
                    email: transaction.email,
                    lastFour: transaction.last_four,
                    amount: `$${parseFloat(transaction.total_amount).toFixed(2)}`,
                    paymentType: transaction.payment_type.replace('_', ' ').replace(/\b\w/g, l => l.toUpperCase()),
                    paymentDetected: transaction.payment_detected,
                    orderId: transaction.order,
                    date: new Date(transaction.created_at).toLocaleDateString('en-US', {
                        year: 'numeric',
                        month: '2-digit',
                        day: '2-digit'
                    }),
                }));

                setTransactions(transformedTransactions);
                setPagination({
                    total_count: response.total_count || 0,
                    total_pages: response.total_pages || 0,
                    current_page: response.current_page || 1,
                    page_size: response.page_size || 10,
                    has_next: response.has_next || false,
                    has_previous: response.has_previous || false,
                });
            } catch (err) {
                console.error('Error fetching transactions:', err);
                setError(err.message || 'Failed to fetch transactions');
            } finally {
                setLoading(false);
            }
        };

        fetchTransactions();
    }, [currentPage, searchQuery]);

    // Stats data from API
    const statsData = [
        {
            title: 'Total Transactions',
            value: pagination.total_count.toString(),
            trend: '',
            trendValue: '',
            isPositive: true,
            subValue: 'All time'
        }
    ];

    // Use API pagination data
    const totalPages = pagination.total_pages;
    const startIndex = (pagination.current_page - 1) * pagination.page_size;

    const generatePageNumbers = () => {
        const pages = [];
        const maxVisible = 5;

        if (totalPages <= maxVisible + 2) {
            for (let i = 1; i <= totalPages; i++) {
                pages.push(i);
            }
        } else {
            pages.push(1);
            if (currentPage > 3) pages.push('...');

            const start = Math.max(2, currentPage - 1);
            const end = Math.min(totalPages - 1, currentPage + 1);

            for (let i = start; i <= end; i++) {
                pages.push(i);
            }

            if (currentPage < totalPages - 2) pages.push('...');
            pages.push(totalPages);
        }

        return pages;
    };

    return (
        <div className="p-6 bg-slate-50 min-h-screen">
             <div className="flex items-center justify-between">
              <h2 className="text-2xl pb-3 font-bold text-slate-900">Transaction History</h2>
           
            </div>
            {/* Stats Cards */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-6">
                {statsData.map((stat, index) => (
                    <div key={index} className="relative">
                        <StatsCard {...stat} />
                        {/* <button className="absolute top-4 right-4 p-1 text-slate-400 hover:text-slate-600 transition-colors">
                            <MoreVertical size={18} />
                        </button> */}
                    </div>
                ))}
            </div>

            {/* Transaction Table Container */}
            <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
                {/* Search Bar */}
                <div className="p-4 border-b border-slate-100 flex items-center justify-end gap-4">
                    <div className="flex items-center gap-3 flex-1 max-w-md">
                        <SearchBar
                            placeholder="Search transactions"
                            value={searchQuery}
                            onChange={(value) => {
                                setSearchQuery(value);
                                setCurrentPage(1);
                            }}
                        />
                    </div>
                </div>

                {/* Loading State */}
                {loading && (
                    <div className="p-12 text-center">
                        <div className="inline-block animate-spin rounded-full h-8 w-8 border-b-2 border-slate-900"></div>
                        <p className="mt-4 text-slate-600">Loading transactions...</p>
                    </div>
                )}

                {/* Error State */}
                {error && !loading && (
                    <div className="p-12 text-center">
                        <p className="text-red-600 mb-4">{error}</p>
                        <button
                            onClick={() => window.location.reload()}
                            className="px-4 py-2 bg-slate-900 text-white rounded-lg hover:bg-slate-800"
                        >
                            Retry
                        </button>
                    </div>
                )}

                {/* Table */}
                {!loading && !error && (
                    <>
                        <div className="overflow-x-auto">
                            <table className="w-full text-left overflow-x-auto">
                                <thead className='overflow-x-auto'>
                                    <tr className="bg-slate-50 border-b border-slate-100">
                                        <th className="px-6 py-4 text-[13px] font-semibold text-slate-600">No.</th>
                                        {/* <th className="px-6 py-4 text-[13px] font-semibold text-slate-600">Order ID</th> */}
                                        <th className="px-6 py-4 text-[13px] font-semibold text-slate-600">Transaction ID</th>
                                        <th className="px-6 py-4 text-[13px] font-semibold text-slate-600">Email</th>
                                        <th className="px-6 py-4 text-[13px] font-semibold text-slate-600">Date</th>

                                        <th className="px-6 py-4 text-[13px] font-semibold text-slate-600">Card Number</th>

                                        <th className="px-6 py-4 text-[13px] font-semibold text-slate-600">Amount</th>
                                        <th className="px-6 py-4 text-[13px] font-semibold text-slate-600">Payment Type</th>
                                        <th className="px-6 py-4 text-[13px] font-semibold text-slate-600">Payment Deducted</th>

                                    </tr>
                                </thead>
                                <tbody className="divide-y divide-slate-50">
                                    {transactions.length === 0 ? (
                                        <tr>
                                            <td colSpan="9" className="px-6 py-12 text-center text-slate-400">
                                                No transactions found
                                            </td>
                                        </tr>
                                    ) : (
                                        transactions.map((transaction, index) => (
                                            <tr key={transaction.id} className="hover:bg-slate-50/50 transition-colors">
                                                <td className="px-6 py-4 text-sm text-slate-600">
                                                    {startIndex + index + 1}
                                                </td>
                                                {/* <td className="px-6 py-4 text-sm text-slate-600">
                                                    {transaction.orderId || 'N/A'}
                                                </td> */}
                                                <td className="px-6 py-4 text-sm font-medium text-slate-700">
                                                    {transaction.transactionId}
                                                </td>
                                                <td className="px-6 py-4 text-sm text-slate-600">
                                                    {transaction.email}
                                                </td>
                                                 <td className="px-6 py-4 text-sm text-slate-600">
                                                    {transaction.date}
                                                </td>
                                                <td className="px-3 py-4 text-sm text-slate-600">
                                                    *** ***{transaction.lastFour}
                                                </td>
                                                <td className="px-6 py-4 text-sm font-semibold text-slate-700">
                                                    {transaction.amount}
                                                </td>
                                                <td className="px-6 py-4 text-sm text-slate-600">
                                                    {transaction.paymentType}
                                                </td>
                                                <td className="px-6 py-4">
                                                    <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${transaction.paymentDetected
                                                        ? 'bg-green-100 text-green-800'
                                                        : 'bg-yellow-100 text-yellow-800'
                                                        }`}>
                                                        {transaction.paymentDetected ? 'Yes' : 'No'}
                                                    </span>
                                                </td>

                                               
                                            </tr>
                                        ))
                                    )}
                                </tbody>
                            </table>
                        </div>

                        {/* Pagination */}
                        {totalPages > 1 && (
                            <div className="p-4 border-t border-slate-100 flex items-center justify-between">
                                <button
                                    onClick={() => setCurrentPage(currentPage - 1)}
                                    disabled={!pagination.has_previous}
                                    className="flex items-center gap-2 px-4 py-2 text-sm font-medium text-slate-600 hover:text-slate-900 disabled:opacity-50 disabled:cursor-not-allowed"
                                >
                                    ← Previous
                                </button>

                                <div className="flex items-center gap-1">
                                    {generatePageNumbers().map((page, i) => {
                                        if (page === '...') {
                                            return (
                                                <span key={i} className="w-8 h-8 flex items-center justify-center text-slate-400">
                                                    ...
                                                </span>
                                            );
                                        }

                                        return (
                                            <button
                                                key={i}
                                                onClick={() => setCurrentPage(page)}
                                                className={`w-8 h-8 flex items-center justify-center rounded-lg text-sm font-medium transition-colors ${currentPage === page
                                                    ? 'bg-slate-900 text-white'
                                                    : 'text-slate-500 hover:bg-slate-50'
                                                    }`}
                                            >
                                                {page}
                                            </button>
                                        );
                                    })}
                                </div>

                                <button
                                    onClick={() => setCurrentPage(currentPage + 1)}
                                    disabled={!pagination.has_next}
                                    className="flex items-center gap-2 px-4 py-2 text-sm font-medium text-slate-600 hover:text-slate-900 disabled:opacity-50 disabled:cursor-not-allowed"
                                >
                                    Next →
                                </button>
                            </div>
                        )}
                    </>
                )}
            </div>
        </div>
    );
};

export default TransactionHistory;
