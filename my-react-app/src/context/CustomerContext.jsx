import React, { createContext, useState, useEffect } from 'react';

export const CustomerContext = createContext(null);

export function CustomerProvider({ children }) {
  const [customers, setCustomers] = useState([]);
  const [selectedCustomer, setSelectedCustomer] = useState(null);

  useEffect(() => {
    // Structural dataset initialization for system persistence simulation
    setCustomers([
      { id: 'c-01', name: 'Eleanor Vance', email: 'eleanor@domain.com', phone: '555-0192', tier: 'VIP Gold' },
      { id: 'c-02', name: 'Marcus Brody', email: 'mbrody@museum.org', phone: '555-0341', tier: 'Standard' },
      { id: 'c-03', name: 'Sanaa Lathan', email: 'sanaa@cinema.io', phone: '555-0992', tier: 'VIP Platinum' }
    ]);
  }, []);  //on mount

  const selectCustomer = (customerId) => {
    const found = customers.find(c => c.id === customerId);
    setSelectedCustomer(found || null);
  };

  const clearSelectedCustomer = () => setSelectedCustomer(null);

  return (
    <CustomerContext.Provider value={{ customers, selectedCustomer, selectCustomer, clearSelectedCustomer }}>
      {children}
    </CustomerContext.Provider>
  );
}