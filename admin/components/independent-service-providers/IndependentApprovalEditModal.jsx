"use client"
//admin // indpendent-service-providers
import React, { useState } from 'react';
import { X, CheckCircle2, AlertCircle } from 'lucide-react';
import { approveIndependentServiceProvider, updateIndependentServiceProvider } from '@/lib/api/independentServiceProviderApi';
import toast from 'react-hot-toast';

const IndependentApprovalEditModal = ({ provider, onClose, onSuccess }) => {
  const [isSubmitting, setIsSubmitting] = useState(false);

  if (!provider) return null;

  const handleApprove = async () => {
    setIsSubmitting(true);
    try {
      await approveIndependentServiceProvider(provider.id, true);
      // Explicitly set status to active upon approval
      await updateIndependentServiceProvider(provider.id, { status: 'active' });

      toast.success('Service Provider approved successfully!');
      onSuccess();
      onClose();
    } catch (error) {
      toast.error(error.message || 'Failed to approve Service Provider');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="fixed inset-0 z-[110] flex items-center justify-center p-4">
      <div className="fixed inset-0 bg-black/50 backdrop-blur-sm" onClick={onClose} />

      <div className="relative bg-white rounded-2xl shadow-2xl max-w-md w-full z-10 overflow-hidden">
        <div className="bg-emerald-50 border-b border-emerald-100 px-6 py-4">
          <div className="flex items-center justify-between">
            <h2 className="text-xl font-bold text-emerald-900">Re-evaluate Provider</h2>
            <button onClick={onClose} className="text-emerald-400 hover:text-emerald-600 transition-colors">
              <X size={22} />
            </button>
          </div>
        </div>

        <div className="p-6 space-y-6">
          <div className="flex items-start gap-4">
            <div className="p-3 bg-amber-50 rounded-full text-amber-600">
              <AlertCircle size={24} />
            </div>
            <div>
              <h4 className="text-sm font-bold text-slate-900 uppercase tracking-tight">Review Application</h4>
              <p className="text-sm text-slate-600 mt-1">
                You are reviewing the application for <span className="font-bold">{provider.first_name} {provider.last_name}</span>.
                Approving will grant them access to the platform.
              </p>
            </div>
          </div>

          <div className="flex gap-3">
            <button
              onClick={onClose}
              disabled={isSubmitting}
              className="flex-1 px-4 py-2.5 border border-slate-200 text-slate-600 rounded-xl font-semibold hover:bg-slate-50 transition-colors disabled:opacity-50"
            >
              Cancel
            </button>
            <button
              onClick={handleApprove}
              disabled={isSubmitting}
              className="flex-1 px-4 py-2.5 bg-emerald-600 text-white rounded-xl font-semibold hover:bg-emerald-700 transition-colors shadow-lg shadow-emerald-600/20 disabled:opacity-50 flex items-center justify-center gap-2"
            >
              <CheckCircle2 size={18} />
              {isSubmitting ? 'Approving...' : 'Approve Now'}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default IndependentApprovalEditModal;
