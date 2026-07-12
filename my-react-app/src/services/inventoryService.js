import apiClient from './api';

export const inventoryService = {
  // Query: Fetch full real-time warehouse stock data
  async getInventory() {
    const response = await apiClient({
      data: {
        query: `
          query GetInventory {
            getInventory {
              id
              quantity
              minimumStock
              updatedAt
              product {
                id
                name
                barcode
              }
            }
          }
        `
      }
    });
    return response.data.data.getInventory;
  },

  // Query: Fetch critical levels for the dashboard widgets
  async getLowStockProducts() {
    const response = await apiClient({
      data: {
        query: `
          query GetLowStockProducts {
            getLowStockProducts {
              id
              quantity
              minimumStock
              product {
                name
                barcode
              }
            }
          }
        `
      }
    });
    return response.data.data.getLowStockProducts;
  },

  // Mutation: Process manual modifications (Audits/Shrinkage logs)
  async adjustInventory(productId, quantity) {
    const response = await apiClient({
      data: {
        query: `
          mutation AdjustInventory($productId: Int!, $quantity: Int!) {
            adjustInventory(productId: $productId, quantity: $quantity) {
              id
              quantity
            }
          }
        `,
        variables: { productId, quantity }
      }
    });
    return response.data.data.adjustInventory;
  }
};