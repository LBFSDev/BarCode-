import React from 'react';
import { formatCurrency } from '@/utils/formatCurrency';

export default function SalesChart({ salesData }) {
  return (
    <div style={{ backgroundColor: '#fff', padding: '1.5rem', borderRadius: '8px', border: '1px solid var(--border)', marginBottom: '2rem' }}>
      <h3 style={{ fontSize: '1rem', color: 'var(--text-dark)', marginBottom: '1rem' }}>Weekly Net Inflow Trend</h3>
      <div style={{ display: 'flex', alignItems: 'flex-end', gap: '2rem', height: '160px', padding: '1rem 0' }}>
        {salesData.map((day) => {
          const heightPercentage = Math.min((day.amount / 6000) * 100, 100);
          return (
            <div key={day.date} style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '0.5rem' }}>
              <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>{formatCurrency(day.amount)}</span>
              <div style={{ width: '100%', height: `${heightPercentage}px`, backgroundColor: 'var(--primary)', borderRadius: '4px 4px 0 0' }} />
              <span style={{ fontWeight: 600, fontSize: '0.85rem' }}>{day.date}</span>
            </div>
          );
        })}
      </div>
    </div>
  );
}