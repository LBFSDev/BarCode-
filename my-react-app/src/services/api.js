import axios from 'axios';

const apiClient = axios.create({
  baseURL: 'http://localhost:4000/graphql', // Your Apollo Server endpoint
  method: 'POST', // GraphQL almost always uses POST
  headers: {
    'Content-Type': 'application/json',
  },
});

// Automatically inject JWT token into headers if it exists
apiClient.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
      console.log("FULL AXIOS ERROR:", error);
    console.log("MESSAGE:", error.message);
    console.log("CONFIG:", error.config);
    
    return Promise.reject(error)}
);

// Comprehensive GraphQL & HTTP Error Handling
apiClient.interceptors.response.use(
  (response) => {
    // 1. Handle GraphQL Internal Errors (Status 200 but contains an errors array)
    if (response.data && response.data.errors && response.data.errors.length > 0) {
      const gqlError = response.data.errors[0]; // Grab the primary error
      
      // Create a clean error object to pass to your UI catch blocks
      const formattedError = new Error(gqlError.message || 'GraphQL Server Error');
      formattedError.code = gqlError.extensions?.code || 'GRAPHQL_ERROR';
      formattedError.details = response.data.errors;
      
      return Promise.reject(formattedError);
    }
    
    return response;
  },
  (error) => {
    // 2. Handle standard HTTP/Network Errors (e.g., 401, 403, 500, or Server Down)
    let errorMessage = 'An unexpected error occurred.';
    let errorCode = 'NETWORK_ERROR';

    if (error.response) {
      // The server responded with a status code outside the 2xx range
      const status = error.response.status;
      errorCode = `HTTP_${status}`;
      
      if (status === 401) {
        errorMessage = 'Unauthorized. Please log in again.';
        localStorage.removeItem('token'); // Clear stale token if unauthenticated
      } else if (status === 403) {
        errorMessage = 'Forbidden. You do not have permission to perform this action.';
      } else if (status >= 500) {
        errorMessage = 'Internal Server Error. Please try again later.';
      } else {
        errorMessage = error.response.data?.message || errorMessage;
      }
    } else if (error.request) {
      // The request was made but no response was received (Backend is down)
      errorMessage = 'Cannot connect to the server. Please check your connection.';
      errorCode = 'SERVER_UNREACHABLE';
    } else {
      // Something went wrong while setting up the request
      errorMessage = error.message;
    }

    const finalError = new Error(errorMessage);
    finalError.code = errorCode;
    
    return Promise.reject(finalError);
  }
);

export default apiClient;