import React, { useState, useEffect } from 'react';
import BarcodeScanner from '@/components/pos/BarcodeScanner';
import ProductSearch from '@/components/pos/ProductSearch';
import ProductGrid from '@/components/pos/ProductGrid';
import CartItem from '@/components/pos/CartItem';
import Receipt from '@/components/pos/Receipt';
import CheckoutModal from '@/components/pos/CheckoutModal';
import { useCart } from '@/hooks/useCart';
import { productService } from '@/services/productService';
import { formatCurrency } from '@/utils/formatCurrency';

export default function POSPage() {
  const { cartItems, addToCart, updateQuantity, removeFromCart, cartTotal } = useCart();
  const [catalog, setCatalog] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [isCheckoutOpen, setIsCheckoutOpen] = useState(false);

  useEffect(() => {
    async function initCatalog() {
      const data = await productService.getProducts();
      setCatalog(data);
    }
    initCatalog();
  }, []);

  const filteredCatalog = catalog.filter(p => 
    p.name.toLowerCase().includes(searchTerm.toLowerCase()) || p.sku.includes(searchTerm)
  );

  const handleBarcodeMatch = (sku) => {
    const item = catalog.find(p => p.sku === sku);
    if (item) addToCart(item);
    else alert('SKU Exception');
  };

  return (
    <div>
      <h2 style={{ marginBottom: '1.5rem' }}>Live Register Environment</h2>
      <BarcodeScanner onScanSuccess={handleBarcodeMatch} />
      
      <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: '2rem' }}>
        <div>
          <ProductSearch searchTerm={searchTerm} onSearchChange={setSearchTerm} />
          <ProductGrid catalog={filteredCatalog} onSelectProduct={addToCart} />
        </div>
        
        <div style={{ backgroundColor: '#fff', border: '1px solid var(--border)', padding: '1.5rem', borderRadius: '8px' }}>
          <h3 style={{ fontSize: '1rem', marginBottom: '1rem' }}>Active Transaction Set</h3>
          {cartItems.map(item => (
            <CartItem key={item.id} item={item} onQtyModifier={updateQuantity} onRemove={removeFromCart} />
          ))}
          <div style={{ marginTop: '1rem', fontWeight: 'bold', display: 'flex', justifyContent: 'space-between' }}>
            <span>Total Value:</span>
            <span>{formatCurrency(cartTotal)}</span>
          </div>
          <button onClick={() => setIsCheckoutOpen(true)} disabled={cartItems.length === 0} style={{ width: '100%', padding: '0.5rem', marginTop: '1rem', backgroundColor: 'var(--success)', color: '#fff', border: 'none', cursor: 'pointer' }}>
            Authorize Capture
          </button>
          {cartItems.length > 0 && <Receipt activeCartItems={cartItems} aggregateTotal={cartTotal} />}
        </div>
      </div>
      <CheckoutModal isOpen={isCheckoutOpen} onClose={() => setIsCheckoutOpen(false)} />
    </div>
  );
}