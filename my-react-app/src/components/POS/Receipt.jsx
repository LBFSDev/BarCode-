import React from 'react';
import { formatCurrency } from '@/utils/formatCurrency';

export default function Receipt({ activeCartItems, aggregateTotal }) {
  return (
    <div style={{ fontFamily: 'monospace', backgroundColor: '#fcfcfc', border: '1px dashed #cbd5e1', padding: '1rem', marginTop: '1rem', fontSize: '0.8rem' }}>
      <div style={{ textAlign: 'center', marginBottom: '0.5rem', fontWeight: 'bold' }}>*** PURCHASE RECEIPT SUMMARY ***</div>
      <div style={{ marginBottom: '0.5rem' }}>Date Stamp: {new Date().toISOString().slice(0, 10)}</div>
      <div style={{ borderBottom: '1px dashed #cbd5e1', paddingBottom: '0.25rem' }}></div>
      {activeCartItems.map(item => (
        <div key={item.id} style={{ display: 'flex', justifyContent: 'space-between', margin: '0.25rem 0' }}>
          <span>{item.name} x{item.quantity}</span>
          <span>{formatCurrency(item.price * item.quantity)}</span>
        </div>
      ))}
      <div style={{ borderTop: '1px dashed #cbd5e1', marginTop: '0.5rem', paddingTop: '0.5rem', display: 'flex', justifyContent: 'space-between', fontWeight: 'bold' }}>
        <span>AGGREGATE PAYABLE:</span>
        <span>{formatCurrency(aggregateTotal)}</span>
      </div>
    </div>
  );
}