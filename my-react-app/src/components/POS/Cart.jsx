import React from 'react';
import { useCart } from '@/hooks/useCart';
import { formatCurrency } from '@/utils/formatCurrency';

export default function Cart({ onCheckoutInitiated }) {
  const { cartItems, updateQuantity, removeFromCart, cartTotal } = useCart();

  return (
    <div style={{ backgroundColor: '#fff', padding: '1.5rem', borderRadius: '8px', border: '1px solid var(--border)', display: 'flex', flexDirection: 'column', height: '100%' }}>
      <h3 style={{ marginBottom: '1rem', borderBottom: '1px solid var(--border)', paddingBottom: '0.5rem' }}>Active Transaction Set</h3>
      
      <div style={{ flex: 1, overflowY: 'auto', marginBottom: '1.5rem' }}>
        {cartItems.length === 0 ? (
          <p style={{ color: 'var(--text-muted)', textAlign: 'center', marginTop: '2rem' }}>Cart session empty.</p>
        ) : (
          cartItems.map(item => (
            <div key={item.id} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '0.75rem 0', borderBottom: '1px solid var(--border)' }}>
              <div>
                <div style={{ fontWeight: 500, fontSize: '0.9rem' }}>{item.name}</div>
                <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>{formatCurrency(item.price)} each</div>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                <input
                  type="number"
                  value={item.quantity}
                  onChange={(e) => updateQuantity(item.id, parseInt(e.target.value) || 0)}
                  style={{ width: '50px', padding: '0.25rem', textAlign: 'center' }}
                />
                <button onClick={() => removeFromCart(item.id)} style={{ color: 'var(--danger)', background: 'none', border: 'none', cursor: 'pointer', fontSize: '0.85rem' }}>Remove</button>
              </div>
            </div>
          ))
        )}
      </div>

      <div style={{ borderTop: '2px solid var(--border)', paddingTop: '1rem' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', fontWeight: 'bold', fontSize: '1.1rem', marginBottom: '1rem' }}>
          <span>Payable Amount:</span>
          <span>{formatCurrency(cartTotal)}</span>
        </div>
        <button
          onClick={onCheckoutInitiated}
          disabled={cartItems.length === 0}
          style={{ width: '100%', backgroundColor: cartItems.length === 0 ? 'var(--text-muted)' : 'var(--success)', color: '#fff', border: 'none', padding: '0.75rem', borderRadius: '6px', fontSize: '1rem', fontWeight: 'bold', cursor: 'pointer' }}
        >
          Proceed to Settlement
        </button>
      </div>
    </div>
  );
}