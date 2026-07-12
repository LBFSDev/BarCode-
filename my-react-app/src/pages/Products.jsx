// import React, { useState, useEffect } from 'react';
// import { productService } from '@/services/productService';
// import { formatCurrency } from '@/utils/formatCurrency';

// export default function ProductsPage() {
//   const [products, setProducts] = useState([]);

//   useEffect(() => {
//     async function fetchProducts() {
//       const items = await productService.getProducts();
//       setProducts(items);
//     }
//     fetchProducts();
//   }, []);

//   return (
//     <div>
//       <h2 style={{ marginBottom: '1.5rem' }}>Central Master Inventory Catalog</h2>
//       <div style={{ backgroundColor: '#fff', borderRadius: '8px', border: '1px solid var(--border)', overflow: 'hidden' }}>
//         <table style={{ width: '100%', borderCollapse: 'collapse' }}>
//           <thead style={{ backgroundColor: 'var(--bg-main)' }}>
//             <tr style={{ textAlign: 'left', borderBottom: '1px solid var(--border)' }}>
//               <th style={{ padding: '1rem' }}>SKU Code</th>
//               <th style={{ padding: '1rem' }}>Product Nomenclature</th>
//               <th style={{ padding: '1rem' }}>Unit Price</th>
//               <th style={{ padding: '1rem' }}>Available Allocation</th>
//             </tr>
//           </thead>
//           <tbody>
//             {products.map(p => (
//               <tr key={p.id} style={{ borderBottom: '1px solid var(--border)' }}>
//                 <td style={{ padding: '1rem', fontFamily: 'monospace' }}>{p.sku}</td>
//                 <td style={{ padding: '1rem', fontWeight: 500 }}>{p.name}</td>
//                 <td style={{ padding: '1rem' }}>{formatCurrency(p.price)}</td>
//                 <td style={{ padding: '1rem', fontWeight: 600, color: p.stock <= 5 ? 'var(--danger)' : 'var(--text-dark)' }}>{p.stock} units</td>
//               </tr>
//             ))}
//           </tbody>
//         </table>
//       </div>
//     </div>
//   );
// }


import React, { useState, useEffect } from 'react';
import { productService } from '@/services/productService';
import ProductCard from '@/components/products/ProductCard';
import ProductTable from '@/components/products/ProductTable';
import ProductForm from '@/components/products/ProductForm';


// Stylesheet Integration
import '@/styles/index.css';

export default function ProductsPage() {
  const [products, setProducts] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [viewMode, setViewMode] = useState('table'); // options: 'table' or 'grid'
  const [editingProduct, setEditingProduct] = useState(null);
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [loading, setLoading] = useState(true);

  // Sync and fetch active system components from server architecture
  const loadProductCatalog = async () => {
    setLoading(true);
    try {
      const items = await productService.getProducts().catch(() => []);
      setProducts(items);
    } catch (err) {
      console.error("Failed to synchronize inventory database streams:", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadProductCatalog();
  }, []);




  // Create or Update operations engine
  const handleFormSubmit = async (formData) => {
    try {
      // if (editingProduct) {
      //   // Update operational target matching existing reference
      //   await productService.updateProduct(editingProduct.id, formData);
      // } else {
        // Inject brand new asset target into corporate ledger 
            let imageUrl = null;

    // Upload image first if user selected one
    if (formData.image instanceof File) {
      imageUrl = await productService.uploadProductImage(formData.image);
    }

    const productPayload = {
      ...formData,
      image: imageUrl
    };

    // Remove File object before sending GraphQL mutation
    delete productPayload.imageFile;

        await productService.createProduct(productPayload);
      // }
      setIsFormOpen(false);
      setEditingProduct(null);
      loadProductCatalog(); // Refresh data layers
    } catch (err) {
      alert("Transactional update failed on core engine registries."+err);
    }
  };

  // Delete inventory instance entry 
  const handleDeleteProduct = async (id) => {
    if (window.confirm("Are you absolutely certain you want to purge this asset entry?")) {
      try {
        await productService.deleteProduct(id);
        loadProductCatalog();
      } catch (err) {
        alert("Failed to drop target entry context.");
      }
    }
  };

  const handleEditClick = (product) => {
    setEditingProduct(product);
    setIsFormOpen(true);
  };

  const handleCancelForm = () => {
    setIsFormOpen(false);
    setEditingProduct(null);
  };

  // Filter computation array matrix pipeline
  const filteredProducts = selectedCategory === 'All' 
    ? products 
    : products.filter(p => p.category?.toLowerCase() === selectedCategory.toLowerCase());

  if (loading) {
    return <div style={{ padding: '3rem', textAlign: 'center', color: 'var(--text-muted)' }}>Assembling Catalog Registries...</div>;
  }

  return (
    <div className="light-theme dashboard-page-content" style={{ padding: '2rem', width:"100%" ,Height: '100vh', background: '#f8f9fa' , marginBottom:"0px" ,marginLeft:"4em" }}>
      
      {/* Page Core Header Elements */}
      <div className="content-header" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
        <div className="header-titles">
          <h1>Product Catalog Matrix</h1>
          <p className="subtitle">Enterprise stock validation control and SKU index system logs</p>
        </div>
        <button 
          className="btn btn-success" 
          onClick={() => { setEditingProduct(null); setIsFormOpen(true); }}
          style={{ padding: '0.75rem 1.5rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}
        >
          <i className="fa-solid fa-plus"></i> Inject New Item
        </button>
      </div>

      {/* Conditional Form Modal Drawer Integration */}
      {isFormOpen && (
        <div style={{ marginBottom: '2rem' }}>
          <ProductForm 
            onSubmit={handleFormSubmit} 
            initialData={editingProduct} 
            onCancel={handleCancelForm} 
          />
        </div>
      )}

      {/* Control Navigation Filters and Visual Layout Mode Switcher */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem', gap: '1rem', flexWrap: 'wrap' }}>
        <div className="catalog-filters" style={{ display: 'flex', gap: '0.5rem' }}>
          {['All', 'Electronics', 'Peripherals', 'Wearables'].map(category => (
            <span 
              key={category}
              className={`filter-chip ${selectedCategory === category ? 'active' : ''}`}
              onClick={() => setSelectedCategory(category)}
              style={{ cursor: 'pointer', padding: '0.5rem 1rem', borderRadius: '20px', background: selectedCategory === category ? '#0070f3' : '#e0e0e0', color: selectedCategory === category ? '#white' : '#333' }}
            >
              {category}
            </span>
          ))}
        </div>

        {/* View Layout Switcher */}
        <div style={{ display: 'flex', gap: '0.25rem', background: '#e0e0e0', padding: '0.25rem', borderRadius: '6px' }}>
          <button 
            onClick={() => setViewMode('table')} 
            style={{ border: 'none', background: viewMode === 'table' ? '#fff' : 'transparent', padding: '0.5rem', borderRadius: '4px', cursor: 'pointer' }}
            title="Table Grid View Log"
          >
            <i className="fa-solid fa-table-list"></i> Table List
          </button>
          <button 
            onClick={() => setViewMode('grid')} 
            style={{ border: 'none', background: viewMode === 'grid' ? '#fff' : 'transparent', padding: '0.5rem', borderRadius: '4px', cursor: 'pointer' }}
            title="Card Matrix Visual Grid"
          >
            <i className="fa-solid fa-grip"></i> Card Matrix
          </button>
        </div>
      </div>

      {/* Main Structural Display Layout Pipeline Rendering */}
      {viewMode === 'table' ? (
        
        <ProductTable 
          products={filteredProducts} 
          onEdit={handleEditClick} 
          onDelete={handleDeleteProduct} 
        />
       
      ) : (
        <div className="products-grid" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(250px, 1fr))', gap: '1.5rem' ,width:"100%",overflowY:"scroll",height:"300px" }}>
          {filteredProducts.length === 0 ? (
            <p style={{ gridColumn: '1/-1', textAlign: 'center', color: '#888', padding: '3rem' }}>No filtered product entities remain inside current context.</p>
          ) : (
            filteredProducts.map(product => (
              <ProductCard 
                key={product.id} 
                product={product} 
                onAddToCart={() => alert(`${product.name} target mock injected to log.`)} 
              />
            ))
          )}
        </div>
      )}
    </div>
  );
}