// src/services/authService.js
import apiClient from './api';

export const authService = {
  async login(email, password) {
    const response = await apiClient({
      data: {
        query: `
          mutation Login($email: String!, $password: String!) {
            login(email: $email, password: $password) {
              token
              user {
                id
                name
                role
              }
            }
          }
        `,
        variables: { email, password }
      }
    });

    const loginData = response.data.data.login;
    if (loginData?.token) {
      localStorage.setItem('token', loginData.token);
    }
    return loginData;
  },

  logout() {
    localStorage.removeItem('token');
  },

  isAuthenticated() {
    return !!localStorage.getItem('token');
  }
};