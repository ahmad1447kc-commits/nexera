"use client";

import React from "react";
import { X, User, Mail, Phone, MapPin, Hash, Briefcase, Calendar, ShieldCheck, Building2 } from "lucide-react";

const ViewServiceProviderModal = ({ provider, onClose }) => {
  if (!provider) return null;

  const DetailItem = ({ icon: Icon, label, value }) => (
    <div className="flex items-start gap-3 p-3 bg-slate-50 rounded-xl">
      <div className="mt-0.5 text-slate-400">
        <Icon size={18} />
      </div>
      <div>
        <p className="text-xs font-semibold text-slate-400 uppercase tracking-wider">{label}</p>
        <p className="text-sm font-medium text-slate-700">{value || "N/A"}</p>
      </div>
    </div>
  );

  // Determine which NPI field to show based on npi_type
  const getNPIDisplay = () => {
    if (provider.npi_type === "Individual Provider" && provider.personal_npin) {
      return <DetailItem icon={ShieldCheck} label="Individual NPI" value={provider.personal_npin} />;
    } else if (provider.npi_type === "Organization/Group" && provider.npin) {
      return <DetailItem icon={ShieldCheck} label="Group NPI" value={provider.npin} />;
    }
    return null;
  };

  return (
    <div className="fixed inset-0 z-[110] flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-black/50 backdrop-blur-sm" onClick={onClose} />
      <div className="relative bg-white rounded-2xl shadow-2xl w-full max-w-2xl max-h-[90vh] overflow-hidden flex flex-col">
        <div className="flex items-center justify-between p-6 border-b">
          <h2 className="text-xl font-bold text-slate-900">Service Provider Details</h2>
          <button onClick={onClose} className="p-2 hover:bg-slate-100 rounded-full transition-colors">
            <X size={20} />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-6 space-y-6">
          {/* Personal Information */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <DetailItem icon={User} label="Full Name" value={`${provider.first_name} ${provider.last_name}`} />
            <DetailItem icon={Mail} label="Email Address" value={provider.email} />
            <DetailItem icon={Phone} label="Phone Number" value={provider.phone} />
          </div>

          {/* Professional Details */}
          <div className="space-y-3">
            <h3 className="text-sm font-bold text-slate-900 border-l-4 border-blue-500 pl-3">Professional Details</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <DetailItem icon={User} label="Provider Name" value={provider.provider_name} />
              <DetailItem icon={Building2} label="Clinic/Practice Name" value={provider.group} />
              <DetailItem icon={ShieldCheck} label="NPI Type" value={provider.npi_type} />
              {getNPIDisplay()}
              <DetailItem icon={Hash} label="EIN (Tax ID)" value={provider.ein} />
            </div>
          </div>

          {/* Location */}
          <div className="space-y-3">
            <h3 className="text-sm font-bold text-slate-900 border-l-4 border-emerald-500 pl-3">Location</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <DetailItem icon={MapPin} label="Street Address" value={provider.street} />
              <DetailItem icon={MapPin} label="City" value={provider.city} />
              <DetailItem icon={MapPin} label="State" value={provider.state} />
              <DetailItem icon={MapPin} label="Zip Code" value={provider.zip_code} />
            </div>
          </div>
        </div>

        <div className="p-6 border-t bg-slate-50 flex justify-end">
          <button onClick={onClose} className="px-6 py-2 bg-slate-800 text-white rounded-lg text-sm font-semibold hover:bg-slate-900 transition-colors">
            Close
          </button>
        </div>
      </div>
    </div>
  );
};

export default ViewServiceProviderModal;
