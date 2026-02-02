"use client"

import React, { useState } from 'react';
import { X, Send, Mail, User, AlertCircle, MessageSquare, Upload, FileText } from 'lucide-react';
import toast from 'react-hot-toast';

const SendCOAEmailModal = ({ request, onClose, onSend }) => {
    const [formData, setFormData] = useState({
        name: `${request?.first_name || ''} ${request?.last_name || ''}`.trim(),
        email: request?.email || '',
        pdfFile: null
    });
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [fileName, setFileName] = useState('');

    if (!request) return null;

    const MAX_FILE_SIZE = 50 * 1024 * 1024; // 50MB in bytes

    const handleFileChange = (e) => {
        const file = e.target.files[0];
        if (!file) return;

        // Validate file type
        if (file.type !== 'application/pdf') {
            toast.error('Please upload a PDF file only');
            e.target.value = '';
            return;
        }

        // Validate file size
        if (file.size > MAX_FILE_SIZE) {
            toast.error('File size must be less than 50MB');
            e.target.value = '';
            return;
        }

        setFormData(prev => ({ ...prev, pdfFile: file }));
        setFileName(file.name);
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        if (!formData.pdfFile) {
            toast.error('Please upload a PDF file');
            return;
        }

        setIsSubmitting(true);
        try {
            const submitData = new FormData();
            submitData.append('email', formData.email);
            submitData.append('name', formData.name);
            submitData.append('pdf_file', formData.pdfFile);

            await onSend(submitData);
            toast.success('COA email sent successfully');
            onClose();
        } catch (error) {
            toast.error(error?.response?.data?.message || 'Failed to send email');
        } finally {
            setIsSubmitting(false);
        }
    };

    return (
        <div className="fixed inset-0 z-[120] flex items-center justify-center p-4">
            <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" onClick={onClose} />
            <div className="relative bg-white rounded-md max-h-[90%] shadow-2xl w-full max-w-2xl overflow-hidden flex flex-col animate-scaleIn border border-slate-100">
                {/* Header */}
                <div className="bg-[#0a326a] text-white p-8">
                    <div className="flex items-center justify-between">
                        <div className="flex items-center gap-4">
                            <div className="w-12 h-12 bg-white/10 rounded-2xl flex items-center justify-center">
                                <MessageSquare className="text-white" size={24} />
                            </div>
                            <div>
                                <h2 className="text-xl font-bold tracking-tight uppercase tracking-tighter">Send COA Email</h2>
                                <p className="text-blue-100/60 text-[10px] font-bold uppercase tracking-widest mt-0.5">Request ID: #{request.id}</p>
                            </div>
                        </div>
                        <button onClick={onClose} className="p-2 hover:bg-white/10 rounded-full transition-colors text-white/60 hover:text-white">
                            <X size={20} />
                        </button>
                    </div>
                </div>

                {/* Form Body */}
                <form onSubmit={handleSubmit} className="flex-1 overflow-y-auto p-8 space-y-6">
                    {/* Recipient Info Card */}
                    <div className="bg-slate-50 border border-slate-100 rounded-2xl p-5 flex items-center justify-between">
                        <div className="flex items-center gap-3">
                            <div className="w-10 h-10 bg-white rounded-xl shadow-sm flex items-center justify-center text-[#0a326a]">
                                <User size={18} />
                            </div>
                            <div>
                                <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Recipient</p>
                                <p className="text-sm font-bold text-slate-700">{formData.name}</p>
                            </div>
                        </div>
                        <div className="text-right">
                            <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest text-right">Destination</p>
                            <p className="text-sm font-medium text-slate-500">{formData.email}</p>
                        </div>
                    </div>

                    {/* Request Details */}
                    <div className="bg-blue-50/50 border border-blue-100 rounded-2xl p-5 space-y-2">
                        <p className="text-[10px] font-bold text-blue-400 uppercase tracking-widest">Request Details</p>
                        <div className="grid grid-cols-2 gap-3 text-sm">
                            <div>
                                <span className="text-slate-500 font-medium">Product:</span>
                                <span className="ml-2 text-slate-700 font-semibold">{request.product_name}</span>
                            </div>
                            <div>
                                <span className="text-slate-500 font-medium">Batch No:</span>
                                <span className="ml-2 text-slate-700 font-semibold">{request.batch_no}</span>
                            </div>
                            <div className="col-span-2">
                                <span className="text-slate-500 font-medium">Expiration Date:</span>
                                <span className="ml-2 text-slate-700 font-semibold">{request.expiration_date}</span>
                            </div>
                        </div>
                    </div>

                    {/* PDF Upload */}
                    <div className="space-y-1.5">
                        <label className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] pl-1">
                            Upload COA PDF (Max 50MB)
                        </label>
                        <div className="relative">
                            <input
                                type="file"
                                accept=".pdf"
                                onChange={handleFileChange}
                                className="hidden"
                                id="pdf-upload"
                                required
                            />
                            <label
                                htmlFor="pdf-upload"
                                className="flex items-center justify-center gap-3 w-full bg-slate-50 border-2 border-dashed border-slate-200 rounded-xl py-8 cursor-pointer hover:bg-slate-100 hover:border-slate-300 transition-all"
                            >
                                {fileName ? (
                                    <div className="flex items-center gap-3">
                                        <FileText className="text-green-600" size={24} />
                                        <div className="text-left">
                                            <p className="text-sm font-bold text-slate-700">{fileName}</p>
                                            <p className="text-xs text-slate-500">Click to change file</p>
                                        </div>
                                    </div>
                                ) : (
                                    <div className="flex flex-col items-center gap-2">
                                        <Upload className="text-slate-400" size={32} />
                                        <p className="text-sm font-bold text-slate-600">Click to upload PDF</p>
                                        <p className="text-xs text-slate-400">Maximum file size: 50MB</p>
                                    </div>
                                )}
                            </label>
                        </div>
                    </div>

                    <div className="flex items-start gap-3 bg-amber-50 rounded-xl p-4 border border-amber-100/50">
                        <AlertCircle size={18} className="text-amber-600 flex-shrink-0 mt-0.5" />
                        <p className="text-xs text-amber-800 font-medium leading-tight">
                            This email with the attached COA PDF will be sent directly to the customer's email address. Please ensure the PDF is correct.
                        </p>
                    </div>
                </form>

                {/* Actions */}
                <div className="p-8 border-t bg-slate-50 flex items-center justify-between">
                    <button
                        type="button"
                        onClick={onClose}
                        className="px-6 py-2.5 text-xs font-bold text-slate-400 hover:text-slate-600 transition-colors uppercase tracking-widest"
                    >
                        Cancel
                    </button>
                    <button
                        type="submit"
                        onClick={handleSubmit}
                        disabled={isSubmitting || !formData.pdfFile}
                        className="flex items-center gap-3 px-10 py-3.5 bg-[#0a326a] text-white rounded-2xl text-[11px] font-black uppercase tracking-[0.15em] transition-all shadow-xl hover:shadow-2xl hover:bg-[#07254d] active:scale-95 disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                        {isSubmitting ? "Sending..." : "Send Email"}
                        <Send size={16} />
                    </button>
                </div>
            </div>
        </div>
    );
};

export default SendCOAEmailModal;
