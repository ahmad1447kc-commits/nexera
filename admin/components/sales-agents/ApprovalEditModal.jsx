"use client"

import React, { useState } from 'react';
import { X, CheckCircle2, XCircle, User, Mail, Phone, AlertCircle } from 'lucide-react';
import { approveSalesAgent } from '@/lib/api/salesAgentApi';
import toast from 'react-hot-toast';

const ApprovalEditModal = ({ agent, onClose, onSuccess }) => {
  const [isSubmitting, setIsSubmitting] = useState(false);

  if (!agent) return null;

  const handleApprove = async () => {
    setIsSubmitting(true);
    try {
      await approveSalesAgent(agent.id, true);
      toast.success('Distributor approved successfully!');
      onSuccess();
      onClose();
    } catch (error) {
      toast.error(error.message || 'Failed to approve Distributor');
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleDisapprove = async () => {
    setIsSubmitting(true);
    try {
      await approveSalesAgent(agent.id, false);
      toast.success('Distributor disapproved!');
      onSuccess();
      onClose();
    } catch (error) {
      toast.error(error.message || 'Failed to disapprove Distributor');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-black/50 backdrop-blur-sm"
        onClick={onClose}
      />

      {/* Modal cxcontent */}
      <div className="relative bg-white rounded-2xl shadow-2xl max-w-2xl w-full z-10 max-h-[90vh] overflow-y-auto">
        {/* Header */}
        <div className="sticky top-0 bg-green-100 border-green-300 border-2 px-6 py-3 rounded-t-2xl">
          <div className="flex items-start justify-between">
            <div className="flex items-center gap-4">
              {/* <div className="w-16 h-16 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center">
                <AlertCircle size={32} className="text-white" />
              </div> */}
              <div>
                <h2 className="text-xl font-bold text-black">Re-Approve Distributor</h2>
                <p className="text-gray-500 text-sm mt-1">Review and update approval status</p>
              </div>
            </div>
            <button
              onClick={onClose}
              className="text-black hover:text-red-600 transition-colors"
            >
              <X size={22} />
            </button>
          </div>
        </div>

        {/* Content */}
        <div className="p-8 space-y-6">
          {/* Current Status Alert */}
          {/* <div className="bg-red-50 border-l-4 border-red-500 rounded-lg p-4">
            <div className="flex items-start gap-3">
              <XCircle size={20} className="text-red-600 flex-shrink-0 mt-0.5" />
              <div>
                <h4 className="text-sm font-bold text-red-900 mb-1">Currently Disapproved</h4>
                <p className="text-sm text-red-700">
                  This agent was previously disapproved. Review their details and update the approval status.
                </p>
              </div>
            </div>
          </div> */}

          {/* Agent Details */}
          {/* <div className="bg-gradient-to-br from-gray-50 to-slate-50 rounded-xl p-6 border border-gray-200">
            <h3 className="text-lg font-bold text-slate-800 mb-4 flex items-center gap-2">
              <User size={20} className="text-slate-600" />
              Agent Information
            </h3>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="flex items-start gap-3">
                <div className="w-10 h-10 bg-white rounded-lg flex items-center justify-center flex-shrink-0 border border-gray-200">
                  <User size={18} className="text-slate-600" />
                </div>
                <div>
                  <label className="text-xs font-bold text-gray-500 uppercase tracking-wide">Full Name</label>
                  <p className="text-slate-900 font-semibold mt-1">
                    {agent.first_name} {agent.last_name}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <div className="w-10 h-10 bg-white rounded-lg flex items-center justify-center flex-shrink-0 border border-gray-200">
                  <Mail size={18} className="text-slate-600" />
                </div>
                <div>
                  <label className="text-xs font-bold text-gray-500 uppercase tracking-wide">Email Address</label>
                  <p className="text-slate-900 font-medium mt-1">{agent.email}</p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <div className="w-10 h-10 bg-white rounded-lg flex items-center justify-center flex-shrink-0 border border-gray-200">
                  <Phone size={18} className="text-slate-600" />
                </div>
                <div>
                  <label className="text-xs font-bold text-gray-500 uppercase tracking-wide">Phone Number</label>
                  <p className="text-slate-900 font-medium mt-1">{agent.phone}</p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <div>
                  <label className="text-xs font-bold text-gray-500 uppercase tracking-wide">Current Status</label>
                  <div className="flex items-center gap-2 mt-1">
                    <span className="px-3 py-1 bg-red-100 text-red-700 rounded-lg text-sm font-semibold">
                      Disapproved
                    </span>
                    <span className="px-3 py-1 bg-slate-200 text-slate-700 rounded-lg text-sm font-semibold capitalize">
                      {agent.status}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div> */}

          {/* Information Notice */}
       
            <div className="flex items-start gap-3">
              <AlertCircle size={18} className="text-red-600 flex-shrink-0 mt-0.5" />
              <div>
                <h4 className="text-sm font-bold text-red-500 mb-1">Action Required</h4>
                <p className="text-sm text-black">
                  Choose to approve this distributor to activate their account, or keep them disapproved.
                </p>
              </div>
            </div>


          {/* Action Buttons */}
          <div className="grid grid-cols-2 gap-4 pt-4">
            {/* <button
              type="button"
              onClick={handleDisapprove}
              disabled={isSubmitting}
              className="px-6 py-4 bg-gradient-to-r from-red-500 to-red-600 text-white rounded-lg font-semibold hover:from-red-600 hover:to-red-700 transition-all shadow-lg hover:shadow-xl active:scale-[0.98] disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
            >
              <XCircle size={20} />
              {isSubmitting ? 'Processing...' : 'Keep Disapproved'}
            </button> */}
                 <div className="  border-gray-200">
            <button
              type="button"
              onClick={onClose}
              disabled={isSubmitting}
              className="w-full px-4 py-3 bg-gray-100 hover:cursor-pointer text-gray-700 rounded-lg font-semibold hover:bg-gray-200 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
            >
              Cancel
            </button>
          </div>
            <button
              type="button"
              onClick={handleApprove}
              disabled={isSubmitting}
              className="px-4 bg-green-600 text-white hover:cursor-pointer hover:bg-green-500 rounded-lg font-semibold hover:from-emerald-600 hover:to-green-700 transition-all  active:scale-[0.98] disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
            >
              <CheckCircle2 size={20} />
              {isSubmitting ? 'Processing...' : 'Approve Now'}
            </button>
          
          </div>

          {/* Cancel Button */}
       
        </div>
      </div>
    </div>
  );
};

export default ApprovalEditModal;
