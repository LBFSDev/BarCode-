// Append this component directly into your src/components/dashboard/ folder framework.
import React from 'react';

export function RecentActivity() {
  const activities = [
    { id: 1, text: 'Z-Report batch closed out via Register Terminal 02', time: '14 mins ago' },
    { id: 2, text: 'Stock reallocation sync: +50 units of Wireless Ergonomic Mouse received', time: '44 mins ago' }
  ];

  return (
    <div style={{ backgroundColor: '#fff', border: '1px solid var(--border)', borderRadius: '8px', padding: '1.5rem', marginTop: '1.5rem' }}>
      <h3 style={{ fontSize: '1rem', marginBottom: '1rem' }}>System Infrastructure Log Trace</h3>
      <ul style={{ listStyle: 'none', fontSize: '0.9rem', display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
        {activities.map(act => (
          <li key={act.id} style={{ borderBottom: '1px solid #f1f5f9', paddingBottom: '0.5rem', display: 'flex', justifyContent: 'space-between' }}>
            <span style={{ color: 'var(--text-dark)' }}>{act.text}</span>
            <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>{act.time}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}