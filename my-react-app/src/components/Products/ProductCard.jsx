import React from 'react';

export default function ProductCard({ product, onAddToCart }) {
  const isLowStock = product.stock <= (product.lowStockThreshold || 5);

  return (
    <div className={`product-card ${isLowStock ? 'border-alert' : ''}`} style={{ border: '1px solid #e0e0e0', padding: '1rem', borderRadius: '8px', display: 'flex', flexDirection: 'column', gap: '0.5rem', background: '#fff',width:"auto" ,alignContent:'center',alignItems:'center'}}>
<img src= {product.image}   style={{
    width: "250px",
    height: "250px",
    objectFit: "cover",
    borderRadius: "8px"
    
  }} ></img>

      <div style={{ display: 'flex', justifyContent: 'between', alignItems: 'center' }}>
        <span className="badge-category" style={{ fontSize: '0.75rem', textTransform: 'uppercase', color: '#888' }}>{product.category}</span>
        {isLowStock && <span style={{ color: 'red', fontSize: '0.75rem', fontWeight: 'bold' }}><i className="fa-solid fa-triangle-exclamation"></i> Low Stock</span>}
      </div>
      
      <h4 style={{ margin: '0.25rem 0' }}>{product.name}</h4>
      <p style={{ fontSize: '0.85rem', color: '#666', margin: 0 }}>SKU: <code>{product.id}</code></p>
      
      <div style={{ marginTop: 'auto', display: 'flex', justifyContent: 'space-between', alignItems: 'center', paddingTop: '0.5rem' }}>
        <span style={{ fontWeight: 'bold', fontSize: '1.1rem' }}>${Number(product.price).toFixed(2)}</span>
        <button 
          className="btn btn-primary small-btn"
          onClick={() => onAddToCart(product)}
          disabled={product.stock <= 0}
          style={{ padding: '0.25rem 0.75rem', cursor: product.stock <= 0 ? 'not-allowed' : 'pointer' }}
        >
          {product.stock <= 0 ? 'Out of Stock' : '+ Add'}
        </button>
      </div>
    </div>
  );
}