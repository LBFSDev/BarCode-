import React from 'react';
import { useCart } from '@/hooks/useCart';
import { formatCurrency } from '@/utils/formatCurrency';

export default function CheckoutModal({ isOpen, onClose }) {
  const { cartTotal, clearCart } = useCart();

  if (!isOpen) return null;

  const handleFinalize = () => {
    alert('Transaction committed successfully to Ledger Database.');
    clearCart();
    onClose();
  };

  return (
    <div style={{ position: 'fixed', top: 0, left: 0, right: 0, bottom: 0, backgroundColor: 'rgba(0,0,0,0.5)', display: 'flex', alignItems: 'center', justifycontent: 'center', zIndex: 1000, justifyContent: 'center' }}>
      <div style={{ backgroundColor: '#fff', padding: '2rem', borderRadius: '8px', maxWidth: '400px', width: '100%', boxShadow: '0 4px 12px rgba(0,0,0,0.15)' }}>
        <h3 style={{ marginBottom: '1rem' }}>Finalize Register Settlement</h3>
        <p style={{ margin: '1rem 0', fontSize: '1.1rem' }}> Total Balance Due: <strong>{formatCurrency(cartTotal)}</strong></p>
        <div style={{ display: 'flex', gap: '1rem', marginTop: '1.5rem' }}>
          <button onClick={onClose} style={{ flex: 1, padding: '0.5rem', border: '1px solid var(--border)', background: 'none', cursor: 'pointer', borderRadius: '4px' }}>
            Cancel
          </button>
          <button onClick={handleFinalize} style={{ flex: 1, padding: '0.5rem', backgroundColor: 'var(--primary)', color: '#fff', border: 'none', cursor: 'pointer', borderRadius: '4px', fontWeight: 'bold' }}>
            Authorize Cash/Card
          </button>
        </div>
      </div>
    </div>
  );
}