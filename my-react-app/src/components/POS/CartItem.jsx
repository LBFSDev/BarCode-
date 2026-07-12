import React from 'react';
import { formatCurrency } from '@/utils/formatCurrency';

export default function CartItem({ item, onQtyModifier, onRemove }) {
  return (
    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '0.5rem 0', borderBottom: '1px solid #f1f5f9' }}>
      <div>
        <div style={{ fontSize: '0.85rem', fontWeight: 600 }}>{item.name}</div>
        <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>{formatCurrency(item.price)}</div>
      </div>
      <div style={{ display: 'flex', alignItems: 'center', gap: '0.25rem' }}>
        <input
          type="number"
          value={item.quantity}
          onChange={(e) => onQtyModifier(item.id, parseInt(e.target.value) || 0)}
          style={{ width: '45px', textAlign: 'center' }}
        />
        <button onClick={() => onRemove(item.id)} style={{ color: 'var(--danger)', border: 'none', background: 'none', cursor: 'pointer' }}>×</button>
      </div>
    </div>
  );
}