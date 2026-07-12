import apiClient from './api';

export const signUpService = {
  // Query: Get all user roles (Enum values: Admin, Manager, Cashier, Inventory Staff)
  async getRoles() {
    const response = await apiClient({
      data: {
        query: `
          query GetRoles {
            getRoles
          }
        `
      }
    });
    return response.data.data.getRoles;
  },

  // Mutation: Register a new user account
  async createUser(username, email, password, role) {
    const response = await apiClient({
      data: {
        query: `
          mutation CreateUser($username: String!, $email: String!, $password: String!, $role: String!) {
            createUser(username: $username, email: $email, password: $password, role: $role) {
              id
              username
              email
              role
              createdAt
            }
          }
        `,
        variables: { username, email, password, role }
      }
    });
    return response.data.data.createUser;
  }
};