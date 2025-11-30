import axios from 'axios';

const api = axios.create({
    baseURL: 'http://localhost:3000', // Adjust if backend port differs
});

// Add a request interceptor to include the token
api.interceptors.request.use(
    (config) => {
        const token = localStorage.getItem('token');
        if (token) {
            config.headers.Authorization = `Bearer ${token}`;
        } else {
            // For development/demo without real login flow yet:
            // config.headers.Authorization = 'Bearer mock-token';
        }
        return config;
    },
    (error) => {
        return Promise.reject(error);
    }
);

export default api;
