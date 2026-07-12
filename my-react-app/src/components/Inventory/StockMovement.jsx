import React from 'react';

export default function StockMovement() {
  const mockMovements = [
    { id: 'm-1', sku: '880192', type: 'INBOUND PO', qty: '+50', time: '10 mins ago' },
    { id: 'm-2', sku: '880341', type: 'REGISTER AX', qty: '-1', time: '1 hour ago' }
  ];

  return (
    <div style={{ backgroundColor: '#fff', border: '1px solid var(--border)', borderRadius: '8px', padding: '1.25rem' }}>
      <h3 style={{ fontSize: '0.95rem', marginBottom: '1rem' }}>Realtime Audit Inflow/Outflow Logs</h3>
      <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
        {mockMovements.map(log => (
          <div key={log.id} style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.85rem', borderBottom: '1px solid #f8fafc', paddingBottom: '0.5rem' }}>
            <div>
              <span style={{ fontFamily: 'monospace', fontWeight: 600, marginRight: '0.5rem' }}>{log.sku}</span>
              <span style={{ fontSize: '0.75rem', backgroundColor: log.qty.startsWith('+') ? '#d1fae5' : '#fee2e2', padding: '0.15rem 0.3rem', borderRadius: '4px' }}>{log.type}</span>
            </div>
            <div style={{ textAlign: 'right' }}>
              <strong style={{ color: log.qty.startsWith('+') ? 'var(--success)' : 'var(--danger)' }}>{log.qty}</strong>
              <div style={{ fontSize: '0.7rem', color: 'var(--text-muted)' }}>{log.time}</div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}