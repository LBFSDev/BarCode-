import apiClient from './api';

export const salesService = {
  // Mutation: Complete checkout transaction mapping to sales/sales_items
  async createTransaction(cashierId, items, tax, total) {
    const response = await apiClient({
      data: {
        query: `
          mutation CreateTransaction($cashierId: Int!, $items: [TransactionItemInput!]!, $tax: Float!, $total: Float!) {
            createTransaction(cashierId: $cashierId, items: $items, tax: $tax, total: $total) {
              id
              total
              createdAt
            }
          }
        `,
        variables: {
          cashierId,
          items, // Expecting format: [{ productId: 1, quantity: 2, price: 19.99 }]
          tax,
          total
        }
      }
    });
    return response.data.data.createTransaction;
  },

  // Query: Fetch operational transaction ledgers
  async getTransactions() {
    const response = await apiClient({
      data: {
        query: `
          query GetTransactions {
            getTransactions {
              id
              total
              tax
              createdAt
              cashier {
                username
              }
            }
          }
        `
      }
    });
    return response.data.data.getTransactions;
  },

  // Query: Retrieve composite summary metadata for the dashboard
  async getDashboardStatistics() {
    const response = await apiClient({
      data: {
        query: `
          query GetDashboardStatistics {
            getDashboardStatistics {
              totalRevenue
              totalSalesCount
              netProfit
              activeCustomers
            }
          }
        `
      }
    });
    return response.data.data.getDashboardStatistics;
  }
};