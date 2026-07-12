import React from 'react';

export default function ProductTable({ products, onEdit, onDelete }) {
  return (
    <div style={{ overflowX: 'auto', width: '100%', background: '#fff', borderRadius: '8px', boxShadow: '0 2px 4px rgba(0,0,0,0.05)' ,height:"300px"}}>
      <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left' }}>
        <thead>
          <tr style={{ background: '#f5f5f7', borderBottom: '2px solid #e0e0e0' }}>
            <th style={{ padding: '1rem' }}>SKU / Barcode</th>
            <th style={{ padding: '1rem' }}>Product Name</th>
            <th style={{ padding: '1rem' }}>Category</th>
            <th style={{ padding: '1rem' }}>Price</th>
            <th style={{ padding: '1rem' }}>Stock Level</th>
            <th style={{ padding: '1rem', textAlign: 'right' }}>Actions</th>
          </tr>
        </thead>
        <tbody>
          {products.length === 0 ? (
            <tr>
              <td colSpan="6" style={{ padding: '2rem', textAlign: 'center', color: '#888' }}>No products found in the database layer.</td>
            </tr>
          ) : (
            products.map((product) => (
              <tr key={product.id} style={{ borderBottom: '1px solid #e0e0e0' }}>
                <td style={{ padding: '1rem' }}><code>{product.barcode || product.id}</code></td>
                <td style={{ padding: '1rem', fontWeight: '500' }}>{product.name}</td>
                <td style={{ padding: '1rem' }}><span className="filter-chip" style={{ fontSize: '0.8rem' }}>{product.category}</span></td>
                <td style={{ padding: '1rem' }}>${Number(product.price).toFixed(2)}</td>
                <td style={{ padding: '1rem' }}>
                  <span style={{ color: product.stock <= 5 ? 'red' : 'inherit', fontWeight: product.stock <= 5 ? 'bold' : 'normal' }}>
                    {product.stock} pcs
                  </span>
                </td>
                <td style={{ padding: '1rem', textAlign: 'right' }}>
                  <button onClick={() => onEdit(product)} className="btn btn-secondary" style={{ marginRight: '0.5rem', padding: '0.25rem 0.5rem' }}><i className="fa-solid fa-pen"></i></button>
                  <button onClick={() => onDelete(product.id)} className="btn btn-danger" style={{ padding: '0.25rem 0.5rem' }}><i className="fa-solid fa-trash"></i></button>
                </td>
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  );
}