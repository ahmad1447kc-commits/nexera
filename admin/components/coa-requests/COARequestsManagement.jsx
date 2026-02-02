"use client";
import React, { useState } from "react";
import { Search, ChevronLeft, ChevronRight, FileText, MessageSquare } from "lucide-react";
import toast from 'react-hot-toast';
import useDebounce from "@/lib/hooks/useDebounce";
import Pagination from "@/components/reusableComponents/Pagination";
import { getCOARequests, sendCOAEmail } from "@/lib/api/coaApi";
import { useQuery } from "@tanstack/react-query";
import SendCOAEmailModal from "./SendCOAEmailModal";

const COARequestsManagement = () => {
    const [currentPage, setCurrentPage] = useState(1);
    const [searchQuery, setSearchQuery] = useState("");
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [selectedRequest, setSelectedRequest] = useState(null);

    const ITEMS_PER_PAGE = 10;
    const debouncedSearch = useDebounce(searchQuery, 500);

    const {
        data: coaData,
        isLoading,
        isError,
        refetch
    } = useQuery({
        queryKey: ['coa-requests', currentPage, debouncedSearch],
        queryFn: () => getCOARequests({
            page: currentPage,
            pageSize: ITEMS_PER_PAGE,
            search: debouncedSearch
        }),
        keepPreviousData: true,
    });

    const requests = coaData?.data || [];
    const pagination = coaData?.pagination || null;

    const handleOpenModal = (request) => {
        setSelectedRequest(request);
        setIsModalOpen(true);
    };

    const handleCloseModal = () => {
        setIsModalOpen(false);
        setSelectedRequest(null);
    };

    const handleSendEmail = async (formData) => {
        await sendCOAEmail(formData);
        refetch(); // Refresh the list after sending
    };

    return (
        <div className="space-y-6 p-4 md:p-6 bg-[#f8fafc] min-h-screen">
            {/* Header Section */}
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div>
                    <h2 className="text-2xl font-bold text-slate-900 border-l-4 border-[#0a326a] pl-4 uppercase tracking-tighter">COA Requests</h2>
                    <p className="text-slate-500 text-sm ml-4 mt-1">View all Certificate of Analysis requests</p>
                </div>
            </div>

            <div className="bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden">
                {/* Search Bar */}
                <div className="p-6 border-b border-slate-100 flex flex-col md:flex-row md:items-center justify-between gap-4">
                    <div className="relative w-full md:w-96">
                        <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 w-5 h-5" />
                        <input
                            type="text"
                            placeholder="Search by name, email, or product"
                            className="w-full pl-12 pr-4 py-2.5 bg-slate-50 rounded-lg border-none focus:ring-2 focus:ring-blue-500/20 text-slate-600 placeholder:text-slate-400 text-sm outline-none transition-all"
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                        />
                    </div>
                </div>

                {/* Table Container */}
                <div className="overflow-x-auto">
                    <table className="w-full text-left border-collapse">
                        <thead className="bg-slate-50/50">
                            <tr className="text-[13px] font-semibold text-slate-500 uppercase tracking-wider">
                                <th className="px-6 py-4 w-12 text-center">No.</th>
                                <th className="px-4 py-4 min-w-[120px]">First Name</th>
                                <th className="px-4 py-4 min-w-[120px]">Last Name</th>
                                <th className="px-4 py-4 min-w-[200px]">Email</th>
                                <th className="px-4 py-4 min-w-[150px]">Product Name</th>
                                <th className="px-4 py-4">Batch No</th>
                                <th className="px-4 py-4">Expiration Date</th>
                                <th className="px-4 py-4">Date Created</th>
                                <th className="px-4 py-4 text-center">Actions</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-50">
                            {isLoading ? (
                                [...Array(5)].map((_, i) => (
                                    <tr key={i} className="animate-pulse">
                                        <td colSpan="9" className="px-6 py-6 bg-slate-50/20" />
                                    </tr>
                                ))
                            ) : requests.length === 0 ? (
                                <tr>
                                    <td colSpan="9" className="px-6 py-20 text-center text-slate-400 italic font-medium tracking-tight">
                                        No COA requests found matching your search.
                                    </td>
                                </tr>
                            ) : (
                                requests.map((request, index) => (
                                    <tr
                                        key={request.id}
                                        className="hover:bg-slate-50/80 transition-colors"
                                    >
                                        <td className="px-6 py-5 text-sm text-slate-700 font-medium text-center">
                                            {(currentPage - 1) * ITEMS_PER_PAGE + index + 1}
                                        </td>
                                        <td className="px-4 py-5 text-sm text-slate-700">
                                            {request.first_name}
                                        </td>
                                        <td className="px-4 py-5 text-sm text-slate-700">
                                            {request.last_name}
                                        </td>
                                        <td className="px-4 py-5 text-sm text-slate-500">
                                            {request.email}
                                        </td>
                                        <td className="px-4 py-5 text-sm text-slate-700">
                                            {request.product_name}
                                        </td>
                                        <td className="px-4 py-5 text-sm text-slate-600">
                                            {request.batch_no}
                                        </td>
                                        <td className="px-4 py-5 text-sm text-slate-600">
                                            {request.expiration_date}
                                        </td>
                                        <td className="px-4 py-5 text-sm text-slate-500 leading-tight">
                                            {new Date(request.created_at).toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' })} <br />
                                            <span className="text-[11px] font-medium text-slate-400 uppercase">
                                                {new Date(request.created_at).toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' })}
                                            </span>
                                        </td>
                                        <td className="px-4 py-5 text-center">
                                            <button
                                                onClick={() => handleOpenModal(request)}
                                                className="inline-flex items-center justify-center w-9 h-9 rounded-lg bg-blue-50 text-blue-600 hover:bg-blue-100 hover:text-blue-700 transition-all shadow-sm hover:shadow-md"
                                                title="Send COA Email"
                                            >
                                                <MessageSquare size={18} />
                                            </button>
                                        </td>
                                    </tr>
                                ))
                            )}
                        </tbody>
                    </table>
                </div>

                {/* Pagination Section */}
                {pagination && pagination.total_pages > 1 && (
                    <div className="p-6 border-t border-slate-100 bg-slate-50/30 flex items-center justify-between">
                        <div className="flex items-center gap-2">
                            <button
                                onClick={() => setCurrentPage(prev => Math.max(1, prev - 1))}
                                disabled={!pagination.has_previous}
                                className="p-2 border border-slate-200 rounded-lg hover:bg-white disabled:opacity-50 transition-all shadow-sm"
                            >
                                <ChevronLeft size={16} />
                            </button>
                            <span className="text-xs font-bold text-slate-600 px-4">
                                Page {pagination.page} / {pagination.total_pages}
                            </span>
                            <button
                                onClick={() => setCurrentPage(prev => Math.min(pagination.total_pages, prev + 1))}
                                disabled={!pagination.has_next}
                                className="p-2 border border-slate-200 rounded-lg hover:bg-white disabled:opacity-50 transition-all shadow-sm"
                            >
                                <ChevronRight size={16} />
                            </button>
                        </div>
                        <div className="hidden md:block">
                            <Pagination
                                currentPage={currentPage}
                                totalPages={pagination.total_pages}
                                onPageChange={setCurrentPage}
                            />
                        </div>
                    </div>
                )}
            </div>

            {/* Send COA Email Modal */}
            {isModalOpen && selectedRequest && (
                <SendCOAEmailModal
                    request={selectedRequest}
                    onClose={handleCloseModal}
                    onSend={handleSendEmail}
                />
            )}
        </div>
    );
};

export default COARequestsManagement;
