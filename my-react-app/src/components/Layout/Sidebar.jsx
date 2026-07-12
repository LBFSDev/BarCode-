import React from 'react';
import { NavLink } from 'react-router-dom';
import '@/styles/index.css'
export default function Sidebar() {
  const linkStyle = ({ isActive }) => ({
    display: 'block',
    padding: '0.75rem 1.5rem',
    textDecoration: 'none',
    color: isActive ? 'var(--primary)' : 'var(--text-muted)',
    backgroundColor: isActive ? '#eff6ff' : 'transparent',
    fontWeight: isActive ? '600' : '500',
    borderRadius: '6px',
    marginBottom: '0.25rem'
  });

  return (
    // <aside style={{ width: '240px', background: '#ffffff', borderRight: '1px solid var(--border)', position: 'fixed', top: 0, bottom: 0, left: 0, padding: '1.5rem 1rem' }}>
    //   <h1 style={{ fontSize: '1.5rem', fontWeight: 'bold', color: 'var(--primary)', marginBottom: '2rem', paddingLeft: '0.5rem' }}>NexusPOS</h1>
    //   <nav>
    //     <NavLink to="/dashboard" style={linkStyle}>📊 Dashboard</NavLink>
    //     <NavLink to="/pos" style={linkStyle}>🛒 Register Terminal</NavLink>
    //     <NavLink to="/products" style={linkStyle}>📦 Inventory Items</NavLink>
    //     <NavLink to="/reports" style={linkStyle}>📈 Analytical Briefs</NavLink>
    //     <NavLink to="/inventory" style={linkStyle}>🏭 Inventory Manager</NavLink>
    //     <NavLink to="/customers" style={linkStyle}>👥 CRM Customers</NavLink>
    //   </nav>
    // </aside>

    

            
            <aside className="sidebar light-theme app-body app-container" id="app-sidebar">
                <nav className="sidebar-nav">
                    <NavLink to="/dashboard" style={linkStyle}><i className="fa-solid fa-chart-pie"></i> Dashboard</NavLink>
                    <NavLink to="/products" style={linkStyle}><i className="fa-solid fa-box"></i> Products</NavLink>
                    {/* <NavLink to="/pos" style={linkStyle}><i className="fa-solid fa-barcode"></i> POS</NavLink> */}
                    <NavLink to="/inventory" style={linkStyle}><i className="fa-solid fa-warehouse"></i>Inventory</NavLink>
                    {/* <a href="#" className="nav-item"><i className="fa-solid fa-tags"></i> <span>Categories</span></a> */}
                    <NavLink to="/customers" style={linkStyle}><i className="fa-solid fa-tags"></i> Customers</NavLink>
                    {/* <a href="#" className="nav-item"><i className="fa-solid fa-truck-ramp-box"></i> <span>Suppliers</span></a>
                    <a href="#" className="nav-item"><i className="fa-solid fa-receipt"></i> <span>Sales & Orders</span></a>
                    <a href="#" className="nav-item"><i className="fa-solid fa-file-invoice-dollar"></i> <span>Purchase Orders</span></a> */}
                    <NavLink to="/reports" style={linkStyle}><i className="fa-solid fa-chart-line"></i> Reports</NavLink>
                    {/* <a href="#" className="nav-item"><i className="fa-solid fa-id-card"></i> <span>Employees</span></a>
                    <a href="#" className="nav-item"><i className="fa-solid fa-sliders"></i> <span>Settings</span></a> */}
                </nav>
                <div className="sidebar-footer">
                    <a href="#" className="nav-item logout"><i className="fa-solid fa-right-from-bracket"></i> <span>Logout Session</span></a>
                </div>
            </aside>
            
            
  );
}