import React, { useState, useEffect } from 'react';
import LowStockAlert from '@/components/inventory/LowStockAlert';
import StockMovement from '@/components/inventory/StockMovement';
import StockTable from '@/components/inventory/StockTable';
import { productService } from '@/services/productService';

export default function InventoryPage() {
  const [inventory, setInventory] = useState([]);

  useEffect(() => {
    async function loadData() {
      const currentProducts = await productService.getProducts();
      setInventory(currentProducts);
    }
    loadData();
  }, []);

  const handleManualOverride = (id, newQuantity) => {
    setInventory(prev => prev.map(item => item.id === id ? { ...item, stock: Math.max(0, newQuantity) } : item));
  };

  return (
    <div>
      <h2 style={{ marginBottom: '1.5rem' }}>Global Stock Allocations Engine</h2>
      <LowStockAlert items={inventory} />
      <div style={{ display: 'grid', gridTemplateColumns: '3fr 1fr', gap: '2rem', alignItems: 'start' }}>
        <StockTable items={inventory} onUpdateStockDirect={handleManualOverride} />
        <StockMovement />
      </div>
    </div>
  );
}