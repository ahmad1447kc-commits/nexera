"use client"

import React from 'react';
import { X, CheckCircle2, XCircle } from 'lucide-react';

const ConfirmApprovalModal = ({ isOpen, onClose, onConfirm, agentName, actionType, isProcessing }) => {
  if (!isOpen) return null;

  const isApprove = actionType === 'approve';

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center">
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-black/50 backdrop-blur-sm"
        onClick={onClose}
      />

      {/* Modal */}
      <div className="relative bg-white rounded-2xl shadow-2xl max-w-md w-full mx-4 p-6 z-10">
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 text-gray-400 hover:text-gray-600 transition-colors"
        >
          <X size={20} />
        </button>

        {/* Icon */}
        <div className="flex justify-center mb-4">
          <div className={`${isApprove ? 'bg-emerald-100' : 'bg-red-100'} rounded-full p-3`}>
            {isApprove ? (
              <CheckCircle2 className="text-emerald-600" size={32} />
            ) : (
              <XCircle className="text-red-600" size={32} />
            )}
          </div>
        </div>

        {/* Title */}
        <h2 className="text-xl font-bold text-center text-gray-900 mb-2">
          {isApprove ? 'Approve ' : 'Disapprove '}
        </h2>

        {/* Message */}
        <p className="text-center text-gray-600 mb-6">
          Are you sure you want to {isApprove ? 'approve' : 'disapprove'}{' '}
          <span className="font-semibold text-gray-900">"{agentName}"</span>?
        </p>

        {/* Info Box */}
        <div className={`${isApprove ? 'bg-emerald-50 border-emerald-100' : 'bg-red-50 border-red-100'} border rounded-lg p-3 mb-6`}>
          <p className={`text-sm ${isApprove ? 'text-emerald-800' : 'text-red-800'}`}>
            {isApprove
              ? 'This person will be marked as approved and their status will be set to active.'
              : 'This person will be marked as disapproved and their status will be set to inactive.'}
          </p>
        </div>

        {/* Actions */}
        <div className="flex gap-3">
          <button
            onClick={onClose}
            disabled={isProcessing}
            className="flex-1 px-4 py-3 bg-gray-100 text-gray-700 rounded-lg font-semibold hover:bg-gray-200 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
          >
            Cancel
          </button>
          <button
            onClick={onConfirm}
            disabled={isProcessing}
            className={`flex-1 px-4 py-3 text-white rounded-lg font-semibold transition-colors disabled:opacity-50 disabled:cursor-not-allowed ${
              isApprove
                ? 'bg-emerald-600 hover:bg-emerald-700'
                : 'bg-red-600 hover:bg-red-700'
            }`}
          >
            {isProcessing ? 'Processing...' : isApprove ? 'Approve' : 'Disapprove'}
          </button>
        </div>
      </div>
    </div>
  );
};

export default ConfirmApprovalModal;
