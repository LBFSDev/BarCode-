import React from 'react';
import { formatCurrency } from '@/utils/formatCurrency';

export default function ProductGrid({ catalog, onSelectProduct }) {
  return (
    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(160px, 1fr))', gap: '1rem' }}>
      {catalog.map(product => (
        <div
          key={product.id}
          onClick={() => onSelectProduct(product)}
          style={{ backgroundColor: '#fff', padding: '1rem', borderRadius: '8px', border: '1px solid var(--border)', cursor: 'pointer' }}
        >
          <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>{product.sku}</div>
          <div style={{ fontWeight: 600, fontSize: '0.9rem', margin: '0.25rem 0' }}>{product.name}</div>
          <div style={{ color: 'var(--primary)', fontWeight: 'bold' }}>{formatCurrency(product.price)}</div>
        </div>
      ))}
    </div>
  );
}