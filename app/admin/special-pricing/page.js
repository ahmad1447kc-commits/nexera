/**
 * Special Pricing Requests Page
 * Admin page for managing special pricing requests
 */

'use client';

import React from 'react';
import SpecialPricingManagement from '@/admin/components/special-pricing/SpecialPricingManagement';

export default function SpecialPricingPage() {
  return (
    <div className="p-6">
      <SpecialPricingManagement />
    </div>
  );
}
