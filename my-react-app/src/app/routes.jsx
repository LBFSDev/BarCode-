import React, { lazy, Suspense } from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import Navbar from '@/components/Layout/Navbar';
import Sidebar from '@/components/Layout/Sidebar';
import MainContent from '@/components/Layout/MainContent';
import Footer from '@/components/Layout/Footer';
import Header from '@/components/Layout/Header'

// Page Suspense Targets
const Dashboard = lazy(() => import('@/pages/Dashboard'));
const POSPage = lazy(() => import('@/pages/POS'));
const ProductsPage = lazy(() => import('@/pages/Products'));
const ReportsPage = lazy(() => import('@/pages/ReportsPage'));
const CustomerPage = lazy(() => import('@/pages/Customer'));
const InventoryPage = lazy(() => import('@/pages/Inventory'));

// Core Shell Blueprint Setup
const Layout = ({ children }) => (
  <div className="layout-wrapper" style={{display: "flex",
      flexDirection: "column",
      minHeight: "100vh"}} >
    <div style={{width:"100%"}}> <Header></Header></div>
    <div    style={{
        display: "flex",
        flex: 1
      }}>
    <div style={{ position:"fixed" ,marginRight:"0px"}}>
     
    <Sidebar />
    </div>
    <div className="main-container"   >
      {/* <Navbar /> */}
      <MainContent>
        {children}
      </MainContent>
     
    </div>
    </div>
  <Footer /> 
  </div>
);

export default function AppRoutes() {
  return (
    <Suspense fallback={<div style={{ padding: '2rem' }}>Assembling terminal environment...</div>}>
      <Routes>
        <Route path="/" element={<Navigate to="/dashboard" replace />} />
        {/* <Route path="/dashboard" element={<Layout> <Dashboard/> </Layout>} /> */}
        <Route path="/dashboard" element={<> <Dashboard/> </> } />
        {/* <Route path="/pos" element={<Layout><POSPage /></Layout>} /> */}
        <Route path="/products" element={<Layout><ProductsPage /></Layout>} />
        <Route path="/inventory" element={<Layout><InventoryPage /></Layout>} />
        <Route path="/customers" element={<Layout><CustomerPage /></Layout>} />
        <Route path="/reports" element={<Layout><ReportsPage /></Layout>} />
        <Route path="*" element={<Navigate to="/dashboard" replace />} />
      </Routes>
    </Suspense>
  );
}