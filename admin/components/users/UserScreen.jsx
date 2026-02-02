"use client"

import React, { useState } from 'react';
import { AGENTS_DATA } from '../../constants';
import { TabGroup, DataTable, ToggleSwitch } from '../reusable';
import toast from 'react-hot-toast';

const UserScreen = () => {
  const [activeTab, setActiveTab] = useState('agents');

  const tabs = [
    { id: 'agents', label: 'Sale Agents' },
    { id: 'providers', label: 'Service Providers' },
  ];

  // Table columns for agents
  const columns = [
    {
      key: 'id',
      label: 'No.',
      render: (row) => (
        <span className="text-sm font-medium text-slate-700">{row.id}</span>
      ),
    },
    {
      key: 'name',
      label: 'Agent Name',
      render: (row) => (
        <div>
          <p className="text-sm font-bold text-slate-900">{row.name}</p>
          <p className="text-xs text-slate-400">{row.email}</p>
        </div>
      ),
    },
    {
      key: 'phone',
      label: 'Phone Number',
      render: (row) => (
        <span className="text-sm text-slate-600">{row.phone}</span>
      ),
    },
    {
      key: 'orders',
      label: 'Orders',
      render: (row) => (
        <span className="text-sm text-slate-600 font-medium">{row.orders}</span>
      ),
    },
    {
      key: 'providers',
      label: 'Associated Providers',
      render: (row) => (
        <span className="text-sm text-slate-600 font-medium">{row.providers}</span>
      ),
    },
    {
      key: 'createdOn',
      label: 'Created on',
      render: (row) => (
        <div className="text-xs text-slate-500 font-medium whitespace-pre-line">
          {row.createdOn.replace(' ', '\n')}
        </div>
      ),
    },
    {
      key: 'isApproved',
      label: 'Approval Status',
      render: (row) => {
        const statusConfig = {
          approved: {
            bg: 'bg-emerald-50',
            text: 'text-emerald-600',
            border: 'border-emerald-100',
            label: 'Approved',
          },
          pending: {
            bg: 'bg-amber-50',
            text: 'text-amber-600',
            border: 'border-amber-100',
            label: 'Pending',
          },
          disapproved: {
            bg: 'bg-red-50',
            text: 'text-red-600',
            border: 'border-red-100',
            label: 'Disapproved',
          },
        };

        const status = statusConfig[row.isApproved] || statusConfig.pending;

        return (
          <div className={`inline-flex items-center gap-2 px-3 py-1 rounded-full border text-[11px] font-bold ${status.bg} ${status.text} ${status.border}`}>
            {status.label}
          </div>
        );
      },
    },
    {
      key: 'status',
      label: 'Status',
      render: (row) => (
        <ToggleSwitch
          checked={row.status}
          onChange={(checked) => {
            toast.success(`User status ${checked ? 'activated' : 'deactivated'}`);
          }}
        />
      ),
    },
  ];

  const handleApprove = (row) => {
    toast.success(`${row.name} approved successfully!`);
  };

  const handleDisapprove = (row) => {
    toast.error(`${row.name} disapproved`);
  };

  const handleView = (row) => {
    toast.success(`Viewing ${row.name}`);
  };

  const handleEdit = (row) => {
    toast.success(`Editing ${row.name}`);
  };

  const handleDelete = (row) => {
    toast.error(`Deleting ${row.name}`);
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-6">
        {/* Heading & Tabs */}
        <div>
          <h2 className="text-xl font-bold text-slate-800 mb-6">
            {activeTab === 'agents' ? 'Sale Agents List' : 'Service Providers List'}
          </h2>
          <TabGroup tabs={tabs} activeTab={activeTab} onChange={setActiveTab} />
        </div>

        {/* Total Stat Card */}
        <div className="w-full max-w-[320px]">
          <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
            <h4 className="text-sm font-bold text-slate-800">
              {activeTab === 'agents' ? 'Total Sales Agents' : 'Total Service Providers'}
            </h4>
            <p className="text-xs text-slate-400 mt-0.5">Till this day</p>
            <div className="flex items-baseline gap-3 mt-4">
              <span className="text-4xl font-bold text-slate-900">128</span>
              <div className="flex items-center gap-1.5">
                <span className="text-xs font-semibold text-slate-500">
                  {activeTab === 'agents' ? 'sales agents' : 'providers'}
                </span>
                <span className="text-xs font-bold text-teal-500">↑ 14.4%</span>
              </div>
            </div>
            <p className="text-xs text-slate-400 font-medium mt-3">
              Previous 7days <span className="text-blue-600">(56)</span>
            </p>
          </div>
        </div>

        {/* Data Table with Approve/Disapprove */}
        <DataTable
          columns={columns}
          data={AGENTS_DATA}
          title={`${activeTab === 'agents' ? 'Sales Agents' : 'Service Providers'} Listing`}
          showCheckbox={true}
          showActions={true}
          showApproval={true}
          onApprove={handleApprove}
          onDisapprove={handleDisapprove}
          onView={handleView}
          onEdit={handleEdit}
          onDelete={handleDelete}
          itemsPerPage={10}
        />
      </div>
    </div>
  );
};

export default UserScreen;
