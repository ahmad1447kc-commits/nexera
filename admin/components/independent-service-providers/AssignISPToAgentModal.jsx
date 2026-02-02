import React, { useState } from 'react';
import { X, Search, CheckCircle2, User, MapPin } from 'lucide-react';
import { useSalesAgents } from '@/lib/hooks/useSalesAgents';
import { assignISPToAgent } from '@/admin/lib/api/adminApi';
import toast from 'react-hot-toast';
import useDebounce from '@/lib/hooks/useDebounce';

import { useQueryClient } from '@tanstack/react-query';

const AssignISPToAgentModal = ({ provider, onClose, onSuccess }) => {
    const [searchQuery, setSearchQuery] = useState("");
    const [selectedAgent, setSelectedAgent] = useState(null);
    const [showConfirm, setShowConfirm] = useState(false);
    const [isAssigning, setIsAssigning] = useState(false);

    const queryClient = useQueryClient();
    const debouncedSearch = useDebounce(searchQuery, 300);

    const { data, isLoading } = useSalesAgents({
        search: debouncedSearch,
        pageSize: 50, // Fetch a reasonable number of agents
        approvalStatus: 'approved', // Only list approved agents? Assuming yes.
        status: 'active' // Only active agents?
    });

    const agents = data?.agents || [];

    const handleAssign = async () => {
        if (!selectedAgent || !provider) return;

        setIsAssigning(true);
        try {
            await assignISPToAgent(selectedAgent.id, provider.id);
            toast.success(`Service Provider assigned to ${selectedAgent.first_name} ${selectedAgent.last_name} successfully!`);

            // Invalidate queries to refresh data
            queryClient.invalidateQueries(['salesAgents']);
            queryClient.invalidateQueries(['independent-service-providers']);

            if (onSuccess) onSuccess();
            onClose();
        } catch (error) {
            console.error("Assignment error:", error);
            toast.error(error.message || "Failed to assign Service Provider");
        } finally {
            setIsAssigning(false);
        }
    };

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm animate-fadeIn">
            <div className="bg-white rounded-2xl w-full max-w-2xl shadow-xl overflow-hidden flex flex-col max-h-[90vh] relative">
                {/* Header */}
                <div className="p-6 border-b border-gray-100 flex items-center justify-between">
                    <div>
                        <h3 className="text-xl font-bold text-gray-900">Assign to distributor</h3>
                        <p className="text-sm text-gray-500 mt-1">
                            Select a distributor to assign <strong>{provider.first_name} {provider.last_name}</strong> to correctly.
                        </p>
                    </div>
                    <button onClick={onClose} className="text-gray-400 hover:text-gray-500 transition-colors">
                        <X size={24} />
                    </button>
                </div>

                {/* Content */}
                <div className="p-6 flex-1 overflow-y-auto">
                    {/* Search */}
                    <div className="relative mb-6">
                        <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
                        <input
                            type="text"
                            placeholder="Search distributor..."
                            className="w-full pl-10 pr-4 py-3 bg-gray-50 border border-gray-100 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-cyan-500/20"
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                        />
                    </div>

                    {/* Agent List */}
                    <div className="space-y-3">
                        {isLoading ? (
                            <div className="text-center py-8 text-gray-500">Loading distributor...</div>
                        ) : agents.length === 0 ? (
                            <div className="text-center py-8 text-gray-500">No active distributor found.</div>
                        ) : (
                            agents.map((agent) => (
                                <div
                                    key={agent.id}
                                    className={`flex items-center justify-between p-4 rounded-xl border transition-all cursor-pointer ${selectedAgent?.id === agent.id
                                        ? 'bg-blue-50 border-blue-200 shadow-sm'
                                        : 'bg-white border-gray-100 hover:border-blue-200 hover:bg-gray-50'
                                        }`}
                                    onClick={() => setSelectedAgent(agent.id === selectedAgent?.id ? null : agent)}
                                >
                                    <div className="flex items-center gap-4">
                                        <div className="w-10 h-10 rounded-full bg-blue-100 flex items-center justify-center text-blue-600 font-bold">
                                            {agent.first_name[0]}{agent.last_name[0]}
                                        </div>
                                        <div>
                                            <h4 className="font-semibold text-gray-900">{agent.first_name} {agent.last_name}</h4>
                                            <div className="flex items-center gap-3 text-xs text-gray-500 mt-0.5">
                                                <span className="flex items-center gap-1">
                                                    <User size={12} />
                                                    {agent.email}
                                                </span>
                                                {(agent.city || agent.state) && (
                                                    <span className="flex items-center gap-1">
                                                        <MapPin size={12} />
                                                        {[agent.city, agent.state].filter(Boolean).join(', ')}
                                                    </span>
                                                )}
                                            </div>
                                        </div>
                                    </div>
                                    <div className={`w-6 h-6 rounded border flex items-center justify-center transition-colors ${selectedAgent?.id === agent.id
                                        ? 'bg-blue-600 border-blue-600'
                                        : 'border-gray-300 bg-white'
                                        }`}>
                                        {selectedAgent?.id === agent.id && <CheckCircle2 size={16} className="text-white" />}
                                    </div>
                                </div>
                            ))
                        )}
                    </div>
                </div>

                {/* Footer */}
                <div className="p-6 border-t border-gray-100 bg-gray-50 flex justify-end gap-3">
                    <button
                        onClick={onClose}
                        className="px-5 py-2.5 rounded-xl text-sm font-semibold text-gray-600 hover:bg-gray-200 transition-colors"
                    >
                        Cancel
                    </button>
                    <button
                        onClick={() => setShowConfirm(true)}
                        disabled={!selectedAgent}
                        className="px-5 py-2.5 rounded-xl text-sm font-bold bg-[#003B73] text-white shadow-lg shadow-blue-900/10 hover:bg-[#002e5a] transition-all disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                        Assign
                    </button>
                </div>

                {/* Confirmation Overlay within Modal */}
                {showConfirm && selectedAgent && (
                    <div className="absolute inset-0 z-10 bg-white/95 backdrop-blur-sm flex items-center justify-center p-6 animate-fadeIn">
                        <div className="bg-white border border-gray-200 shadow-2xl rounded-2xl p-8 max-w-sm w-full text-center">
                            <div className="w-16 h-16 bg-blue-50 rounded-full flex items-center justify-center text-blue-600 mx-auto mb-6">
                                <User size={32} />
                            </div>
                            <h4 className="text-xl font-bold text-gray-900 mb-3">Confirm Assignment</h4>
                            <p className="text-sm text-gray-600 mb-8 leading-relaxed">
                                Are you sure you want to assign<br />
                                <span className="font-semibold text-gray-900">{provider.first_name} {provider.last_name}</span><br />
                                to sales s<br />
                                <span className="font-semibold text-blue-600">{selectedAgent.first_name} {selectedAgent.last_name}</span>?
                            </p>
                            <div className="flex gap-3 justify-center w-full">
                                <button
                                    onClick={() => setShowConfirm(false)}
                                    className="flex-1 px-4 py-3 rounded-xl text-sm font-semibold text-gray-600 bg-gray-50 hover:bg-gray-100 transition-colors"
                                >
                                    Cancel
                                </button>
                                <button
                                    onClick={handleAssign}
                                    disabled={isAssigning}
                                    className="flex-1 px-4 py-3 rounded-xl text-sm font-bold bg-[#003B73] text-white hover:bg-[#002e5a] transition-colors disabled:opacity-70 flex items-center justify-center gap-2"
                                >
                                    {isAssigning && <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />}
                                    {isAssigning ? 'Assigning...' : 'Yes, Assign'}
                                </button>
                            </div>
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
};

export default AssignISPToAgentModal;
