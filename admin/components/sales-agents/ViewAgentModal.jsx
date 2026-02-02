"use client"

import React from 'react';
import { X, Mail, Phone, MapPin, Calendar, CheckCircle2, XCircle, User, Globe, Building2 } from 'lucide-react';

const ViewAgentModal = ({ agent, onClose }) => {
  if (!agent) return null;

  const formatDate = (dateString) => {
    if (!dateString) return 'N/A';
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
    });
  };

  const getApprovalStatusBadge = () => {
    switch (agent.approval_status) {
      case 'approved':
        return (
          <span className="px-4 py-2 bg-emerald-100 text-emerald-700 rounded-lg text-sm font-semibold inline-flex items-center gap-2">
            <CheckCircle2 size={16} />
            Approved
          </span>
        );
      case 'disapproved':
        return (
          <span className="px-4 py-2 bg-red-100 text-red-700 rounded-lg text-sm font-semibold inline-flex items-center gap-2">
            <XCircle size={16} />
            Disapproved
          </span>
        );
      default:
        return (
          <span className="px-4 py-2 bg-amber-100 text-amber-700 rounded-lg text-sm font-semibold inline-flex items-center gap-2">
            <Calendar size={16} />
            Pending
          </span>
        );
    }
  };

  const getStatusBadge = () => {
    const statusColors = {
      active: 'bg-emerald-50 text-emerald-700 border-emerald-200',
      inactive: 'bg-slate-100 text-slate-700 border-slate-200',
      pending: 'bg-amber-50 text-amber-700 border-amber-200'
    };

    return (
      <span className={`px-4 py-2 ${statusColors[agent.status] || statusColors.pending} border rounded-lg text-sm font-semibold capitalize`}>
        {agent.status || 'Pending'}
      </span>
    );
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-black/50 backdrop-blur-sm"
        onClick={onClose}
      />

      {/* Modal */}
      <div className="relative bg-white  shadow-2xl max-w-3xl w-full z-10 max-h-[90vh] overflow-y-auto">
        {/* Header */}
        <div className="sticky top-0 bg-gradient-to-r from-[#0f3460] to-[#0a2342] px-6 py-6 ">
          <div className="flex items-start justify-between">
            <div className="flex items-center gap-4">
              {/* <div className="w-16 h-16 bg-white/10 backdrop-blur-sm rounded-full flex items-center justify-center">
                <User size={32} className="text-white" />
              </div> */}
              <div>
                <h2 className="text-2xl font-bold text-white">
                  {agent.first_name} {agent.last_name}
                </h2>
                {/* <p className="text-cyan-100 text-sm mt-1">Sales Agent</p> */}
              </div>
            </div>
            <button
              onClick={onClose}
              className="text-white/80 hover:text-white transition-colors"
            >
              <X size={22} />
            </button>
          </div>

          {/* Status Badges */}
          <div className="flex gap-3 mt-4">
            {getApprovalStatusBadge()}
            {getStatusBadge()}
          </div>
        </div>

        {/* Content */}
        <div className="p-8 space-y-6">
          {/* Contact Information */}
          <div className="bg-gradient-to-br from-cyan-50 to-blue-50 rounded-xl p-6 border border-cyan-100">
            <h3 className="text-lg font-bold text-slate-800 mb-4 flex items-center gap-2">
              <Mail size={20} className="text-cyan-600" />
              Contact Information
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="flex items-start gap-3">
                <div className="w-10 h-10 bg-white rounded-lg flex items-center justify-center flex-shrink-0">
                  <Mail size={18} className="text-cyan-600" />
                </div>
                <div>
                  <label className="text-xs font-bold text-gray-500 uppercase tracking-wide">Email Address</label>
                  <p className="text-slate-900 font-medium mt-1">{agent.email || 'N/A'}</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <div className="w-10 h-10 bg-white rounded-lg flex items-center justify-center flex-shrink-0">
                  <Phone size={18} className="text-cyan-600" />
                </div>
                <div>
                  <label className="text-xs font-bold text-gray-500 uppercase tracking-wide">Phone Number</label>
                  <p className="text-slate-900 font-medium mt-1">{agent.phone || 'N/A'}</p>
                </div>
              </div>
            </div>
          </div>

          {/* Personal Details */}
          <div className="bg-gray-50 rounded-xl p-6 border border-gray-200">
            <h3 className="text-lg font-bold text-slate-800 mb-4 flex items-center gap-2">
              <User size={20} className="text-slate-600" />
              Personal Details
            </h3>
            <div className="grid grid-cols-2 md:grid-cols-3 gap-6">
              <div>
                <label className="text-xs font-bold text-gray-500 uppercase tracking-wide">First Name</label>
                <p className="text-slate-900 font-medium mt-2">{agent.first_name || 'N/A'}</p>
              </div>
              <div>
                <label className="text-xs font-bold text-gray-500 uppercase tracking-wide">Last Name</label>
                <p className="text-slate-900 font-medium mt-2">{agent.last_name || 'N/A'}</p>
              </div>
            </div>
          </div>

          {/* Company Information */}
          <div className="bg-gradient-to-br from-purple-50 to-pink-50 rounded-xl p-6 border border-purple-100">
            <h3 className="text-lg font-bold text-slate-800 mb-4 flex items-center gap-2">
              <Building2 size={20} className="text-purple-600" />
              Company Information
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="text-xs font-bold text-gray-500 uppercase tracking-wide">Company Name</label>
                <p className="text-slate-900 font-medium mt-2">{agent.company_name || 'N/A'}</p>
              </div>
              <div>
                <label className="text-xs font-bold text-gray-500 uppercase tracking-wide">EIN Number</label>
                <p className="text-slate-900 font-medium mt-2">{agent.ein || 'N/A'}</p>
              </div>
            </div>
          </div>

          {/* Address Information */}
          <div className="bg-gray-50 rounded-xl p-6 border border-gray-200">
            <h3 className="text-lg font-bold text-slate-800 mb-4 flex items-center gap-2">
              <MapPin size={20} className="text-slate-600" />
              Address Information
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="text-xs font-bold text-gray-500 uppercase tracking-wide">Street Address</label>
                <p className="text-slate-900 font-medium mt-2">{agent.street || 'N/A'}</p>
              </div>
              <div>
                <label className="text-xs font-bold text-gray-500 uppercase tracking-wide">City</label>
                <p className="text-slate-900 font-medium mt-2">{agent.city || 'N/A'}</p>
              </div>
              <div>
                <label className="text-xs font-bold text-gray-500 uppercase tracking-wide">State / Province</label>
                <p className="text-slate-900 font-medium mt-2">{agent.state || 'N/A'}</p>
              </div>
              <div>
                <label className="text-xs font-bold text-gray-500 uppercase tracking-wide">Country</label>
                <p className="text-slate-900 font-medium mt-2 flex items-center gap-2">
                  <Globe size={16} className="text-gray-400" />
                  {agent.country || 'N/A'}
                </p>
              </div>
              <div>
                <label className="text-xs font-bold text-gray-500 uppercase tracking-wide">Zip Code</label>
                <p className="text-slate-900 font-medium mt-2">{agent.zip_code || 'N/A'}</p>
              </div>
            </div>
          </div>

          {/* Statistics & Timeline */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="bg-gradient-to-br from-emerald-50 to-green-50 rounded-lg p-4 border border-emerald-100">
              <div className="flex items-center gap-2 mb-2">
                <Building2 size={16} className="text-emerald-600" />
                <label className="text-xs font-bold text-emerald-700 uppercase tracking-wide">Service Providers</label>
              </div>
              <p className="text-2xl font-bold text-emerald-900">{agent.service_providers_count || 0}</p>
            </div>
            <div className="bg-gradient-to-br from-blue-50 to-cyan-50 rounded-lg p-4 border border-blue-100">
              <div className="flex items-center gap-2 mb-2">
                <Calendar size={16} className="text-blue-600" />
                <label className="text-xs font-bold text-blue-700 uppercase tracking-wide">Created</label>
              </div>
              <p className="text-sm font-semibold text-blue-900">{formatDate(agent.created_at)}</p>
            </div>
            <div className="bg-gradient-to-br from-purple-50 to-pink-50 rounded-lg p-4 border border-purple-100">
              <div className="flex items-center gap-2 mb-2">
                <Calendar size={16} className="text-purple-600" />
                <label className="text-xs font-bold text-purple-700 uppercase tracking-wide">Last Updated</label>
              </div>
              <p className="text-sm font-semibold text-purple-900">{formatDate(agent.updated_at)}</p>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="border-t border-gray-100 px-8 py-4 bg-gray-50 rounded-b-2xl flex justify-end">
          <button
            onClick={onClose}
            className="px-6 py-3 bg-[#0f3460] text-white rounded-lg font-semibold hover:bg-[#0a2342] transition-all shadow-md hover:shadow-lg"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
};

export default ViewAgentModal;
