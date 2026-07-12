import React, { useState, useEffect } from "react";

export default function ProductForm({ onSubmit, initialData = null, onCancel }) {

  const [formData, setFormData] = useState({
    name: "",
    category: "Electronics",
    price: "",
    cost: "",
    stock: "",
    supplierId: "",
    image: null
  });

  const [imagePreview, setImagePreview] = useState(null);


  useEffect(() => {
    if (initialData) {
      setFormData({
        name: initialData.name || "",
        category: initialData.category || "Electronics",
        price: initialData.price || "",
        cost: initialData.cost || "",
        stock: initialData.stock || "",
        supplierId: initialData.supplierId || "",
        image: initialData.image || null
      });

      if (initialData.image) {
        setImagePreview(initialData.image);
      }
    }
  }, [initialData]);



  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData(prev => ({
      ...prev,
      [name]:
        name === "price" ||
        name === "cost" ||
        name === "stock" ||
        name === "supplierId"
          ? Number(value)
          : value
    }));
  };



  const handleImageChange = (e) => {
    const file = e.target.files[0];

    if (!file) return;


    if (!file.type.startsWith("image/")) {
      alert("Please select a valid image file.");
      return;
    }


    if (file.size > 5 * 1024 * 1024) {
      alert("Image size must be less than 5MB.");
      return;
    }


    setFormData(prev => ({
      ...prev,
      image: file
    }));

    setImagePreview(URL.createObjectURL(file));
  };



  const handleFormSubmit = (e) => {
    e.preventDefault();

    if (!formData.name || !formData.price || !formData.supplierId) {
      alert(
        "Please fulfill mandatory fields (Name, Price, Supplier)."
      );
      return;
    }

    onSubmit(formData);
  };
  return (
    <form onSubmit={handleFormSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1.2rem', padding: '1.5rem', background: '#fff', borderRadius: '8px', border: '1px solid #e0e0e0' }}>
      <h3>{initialData ? '⚡ Update Catalog Asset' : '➕ Inject New Registry Product'}</h3>
      
      <div style={{ display: 'flex', flexDirection: 'column', gap: '0.3rem' }}>
        <label style={{ fontSize: '0.85rem', fontWeight: 'bold' }}>Product Name *</label>
        <input type="text" name="name" value={formData.name} onChange={handleChange} placeholder="e.g. MX Master 3S Mouse" style={{ padding: '0.5rem' }} required />
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.3rem' }}>
          <label style={{ fontSize: '0.85rem', fontWeight: 'bold' }}>Category</label>
          <select name="category" value={formData.category} onChange={handleChange} style={{ padding: '0.5rem' }}>
            <option value="Electronics">Electronics</option>
            <option value="Peripherals">Peripherals</option>
            <option value="Wearables">Wearables</option>
          </select>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.3rem' }}>
          <label style={{ fontSize: '0.85rem', fontWeight: 'bold' }}>SupplierID</label>
          <input type="text" name="supplierId" value={formData.supplierId} onChange={handleChange} placeholder="Exact physical ID code..." style={{ padding: '0.5rem' }} required />
        </div>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.3rem' }}>
          <label style={{ fontSize: '0.85rem', fontWeight: 'bold' }}>Unit Price ($) *</label>
          <input type="number" name="price" value={formData.price} onChange={handleChange} step="0.01" min="0" placeholder="0.00" style={{ padding: '0.5rem' }} required />
        </div>

             
        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.3rem' }}>
          <label style={{ fontSize: '0.85rem', fontWeight: 'bold' }}>Unit Cost ($) *</label>
          <input type="number" name="cost" value={formData.cost} onChange={handleChange} step="0.01" min="0" placeholder="0.00" style={{ padding: '0.5rem' }} required />
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.3rem' }}>
          <label style={{ fontSize: '0.85rem', fontWeight: 'bold' }}>Initial Stock Count</label>
          <input type="number" name="stock" value={formData.stock} onChange={handleChange} min="0" placeholder="0" style={{ padding: '0.5rem' }} />
        </div>
                {/* Product Image */}
 <div style={{ display: 'flex', flexDirection: 'column', gap: '0.3rem' }}>
        <label style={{ fontSize: "0.85rem", fontWeight: "bold" }}>
          Product Image
        </label>

        <input
          type="file"
          accept="image/*"
          onChange={handleImageChange}
        />


        {imagePreview && (
          <img
            src={imagePreview}
            alt="Product Preview"
            width="150"
            height="150"
            style={{
              objectFit: "cover",
              borderRadius: "8px",
              border: "1px solid #ddd",
              marginTop: "10px"
            }}
          />
        )}
      </div>
      </div>


      <div style={{ display: 'flex', gap: '1rem', justifyContent: 'flex-end', marginTop: '0.5rem' }}>
        {onCancel && <button type="button" onClick={onCancel} className="btn btn-secondary" style={{ padding: '0.5rem 1rem' }}>Cancel</button>}
        <button type="submit" className="btn btn-success" style={{ padding: '0.5rem 1rem' }}>
          {initialData ? 'Save Asset Modifications' : 'Commit New Catalog Item'}
        </button>
      </div>
    </form>
  );
}