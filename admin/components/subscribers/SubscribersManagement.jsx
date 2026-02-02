"use client";

import React, { useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import { getSubscribers } from '@/lib/api/subscriberApi';
import { Search } from 'lucide-react';
import useDebounce from '@/lib/hooks/useDebounce';

const SubscribersManagement = () => {
    const [currentPage, setCurrentPage] = useState(1);
    const [searchQuery, setSearchQuery] = useState('');
    const ITEMS_PER_PAGE = 10;

    // Debounce search query
    const debouncedSearch = useDebounce(searchQuery, 500);

    // Fetch subscribers
    const {
        data: subscribersData,
        isLoading,
        isError,
        refetch
    } = useQuery({
        queryKey: ['subscribers', currentPage, debouncedSearch],
        queryFn: () => getSubscribers({
            page: currentPage,
            pageSize: ITEMS_PER_PAGE,
            search: debouncedSearch
        }),
        keepPreviousData: true,
    });

    const subscribers = subscribersData?.data || [];
    const pagination = subscribersData?.pagination || null;

    // Format date
    const formatDate = (dateString) => {
        if (!dateString) return 'N/A';
        return new Date(dateString).toLocaleDateString('en-US', {
            year: 'numeric',
            month: 'short',
            day: 'numeric',
            hour: '2-digit',
            minute: '2-digit'
        });
    };

    const handlePageChange = (page) => {
        setCurrentPage(page);
    };

    return (
        <div className="space-y-6">
            {/* Header */}
            <div className="flex items-center justify-between">
                <h2 className="text-2xl font-bold text-slate-900">
                    Newsletter Subscribers
                </h2>
            </div>

            {/* Statistics Card */}
            {!isLoading && pagination && (
                <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm max-w-sm">
                    <h4 className="text-md font-medium text-slate-500">
                        Total Subscribers
                    </h4>
                    <div className="mt-4">
                        <span className="text-4xl font-bold text-slate-900">
                            {pagination.total_count || 0}
                        </span>
                    </div>
                </div>
            )}

            {/* Loading State */}
            {isLoading && (
                <div className="bg-white rounded-xl border border-slate-200 p-12 text-center">
                    <p className="text-slate-500">Loading subscribers...</p>
                </div>
            )}

            {/* Error State */}
            {isError && (
                <div className="bg-white rounded-xl border border-slate-200 p-12 text-center">
                    <p className="text-red-500">
                        Failed to load subscribers. Please try again.
                    </p>
                </div>
            )}

            {/* Subscribers Table */}
            {!isLoading && !isError && (
                <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
                    <div className="p-6 flex flex-col md:flex-row md:items-center justify-between gap-4">
                        <h3 className="text-xl font-bold text-slate-800">
                            Subscribers List
                        </h3>

                        {/* Search */}
                        <div className="relative">
                            <Search
                                className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
                                size={18}
                            />
                            <input
                                type="text"
                                placeholder="Search by email..."
                                className="pl-10 pr-4 py-2 bg-gray-50 border border-gray-300 text-gray-700 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-slate-200 w-full md:w-64"
                                value={searchQuery}
                                onChange={(e) => {
                                    setSearchQuery(e.target.value);
                                    setCurrentPage(1); // Reset to first page on search
                                }}
                            />
                        </div>
                    </div>

                    <div className="overflow-x-auto">
                        <table className="w-full text-left border-collapse">
                            <thead>
                                <tr className="bg-slate-50/50 border-y border-gray-50">
                                    <th className="px-6 py-4 text-[13px] font-semibold text-gray-500 uppercase tracking-wider">
                                        No.
                                    </th>
                                    <th className="px-6 py-4 text-[13px] font-semibold text-gray-500 uppercase tracking-wider">
                                        Email
                                    </th>
                                    <th className="px-6 py-4 text-[13px] font-semibold text-gray-500 uppercase tracking-wider">
                                        Subscribed On
                                    </th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-gray-100">
                                {subscribers.length === 0 ? (
                                    <tr>
                                        <td
                                            colSpan="3"
                                            className="px-6 py-20 text-center text-gray-400 italic"
                                        >
                                            {searchQuery
                                                ? `No subscribers found matching "${searchQuery}"`
                                                : 'No subscribers yet.'}
                                        </td>
                                    </tr>
                                ) : (
                                    subscribers.map((subscriber, index) => (
                                        <tr
                                            key={subscriber.id}
                                            className="hover:bg-gray-50 transition-colors"
                                        >
                                            <td className="px-6 py-4 text-sm text-gray-500">
                                                {(currentPage - 1) * ITEMS_PER_PAGE + index + 1}
                                            </td>
                                            <td className="px-6 py-4">
                                                <span className="text-sm font-medium text-slate-700">
                                                    {subscriber.email}
                                                </span>
                                            </td>
                                            <td className="px-6 py-4 text-sm text-gray-500">
                                                {formatDate(subscriber.created_at)}
                                            </td>
                                        </tr>
                                    ))
                                )}
                            </tbody>
                        </table>
                    </div>

                    {/* Pagination */}
                    {pagination && pagination.total_pages > 1 && (
                        <div className="border-t border-slate-200 px-6 py-4 flex items-center justify-between">
                            <div className="text-sm text-slate-600">
                                Showing page {pagination.page} of {pagination.total_pages}
                            </div>
                            <div className="flex items-center gap-2">
                                <button
                                    onClick={() => handlePageChange(currentPage - 1)}
                                    disabled={!pagination.has_previous}
                                    className="px-3 py-1.5 border border-slate-200 rounded text-sm font-medium text-slate-600 hover:bg-slate-50 disabled:opacity-50 disabled:cursor-not-allowed"
                                >
                                    Previous
                                </button>
                                <span className="px-3 py-1.5 text-sm text-slate-600">
                                    Page {currentPage} of {pagination.total_pages}
                                </span>
                                <button
                                    onClick={() => handlePageChange(currentPage + 1)}
                                    disabled={!pagination.has_next}
                                    className="px-3 py-1.5 border border-slate-200 rounded text-sm font-medium text-slate-600 hover:bg-slate-50 disabled:opacity-50 disabled:cursor-not-allowed"
                                >
                                    Next
                                </button>
                            </div>
                        </div>
                    )}
                </div>
            )}
        </div>
    );
};

export default SubscribersManagement;
