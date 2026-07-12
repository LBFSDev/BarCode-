import React from 'react';

export default function CustomerProfile({ customer }) {
  if (!customer) {
    return (
      <div style={{ backgroundColor: '#fff', border: '1px solid var(--border)', borderRadius: '8px', padding: '2rem', textAlign: 'center', color: 'var(--text-muted)' }}>
        Select a profile entity target to display metadata views.
      </div>
    );
  }

  return (
    <div style={{ backgroundColor: '#fff', border: '1px solid var(--border)', borderRadius: '8px', padding: '1.5rem', marginBottom: '1.5rem' }}>
      <div style={{ display: 'flex', justifyContent: 'between', alignItems: 'center', borderBottom: '1px solid var(--border)', paddingBottom: '0.75rem', marginBottom: '1rem' }}>
        <h3 style={{ fontSize: '1.1rem' }}>{customer.name}</h3>
        <span style={{ backgroundColor: 'var(--text-dark)', color: '#fff', fontSize: '0.75rem', padding: '0.25rem 0.5rem', borderRadius: '4px', fontWeight: 'bold' }}>{customer.tier}</span>
      </div>
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem', fontSize: '0.9rem' }}>
        <div>
          <span style={{ color: 'var(--text-muted)', display: 'block', fontSize: '0.75rem' }}>EMAIL ADDRESS</span>
          <strong>{customer.email}</strong>
        </div>
        <div>
          <span style={{ color: 'var(--text-muted)', display: 'block', fontSize: '0.75rem' }}>TELEPHONE COMMS</span>
          <strong>{customer.phone}</strong>
        </div>
      </div>
    </div>
  );
}