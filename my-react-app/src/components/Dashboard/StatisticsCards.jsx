import React from 'react';
import { formatCurrency } from '@/utils/formatCurrency';

export default function StatisticsCards({ metrics }) {
  const cardStyle = { backgroundColor: '#fff', padding: '1.5rem', borderRadius: '8px', border: '1px solid var(--border)', flex: 1 };

  return (
    <div style={{ display: 'flex', gap: '1.5rem', marginBottom: '2rem' }}>
      <div style={cardStyle}>
        <div style={{ color: 'var(--text-muted)', fontSize: '0.85rem', fontWeight: 600 }}>GROSS SALES</div>
        <div style={{ fontSize: '1.75rem', fontWeight: 'bold', marginTop: '0.5rem' }}>{formatCurrency(metrics?.grossSales)}</div>
      </div>
      <div style={cardStyle}>
        <div style={{ color: 'var(--text-muted)', fontSize: '0.85rem', fontWeight: 600 }}>TRANSACTION VOLUME</div>
        <div style={{ fontSize: '1.75rem', fontWeight: 'bold', marginTop: '0.5rem' }}>{metrics?.transactionsCount} orders</div>
      </div>
      <div style={cardStyle}>
        <div style={{ color: 'var(--text-muted)', fontSize: '0.85rem', fontWeight: 600 }}>AVERAGE TRANSACTION VALUE</div>
        <div style={{ fontSize: '1.75rem', fontWeight: 'bold', marginTop: '0.5rem' }}>{formatCurrency(metrics?.averageOrderValue)}</div>
      </div>
    </div>
  );
}