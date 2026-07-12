import React from 'react';

export default function ReportsPage() {
  return (
    <div>
      <h2 style={{ marginBottom: '1.5rem' }}>Audits & Ledger Statements</h2>
      <div style={{ backgroundColor: '#fff', padding: '2rem', borderRadius: '8px', border: '1px solid var(--border)' }}>
        <p style={{ color: 'var(--text-muted)' }}>Select dates below to compile and balance local ledger arrays into standardized physical or CSV records.</p>
        <button style={{ marginTop: '1.5rem', padding: '0.6rem 1.25rem', backgroundColor: 'var(--primary)', color: '#fff', border: 'none', borderRadius: '4px', fontWeight: 'bold', cursor: 'pointer' }}>
          Run Reconciliation Protocol
        </button>
      </div>
    </div>
  );
}