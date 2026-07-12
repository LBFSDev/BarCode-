import React, { useState, useEffect } from 'react';
import { salesService } from '@/services/salesService';
import { productService } from '@/services/productService';
import Sidebar from '@/components/Layout/Sidebar'
import BarcodeScanner from '@/components/Dashboard/BarcodeScanner';
import Header from '@/components/Layout/Header'
import Footer from '@/components/Layout/Footer'
// Stylesheet Integration
import '@/styles/index.css';

export default function DashboardPage() {
  const [metrics, setMetrics] = useState({
    todayGrossSales: 0,
    netRevenue: 0,
    productsDispatched: 0,
    criticalLowStock: 0
  });
  const [salesData, setSalesData] = useState([]);
  const [products, setProducts] = useState([]);
  const [cart, setCart] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [barcodeInput, setBarcodeInput] = useState('');
  const [scanOutput, setScanOutput] = useState({ message: '', type: '' });
  const [isCheckoutOpen, setIsCheckoutOpen] = useState(false);
  const [loading, setLoading] = useState(true);

  // Core telemetry lifecycle loop
  useEffect(() => {
    async function loadDashboardPayload() {
      try {
        const [stats, trend, items] = await Promise.all([
          salesService.getDashboardStats().catch(() => null),
          salesService.getRecentSalesSummary().catch(() => []),
          productService.getProducts().catch(() => []),
        ]);
        
        if (stats) setMetrics(stats);
        setSalesData(trend);
        setProducts(items);
      } catch (err) {
        console.error("Failed to sync dashboard telemetry:", err);
      } finally {
        setLoading(false);
      }
    }
    loadDashboardPayload();
  }, []);

  // Handle high-speed engine barcode scanning simulation
  const handleBarcodeScan = (e) => {
    e.preventDefault();
    if (!barcodeInput.trim()) return;

    const matchedProduct = products.find(p => p.barcode === barcodeInput.trim() || p.id === barcodeInput.trim());

    if (matchedProduct) {
      addToCart(matchedProduct);
      setScanOutput({
        message: `Success: ${matchedProduct.name} injected into active ledger.`,
        type: 'success'
      });
    } else {
      setScanOutput({
        message: `Scan Error: Code "${barcodeInput}" not recognized in active catalog matrix.`,
        type: 'danger'
      });
    }
    setBarcodeInput('');
  };

  // Cart operations
  const addToCart = (product) => {
    setCart(prevCart => {
      const existing = prevCart.find(item => item.id === product.id);
      if (existing) {
        return prevCart.map(item => item.id === product.id ? { ...item, qty: item.qty + 1 } : item);
      }
      return [...prevCart, { ...product, qty: 1 }];
    });
  };

  const purgeCart = () => setCart([]);

  // Calculations engine
  const subtotal = cart.reduce((sum, item) => sum + (item.price * item.qty), 0);
  const tax = subtotal * 0.10; // 10% standard corporate tax
  const discount = subtotal > 100 ? subtotal * 0.05 : 0; // Dynamic 5% bundle over $100
  const grandTotal = subtotal + tax - discount;

  // Filter computation for product array
  const filteredProducts = selectedCategory === 'All' 
    ? products 
    : products.filter(p => p.category?.toLowerCase() === selectedCategory.toLowerCase());

  if (loading) {
    return <div style={{padding: '3rem', textAlign: 'center', color: 'var(--text-muted)' }}>Assembling Operational Telemetry...</div>;
  }

  return (
    <div>
                 <div style={{position:"relative"}}>
                <Header></Header>
            </div>
    <div className="light-theme dashboard-page-content" style={{marginLeft:"0px", display: 'flex', gap: '2rem', width: '100%', height:"84vh",overflowY:"scroll" }}>

          
                 <aside style={{width:"0px"}}>
                 <Sidebar></Sidebar>
                 </aside>
      
                  <main className="main-content">
                    
                
                <div className="content-header">
                    <div className="header-titles">
                        <h1>Inventory Dashboard</h1>
                        <p className="subtitle">Real-time store management and transactional ledger control center</p>
                    </div>
                    <div className="header-badges">
                        <span className="status-indicator live"><span className="pulse"></span> System Live</span>
                        <span className="meta-tag"><i className="fa-solid fa-clock"></i> Shift #142-A</span>
                        <span className="meta-tag"><i className="fa-solid fa-user-check"></i> Cashier: S. Jenkins</span>
                    </div>
                </div>

                <section className="stats-grid">
                    <div className="stat-card">
                        <div className="stat-icon sales"><i className="fa-solid fa-cash-register"></i></div>
                        <div className="stat-data">
                            <span className="stat-label">Today's Gross Sales</span>
                            <h3 className="stat-value">$14,245.50</h3>
                            <span className="stat-trend positive"><i className="fa-solid fa-arrow-up"></i> 12.4% vs yesterday</span>
                        </div>
                    </div>
                    <div className="stat-card">
                        <div className="stat-icon revenue"><i className="fa-solid fa-chart-column"></i></div>
                        <div className="stat-data">
                            <span className="stat-label">Net Revenue</span>
                            <h3 className="stat-value">$11,850.20</h3>
                            <span className="stat-trend positive"><i className="fa-solid fa-arrow-up"></i> 8.2% this week</span>
                        </div>
                    </div>
                    <div className="stat-card">
                        <div className="stat-icon items"><i className="fa-solid fa-cubes"></i></div>
                        <div className="stat-data">
                            <span className="stat-label">Products Dispatched</span>
                            <h3 className="stat-value">342 pcs</h3>
                            <span className="stat-trend positive"><i className="fa-solid fa-arrow-up"></i> 4.1% avg</span>
                        </div>
                    </div>
                    <div className="stat-card">
                        <div className="stat-icon low-stock"><i className="fa-solid fa-triangle-exclamation"></i></div>
                        <div className="stat-data">
                            <span className="stat-label">Critical Low Stock</span>
                            <h3 className="stat-value alert-text" id="low-stock-count">3 Items</h3>
                            <span className="stat-trend negative"><i className="fa-solid fa-circle-exclamation"></i> Action required</span>
                        </div>
                    </div>
                </section>

                <div className="workspace-layout">
                    
                    <div className="workspace-left">
                        
                        <section className="scanner-section dashboard-card">
                          <BarcodeScanner></BarcodeScanner>
                            <div className="section-title-container">
                                <h3><i className="fa-solid fa-barcode"></i> High-Speed Engine Barcode Scanner Simulation</h3>
                                <span className="badge-blue">Automated Cart Injection</span>
                            </div>
                            <p className="section-desc">Type an exact barcode identifier (e.g., <code>123456789</code>, <code>987654321</code>, <code>456123789</code>) and hit <strong>Enter</strong> to replicate a standard physical laser scan sweep.</p>
                            
                            <div className="scanner-input-wrapper">
                                <i className="fa-solid fa-laser-burst scanner-input-icon"></i>
                                <input type="text" id="scanner-input" placeholder="Scan hardware bar, UPC code, or type manually and press Enter..." autocomplete="off"></input>
                                <button className="btn btn-primary" id="simulate-scan-btn">Simulate Scan</button>
                            </div>

                            <div id="scanner-output-zone" className="scanner-output-zone hidden">
                                </div>
                        </section>

                        <section className="products-section dashboard-card" >
                            <div className="products-header">
                                <h3><i className="fa-solid fa-boxes-stacked"></i> Live Dynamic Product Catalog</h3>
                                <div className="catalog-filters">
                                    <span className="filter-chip active" >All Stock</span>
                                    <span className="filter-chip" >Electronics</span>
                                    <span className="filter-chip" >Peripherals</span>
                                    <span className="filter-chip">Wearables</span>
                                </div>
                            </div>
                            <div className="products-grid" id="catalog-grid">
                                </div>
                        </section>

                    </div>

                    <div className="workspace-right">
                        
                        {/* <section className="customer-section dashboard-card">
                            <h4><i className="fa-solid fa-user-tag"></i> Active Ledger Customer</h4>
                            <div className="customer-profile-card">
                                <div className="cust-avatar"><i className="fa-solid fa-user-tie"></i></div>
                                <div className="cust-details">
                                    <div className="cust-name">Corporate Account (Default)</div>
                                    <div className="cust-tier"><i className="fa-solid fa-crown text-warning"></i> Tier-1 Platinum Account (10% standard tax)</div>
                                </div>
                                <button className="icon-btn small-btn" title="Change Customer"><i className="fa-solid fa-pen"></i></button>
                            </div>
                        </section> */}

                        <section className="activity-section dashboard-card">
                            <h4><i className="fa-solid fa-clock-rotate-left"></i> System Operations Audit Log</h4>
                            <div className="timeline" id="audit-timeline">
                                <div className="timeline-item">
                                    <div className="tl-icon success"><i className="fa-solid fa-circle-check"></i></div>
                                    <div className="tl-body">
                                        <div className="tl-text">System initialization authenticated successfully</div>
                                        <span className="tl-time">Just Now</span>
                                    </div>
                                </div>
                                <div className="timeline-item">
                                    <div className="tl-icon info"><i className="fa-solid fa-rotate"></i></div>
                                    <div className="tl-body">
                                        <div className="tl-text">Product catalog sync completed with Core Enterprise Server</div>
                                        <span className="tl-time">3 mins ago</span>
                                    </div>
                                </div>
                            </div>
                        </section>
{/* 
                        <section className="quick-actions-section dashboard-card">
                            <h4><i className="fa-solid fa-bolt"></i> Global Quick Actions</h4>
                            <div className="action-buttons-grid">
                                <button className="action-tile" onclick="alert('Opening cash drawer...')"><i className="fa-solid fa-vault"></i><span>Open Drawer</span></button>
                                <button className="action-tile" id="qa-clear-all"><i className="fa-solid fa-trash-can"></i><span>Purge Cart</span></button>
                                <button className="action-tile" onclick="alert('End of day report compiled and dispatched to HQ.')"><i className="fa-solid fa-file-shield"></i><span>Z-Report</span></button>
                                <button className="action-tile" id="mobile-cart-trigger"><i className="fa-solid fa-cart-shopping"></i><span>View Cart <b id="mobile-cart-count">(0)</b></span></button>
                            </div>
                        </section> */}

                    </div>

                </div>


            </main>

            <aside className="cart-sidebar" id="app-cart-sidebar" style={{position:"relative",overflow:"hidden"}}>
                <div className="cart-header">
                    <div className="cart-title-area">
                        <h3><i className="fa-solid fa-cart-shopping"></i> Transaction Ledger</h3>
                        <span className="cart-count-badge" id="cart-item-count">0 items</span>
                    </div>
                    <button id="cart-close-mobile" className="icon-btn mobile-only" aria-label="Close Cart"><i className="fa-solid fa-xmark"></i></button>
                </div>

                <div className="cart-items-container" id="cart-items-target">
                    </div>

                <div className="cart-summary-footer">
                    <div className="summary-line">
                        <span className="summary-label">Subtotal Gross</span>
                        <span className="summary-val" id="summary-subtotal">$0.00</span>
                    </div>
                    <div className="summary-line">
                        <span className="summary-label">VAT / Corporate Sales Tax <small>(10%)</small></span>
                        <span className="summary-val" id="summary-tax">$0.00</span>
                    </div>
                    <div className="summary-line discount-row">
                        <span className="summary-label">Applied Discount Bundle</span>
                        <span className="summary-val text-success" id="summary-discount">-$0.00</span>
                    </div>
                    <hr className="summary-divider"></hr>
                    <div className="summary-line total-row">
                        <span className="summary-label">Grand Total Payable</span>
                        <span className="summary-val" id="summary-grand-total">$0.00</span>
                    </div>

                    <div className="cart-action-buttons-grid">
                        <button className="btn btn-secondary" id="cart-btn-hold" title="Suspend Current Transaction"><i className="fa-solid fa-hand"></i> Hold</button>
                        <button className="btn btn-danger" id="cart-btn-clear" title="Purge Items"><i className="fa-solid fa-trash-arrow-up"></i> Clear</button>
                        <button className="btn btn-success billing-btn" id="cart-btn-checkout" title="Commit to Payment Gateway"><i className="fa-solid fa-credit-card"></i> Proceed To Checkout</button>
                        <button className="btn btn-primary billing-btn" id="cart-btn-print" title="Print physical copy"><i className="fa-solid fa-print"></i> Receipt Print</button>
                    </div>
                </div>
            </aside>

        


  

    <div className="modal-overlay hidden" id="checkout-modal">
        <div className="modal-card scale-in">
            <div className="modal-header">
                <h3><i className="fa-solid fa-circle-check text-success"></i> Order Transaction Executed Successfully</h3>
                <button className="icon-btn" id="close-modal-btn"><i className="fa-solid fa-xmark"></i></button>
            </div>
            <div className="modal-body">
                <div className="success-banner">
                    <i className="fa-solid fa-cloud-circle-check animated-pulse"></i>
                    <h4>Transaction Token Dispatched to Cloud Server</h4>
                    <p>Authorization ID: <code>TXN-8849201-2026-LHR</code></p>
                </div>
                
                <div className="receipt-preview-container">
                    <div className="receipt-paper">
                        <div className="receipt-center-text">
                            <h4>APEXPOS RETAIL STORES LTD</h4>
                            <p>London Flagship District HQ<br></br>Tel: +44 20 7946 0192</p>
                            <p className="receipt-divider">================================</p>
                            <p><strong>OFFICIAL SALES INVOICE RECEIPT</strong></p>
                        </div>
                        <div className="receipt-meta-lines">
                            <div>Date: <span id="receipt-date">July 10, 2026</span></div>
                            <div>Cashier: Sarah Jenkins (Admin)</div>
                            <div>Transaction ID: #INV-993041</div>
                        </div>
                        <p className="receipt-divider">--------------------------------</p>
                        <div id="receipt-items-target">
                            </div>
                        <p className="receipt-divider">--------------------------------</p>
                        <div className="receipt-totals-block">
                            <div className="r-flex"><span>SUBTOTAL</span><span id="r-subtotal">$0.00</span></div>
                            <div className="r-flex"><span>VAT TAX (10%)</span><span id="r-tax">$0.00</span></div>
                            <div className="r-flex"><span>DISCOUNT DEBIT</span><span id="r-discount">$0.00</span></div>
                            <div className="r-flex balance-due"><span>TOTAL CASH PAID</span><span id="r-grand-total">$0.00</span></div>
                        </div>
                        <p className="receipt-divider">================================</p>
                        <div className="receipt-center-text footer-thanks">
                            <p>Thank you for shopping with ApexPOS!</p>
                            <p>Item returns accepted within 30 days accompanied by digital token validation.</p>
                            <div className="receipt-barcode">|||| | |||||| || |||| |||||</div>
                        </div>
                    </div>
                </div>
            </div>
            <div className="modal-footer">
                <button className="btn btn-secondary" id="modal-print-action"><i className="fa-solid fa-print"></i> Execute System Thermal Print</button>
                <button className="btn btn-success" id="modal-close-action">Clear & Start New Session</button>
            </div>
        </div>
    </div>

  </div>
                  <div style={{position:"relative"}}>
 <Footer></Footer>
 </div>
  </div>

  );
}