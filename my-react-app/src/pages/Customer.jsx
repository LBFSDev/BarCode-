import React, { useState } from 'react';
import CustomerList from '@/components/customer/CustomerList';
import CustomerProfile from '@/components/customer/CustomerProfile';
import PurchaseHistory from '@/components/customer/PurchaseHistory';

export default function CustomerPage() {
  const [activeCustomerId, setActiveCustomerId] = useState(null);
  
  const mockCustomers = [
    { id: 'c-01', name: 'Eleanor Vance', email: 'eleanor@domain.com', phone: '555-0192', tier: 'VIP Gold' },
    { id: 'c-02', name: 'Marcus Brody', email: 'mbrody@museum.org', phone: '555-0341', tier: 'Standard' }
  ];

  const currentProfile = mockCustomers.find(c => c.id === activeCustomerId);

  return (
    <div>
      <h2 style={{ marginBottom: '1.5rem' }}>Customer Relationship Console (CRM)</h2>
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 2fr', gap: '2rem' }}>
        <CustomerList 
          customers={mockCustomers} 
          onSelectCustomer={setActiveCustomerId} 
          activeCustomerId={activeCustomerId} 
        />
        <div>
          <CustomerProfile customer={currentProfile} />
          {activeCustomerId && <PurchaseHistory customerId={activeCustomerId} />}
        </div>
      </div>
    </div>
  );
}