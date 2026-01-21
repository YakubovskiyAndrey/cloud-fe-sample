import axios from 'axios';

// In production (k8s), nginx proxies /api/* to gateway service
// In development, use localhost:8080
const apiClient = axios.create({
  baseURL: process.env.REACT_APP_API_URL || '',
  headers: {
    'Content-Type': 'application/json',
  },
});

export default apiClient;
