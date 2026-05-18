import axios from 'axios';

const axiosInstance = axios.create({
    baseURL: 'https://api.themoviedb.org/3',
});

axiosInstance.interceptors.request.use((config) => {
    config.params = {
        ...config.params,
        api_key: '136dbbfe329d659dbf1c9d9e06a2f8ee',
        language: 'en-US' 
    };
    return config;
});

export default axiosInstance;