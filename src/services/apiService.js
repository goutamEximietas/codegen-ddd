import axios from 'axios';

const apiClient = axios.create({
  baseURL: process.env.REACT_APP_API_BASE_URL,
  timeout: 10000,
});

// Add request interceptor for OAuth2 token
apiClient.interceptors.request.use(config => {
  const token = localStorage.getItem('access_token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// Add response interceptor for error handling
apiClient.interceptors.response.use(
  response => response,
  error => {
    // Handle rate limiting and other errors
    if (error.response && error.response.status === 429) {
      // Implement retry logic or user notification
      console.warn('Rate limit exceeded');
    }
    return Promise.reject(error);
  }
);

export default apiClient;
