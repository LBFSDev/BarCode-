import React from 'react';

export default function LowStockWidget({ products }) {
  const lowStockItems = products.filter(p => p.stock <= 5);

  return (
    <div style={{ backgroundColor: '#fff', padding: '1.5rem', borderRadius: '8px', border: '1px solid var(--border)' }}>
      <h3 style={{ fontSize: '1rem', color: 'var(--danger)', marginBottom: '1rem' }}>⚠️ Stock Replenishment Alerts</h3>
      <table style={{ width: '100%', borderCollapse: 'collapse' }}>
        <thead>
          <tr style={{ textAlign: 'left', borderBottom: '2px solid var(--border)', color: 'var(--text-muted)', fontSize: '0.85rem' }}>
            <th style={{ paddingBottom: '0.5rem' }}>Product SKU</th>
            <th style={{ paddingBottom: '0.5rem' }}>Description</th>
            <th style={{ paddingBottom: '0.5rem', textAlign: 'right' }}>Current Balance</th>
          </tr>
        </thead>
        <tbody>
          {lowStockItems.map(item => (
            <tr key={item.id} style={{ borderBottom: '1px solid var(--border)', fontSize: '0.9rem' }}>
              <td style={{ padding: '0.75rem 0', fontFamily: 'monospace' }}>{item.sku}</td>
              <td>{item.name}</td>
              <td style={{ textAlign: 'right', fontWeight: 'bold', color: 'var(--danger)' }}>{item.stock} left</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}