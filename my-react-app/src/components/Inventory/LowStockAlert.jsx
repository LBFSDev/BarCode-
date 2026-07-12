import React from 'react';

export default function LowStockAlert({ items }) {
  const breachedItems = items.filter(item => item.stock <= 5);

  if (breachedItems.length === 0) return null;

  return (
    <div style={{ backgroundColor: '#fef2f2', border: '1px solid #fee2e2', borderRadius: '8px', padding: '1rem', marginBottom: '1.5rem', color: '#991b1b' }}>
      <h4 style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.25rem', fontSize: '0.95rem' }}>🛑 Depleted Stock Alert Critical Threshold Breach</h4>
      <p style={{ fontSize: '0.85rem' }}>{breachedItems.length} catalog profiles require manual purchase order execution cycles immediately.</p>
    </div>
  );
}