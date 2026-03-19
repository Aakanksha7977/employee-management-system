import axios from 'axios';

const api = axios.create({
  // Ensure the base URL includes the /api prefix by default.
  baseURL: process.env.REACT_APP_API_BASE_URL || 'http://localhost:8080/api',
  timeout: Number(process.env.REACT_APP_API_TIMEOUT) || 10000,
});

export default api;
