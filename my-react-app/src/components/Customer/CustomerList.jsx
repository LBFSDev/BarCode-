import React from 'react';

export default function CustomerList({ customers, onSelectCustomer, activeCustomerId }) {
  return (
    <div style={{ backgroundColor: '#fff', border: '1px solid var(--border)', borderRadius: '8px', padding: '1rem' }}>
      <h3 style={{ marginBottom: '1rem', fontSize: '1rem' }}>CRM Registry Allocation</h3>
      <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
        {customers.map(customer => (
          <div
            key={customer.id}
            onClick={() => onSelectCustomer(customer.id)}
            style={{
              padding: '0.75rem',
              borderRadius: '6px',
              border: `1px solid ${activeCustomerId === customer.id ? 'var(--primary)' : 'var(--border)'}`,
              backgroundColor: activeCustomerId === customer.id ? '#eff6ff' : 'transparent',
              cursor: 'pointer'
            }}
          >
            <div style={{ fontWeight: 600, fontSize: '0.9rem' }}>{customer.name}</div>
            <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>{customer.tier}</div>
          </div>
        ))}
      </div>
    </div>
  );
}