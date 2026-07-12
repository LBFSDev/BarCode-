import React from 'react';
import '@/styles/index.css'
export default function Footer() {
  return (
    // <footer style={{ padding: '1rem 2rem', borderTop: '1px solid var(--border)', textAlign: 'center', color: 'var(--text-muted)', fontSize: '0.85rem', backgroundColor: '#fff' }}>
    //   &copy; {new Date().getFullYear()} NexusPOS Architecture Systems Inc. Continuous Delivery Mode.
    // </footer>
            <footer className="app-footer" style={{position:"unset",marginBottom:"0px" ,width:"100%"}}>
            <div className="footer-left">
                <span className="footer-segment"><i className="fa-solid fa-terminal"></i> Terminal System: <strong>LHR-POS-099</strong></span>
                <span className="footer-segment"><i className="fa-solid fa-database text-success"></i> Distributed DB Status: <strong className="text-success">Operational / Synchronized</strong></span>
            </div>
            <div className="footer-right">
                <span className="footer-segment"><i className="fa-solid fa-cloud-arrow-up text-success"></i> API Telemetry Tunnel: <strong className="text-success">Connected (12ms latency)</strong></span>
                <span className="footer-segment"><i className="fa-solid fa-clock"></i> Local Storage Cache Sync: <span id="last-sync-time">18:41:49</span></span>
            </div>
        </footer>
  );
}