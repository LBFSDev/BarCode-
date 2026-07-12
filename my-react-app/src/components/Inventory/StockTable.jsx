import React from 'react';
import { formatCurrency } from '@/utils/formatCurrency';

export default function StockTable({ items, onUpdateStockDirect }) {
  return (
    <div style={{ backgroundColor: '#fff', border: '1px solid var(--border)', borderRadius: '8px', overflow: 'hidden' }}>
      <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '0.9rem' }}>
        <thead style={{ backgroundColor: 'var(--bg-main)' }}>
          <tr style={{ textAlign: 'left', borderBottom: '1px solid var(--border)' }}>
            <th style={{ padding: '1rem' }}>SKU Matrix</th>
            <th style={{ padding: '1rem' }}>System Nomenclature</th>
            <th style={{ padding: '1rem' }}>Unit Valuation</th>
            <th style={{ padding: '1rem' }}>On Hand Balance</th>
            <th style={{ padding: '1rem', textAlign: 'right' }}>Inline Adjustments</th>
          </tr>
        </thead>
        <tbody>
          {items.map(item => (
            <tr key={item.id} style={{ borderBottom: '1px solid var(--border)' }}>
              <td style={{ padding: '1rem', fontFamily: 'monospace' }}>{item.sku}</td>
              <td style={{ padding: '1rem', fontWeight: 500 }}>{item.name}</td>
              <td style={{ padding: '1rem' }}>{formatCurrency(item.price)}</td>
              <td style={{ padding: '1rem', fontWeight: 600 }}>{item.stock} units</td>
              <td style={{ padding: '1rem', textAlign: 'right' }}>
                <button onClick={() => onUpdateStockDirect(item.id, item.stock + 1)} style={{ padding: '0.2rem 0.5rem', marginRight: '0.25rem' }}>+</button>
                <button onClick={() => onUpdateStockDirect(item.id, item.stock - 1)} style={{ padding: '0.2rem 0.5rem' }}>-</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}