import apiClient from './api';

export const customerService = {
  // Query: Get all customers
  async getCustomers() {
    const response = await apiClient({
      data: {
        query: `
          query GetCustomers {
            getCustomers {
              id
              name
              phone
              email
              membership
              discount
            }
          }
        `
      }
    });
    return response.data.data.getCustomers;
  },

  // Mutation: Create a new customer profile
  async createCustomer(customerData) {
    const response = await apiClient({
      data: {
        query: `
          mutation CreateCustomer($name: String!, $phone: String, $email: String, $membership: String, $discount: Float) {
            createCustomer(name: $name, phone: $phone, email: $email, membership: $membership, discount: $discount) {
              id
              name
              membership
              discount
            }
          }
        `,
        variables: customerData
      }
    });
    return response.data.data.createCustomer;
  },

  // Mutation: Update customer profile
  async updateCustomer(id, updates) {
    const response = await apiClient({
      data: {
        query: `
          mutation UpdateCustomer($id: ID!, $name: String, $phone: String, $email: String, $membership: String, $discount: Float) {
            updateCustomer(id: $id, name: $name, phone: $phone, email: $email, membership: $membership, discount: $discount) {
              id
              name
              membership
              discount
            }
          }
        `,
        variables: { id, ...updates }
      }
    });
    return response.data.data.updateCustomer;
  }
};