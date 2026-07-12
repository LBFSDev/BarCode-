import React from 'react';
import '@/styles/index.css'
/**
 * MainContent handles the semantic, structural box model properties
 * for individual page views. It isolates the grid offsets relative to the fixed Sidebar.
 */
export default function MainContent({ children }) {
  return (
  <main className="main-content" style={{overflowY: 'scroll',height:"100vh", width:"100%"}} >
      {children}
    </main>

  );
}