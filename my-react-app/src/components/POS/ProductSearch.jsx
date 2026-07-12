import React from 'react';

export default function ProductSearch({ searchTerm, onSearchChange }) {
  return (
    <div style={{ marginBottom: '1rem' }}>
      <input
        type="text"
        placeholder="Filter item nomenclature or SKU attributes live..."
        value={searchTerm}
        onChange={(e) => onSearchChange(e.target.value)}
        style={{ width: '100%', padding: '0.6rem 1rem', border: '1px solid var(--border)', borderRadius: '6px' }}
      />
    </div>
  );
}