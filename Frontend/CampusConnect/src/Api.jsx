// src/api.js
import axios from 'axios';
export const baseURL = 'http://localhost:8080/api/'; // ✅ named export
const api = axios.create({
  baseURL, // URL of your PHP backend
  headers: {
    'Content-Type': 'application/json',
    'Accept': 'application/json',
  },
  timeout: 10000, // 10 seconds timeout
});

// Add request interceptor for debugging  
api.interceptors.request.use(
  (config) => {
    console.log('API Request:', config.method?.toUpperCase(), config.url, config.data);
    return config;
  },
  (error) => {
    console.error('API Request Error:', error);
    return Promise.reject(error);
  }
);
api.interceptors.request.use((config)=>{
    const token=localStorage.getItem("token")
    if(token)
{
    config.headers.Authorization=`Bearer ${token};`
}

 return config;
});

// Add response interceptor for debugging
api.interceptors.response.use(
  (response) => {
    console.log('API Response:', response.status, response.data);
    return response;
  },
  (error) => {
    console.error('API Response Error:', error.response?.status, error.response?.data);
    return Promise.reject(error);
  }
);

export default api;
