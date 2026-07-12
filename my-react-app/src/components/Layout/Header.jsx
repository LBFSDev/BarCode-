import React from 'react';
import { useAuth } from '@/hooks/useAuth';
import '@/styles/index.css'

export default function Header() {
  const { user, logout } = useAuth();

  return (

        <header className="top-nav">
            <div className="nav-left">
                <button id="sidebar-toggle" className="icon-btn mobile-only" aria-label="Toggle Menu">
                    <i className="fa-solid fa-bars"></i>
                </button>
                <div className="logo-area">
                    <div className="logo-icon"><i className="fa-solid fa-layer-group"></i></div>
                    <div className="logo-text">
                        <span className="brand-name">ApexPOS</span>
                        <span className="brand-sub">Enterprise v4.2</span>
                    </div>
                </div>
                <div className="search-bar-container">
                    <i className="fa-solid fa-magnifying-glass search-icon"></i>
                    <input type="text" id="global-search" placeholder="Search products by name, SKU, or category..."></input>
                </div>
            </div>
            <div className="nav-right">
                <div className="nav-meta-info text-right hide-tablet">
                    <div className="branch-name"><i className="fa-solid fa-store"></i> London Flagship HQ</div>
                    <div className="current-date" id="live-date">July 10, 2026</div>
                </div>
                <div className="nav-actions">
                    <button id="theme-toggle" className="icon-btn" title="Toggle Theme">
                        <i className="fa-solid fa-moon"></i>
                    </button>
                    <div className="icon-btn notification-btn" title="Notifications">
                        <i className="fa-solid fa-bell"></i>
                        <span className="badge-dot"></span>
                    </div>
                    <button className="icon-btn" title="System Settings">
                        <i className="fa-solid fa-gear"></i>
                    </button>
                    <div className="user-profile">
                        <img src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=100&q=80" alt="User Profile" className="avatar"></img>
                        <div className="user-info hide-tablet">
                            <span className="user-name">Sarah Jenkins</span>
                            <span className="user-role">Senior Administrator</span>
                        </div>
                    </div>
                </div>
            </div>
        </header>
  );

}
  