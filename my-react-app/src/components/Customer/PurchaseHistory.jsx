import React from 'react';
import { formatCurrency } from '@/utils/formatCurrency';

export default function PurchaseHistory({ customerId }) {
  // Mock relational transaction items tied to specific entities
  const mockHistories = {
    'c-01': [
      { id: 'TX-901', date: '2026-06-12', total: 169.49, state: 'Settled' },
      { id: 'TX-788', date: '2026-05-30', total: 29.99, state: 'Settled' }
    ],
    'c-02': [
      { id: 'TX-411', date: '2026-07-02', total: 399.99, state: 'Settled' }
    ]
  };

  const currentRecords = mockHistories[customerId] || [];

  return (
    <div style={{ backgroundColor: '#fff', border: '1px solid var(--border)', borderRadius: '8px', padding: '1.5rem' }}>
      <h4 style={{ marginBottom: '1rem', fontSize: '0.95rem' }}>Historical Operations Ledger</h4>
      {currentRecords.length === 0 ? (
        <p style={{ color: 'var(--text-muted)', fontSize: '0.85rem' }}>No historical transactions archived for this target context.</p>
      ) : (
        <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '0.9rem' }}>
          <thead>
            <tr style={{ textalign: 'left', borderBottom: '1px solid var(--border)', color: 'var(--text-muted)' }}>
              <th style={{ paddingBottom: '0.5rem', textAlign: 'left' }}>TX Reference</th>
              <th style={{ paddingBottom: '0.5rem', textAlign: 'left' }}>Processing Timestamp</th>
              <th style={{ paddingBottom: '0.5rem', textAlign: 'right' }}>Gross Captured</th>
            </tr>
          </thead>
          <tbody>
            {currentRecords.map(tx => (
              <tr key={tx.id} style={{ borderBottom: '1px solid #f1f5f9' }}>
                <td style={{ padding: '0.5rem 0', fontFamily: 'monospace' }}>{tx.id}</td>
                <td>{tx.date}</td>
                <td style={{ textAlign: 'right', fontWeight: 600 }}>{formatCurrency(tx.total)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}