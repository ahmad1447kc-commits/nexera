/**
 * Special Pricing Management Component
 * Manages special pricing requests from sales agents
 */

'use client';

import React, { useState, useEffect } from 'react';
import { Search, Eye } from 'lucide-react';
import toast from 'react-hot-toast';
import Pagination from '../reusable/Pagination';
import ProductRequestsModal from './ProductRequestsModal';
import { getSalesAgentsWithRequests } from '@/lib/api/specialPricingApi';

const SpecialPricingManagement = () => {
  const [agents, setAgents] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [totalCount, setTotalCount] = useState(0);
  const [searchQuery, setSearchQuery] = useState('');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedAgent, setSelectedAgent] = useState(null);
  const [selectedProvider, setSelectedProvider] = useState(null);

  // Fetch sales agents with requests
  const fetchAgents = async () => {
    setIsLoading(true);
    try {
      const response = await getSalesAgentsWithRequests({
        page: currentPage,
        pageSize: 10,
      });

      setAgents(response.data || []);
      setTotalCount(response.count || 0);
      // Calculate total pages if not provided
      const calculatedPages = Math.ceil((response.count || 0) / 10);
      setTotalPages(calculatedPages || 1);
    } catch (error) {
      console.error('Error fetching agents:', error);
      toast.error('Failed to fetch pricing requests');
    } finally {
      setIsLoading(false);
    }
  };

  // Fetch agents on mount and page change
  useEffect(() => {
    fetchAgents();
  }, [currentPage]);

  // Handle view button click
  const handleViewRequest = (agent, provider) => {
    setSelectedAgent(agent.sale_agent);
    setSelectedProvider(provider);
    setIsModalOpen(true);
  };

  // Handle page change
  const handlePageChange = (page) => {
    setCurrentPage(page);
  };

  // Handle modal close
  const handleModalClose = () => {
    setIsModalOpen(false);
    setSelectedAgent(null);
    setSelectedProvider(null);
    // Refresh data
    fetchAgents();
  };

  // Filter agents based on search query
  const filteredAgents = agents.filter((agentData) => {
    const searchLower = searchQuery.toLowerCase().trim();
    if (!searchLower) return true; // Show all if no search query

    const agentName = agentData.sale_agent?.name?.toLowerCase() || '';
    const agentId = agentData.sale_agent?.id?.toString() || '';
    
    // Check if agent name or ID matches
    const agentMatches = agentName.includes(searchLower) || agentId.includes(searchLower);
    
    // Check if any service provider name matches
    const providerMatches = agentData.service_providers?.some((provider) => 
      provider.name?.toLowerCase().includes(searchLower) || 
      provider.id?.toString().includes(searchLower)
    );

    return agentMatches || providerMatches;
  });

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h2 className="text-2xl font-bold text-slate-900">Special Pricing Requests</h2>
        <p className="text-sm text-slate-500 mt-1">
          Review and manage pricing requests from sales agents
        </p>
      </div>

      {/* Stats Card */}
      <div className="w-full max-w-[320px]">
        <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
          <h4 className="text-sm font-bold text-slate-800">Total Requests</h4>
          <p className="text-xs text-slate-400 mt-0.5">Pending review</p>
          <div className="flex items-baseline gap-3 mt-4">
            <span className="text-4xl font-bold text-slate-900">{totalCount}</span>
            <span className="text-xs font-semibold text-slate-500">Requests</span>
          </div>
        </div>
      </div>

      {/* Data Table Container */}
      <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
        {/* Search Bar */}
        <div className="p-4 border-b border-slate-100 flex items-center justify-between gap-4">
          <div className="relative max-w-sm flex-1">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
            <input
              type="text"
              placeholder="Search agents..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full bg-slate-50 border border-slate-200 rounded-lg py-2 pl-10 pr-4 text-sm focus:ring-1 focus:ring-blue-100 outline-none"
            />
          </div>
        </div>

        {/* Table */}
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr className="bg-slate-50 border-b border-slate-100">
                {/* <th className="px-6 py-4 text-[13px] font-semibold text-slate-600">No.</th> */}
                <th className="px-6 py-4 text-[13px] font-semibold text-slate-600">Distributor</th>
                <th className="px-6 py-4 text-[13px] font-semibold text-slate-600">Service Providers</th>
                <th className="px-6 py-4 text-[13px] font-semibold text-slate-600 text-center">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-50">
              {isLoading ? (
                <tr>
                  <td colSpan="4" className="px-6 py-12 text-center text-slate-500">
                    Loading requests...
                  </td>
                </tr>
              ) : filteredAgents.length === 0 ? (
                <tr>
                  <td colSpan="4" className="px-6 py-12 text-center text-slate-500">
                    {searchQuery ? 'No matching agents found' : 'No pricing requests found'}
                  </td>
                </tr>
              ) : (
                filteredAgents.map((agentData, index) => {
                  const { sale_agent, service_providers } = agentData;

                  return service_providers.map((provider, providerIndex) => (
                    <tr
                      key={`${sale_agent.id}-${provider.id}`}
                      className="hover:bg-slate-50/50 transition-colors cursor-pointer"
                      onClick={() => handleViewRequest(agentData, provider)}
                    >
                      {/* <td className="px-6 py-4">
                        <span className="text-sm font-medium text-slate-700">
                          {(currentPage - 1) * 10 + index + 1}
                        </span>
                      </td> */}
                      <td className="px-6 py-4">
                        <div>
                          <p className="text-sm font-bold text-slate-900">{sale_agent.name}</p>
                          {/* <p className="text-xs text-slate-400">ID: {sale_agent.id}</p> */}
                        </div>
                      </td>
                      <td className="px-6 py-4">
                        <div>
                          <p className="text-sm font-semibold text-slate-900">{provider.name}</p>
                          {/* <p className="text-xs text-slate-400">ID: {provider.id}</p> */}
                        </div>
                      </td>
                      <td className="px-6 py-4">
                        <div className="flex items-center justify-center">
                          <button
                            onClick={(e) => {
                              e.stopPropagation();
                              handleViewRequest(agentData, provider);
                            }}
                            className="flex items-center gap-2 px-4 py-2  text-blue-600 rounded-lg text-sm font-medium transition-colors"
                          >
                            <Eye size={16} />
                           
                          </button>
                        </div>
                      </td>
                    </tr>
                  ));
                })
              )}
            </tbody>
          </table>
        </div>

        {/* Pagination */}
        {totalPages > 1 && (
          <Pagination
            currentPage={currentPage}
            totalPages={totalPages}
            onPageChange={handlePageChange}
          />
        )}
      </div>

      {/* Product Requests Modal */}
      <ProductRequestsModal
        isOpen={isModalOpen}
        onClose={handleModalClose}
        selectedAgent={selectedAgent}
        selectedProvider={selectedProvider}
      />
    </div>
  );
};

export default SpecialPricingManagement;
