import axios from 'axios';
import Config from 'react-native-config';

const API_URL = Config.API_BASE_URL;

console.log('Current Environment:', Config.ENV);
console.log('API URL:', API_URL);

const api = axios.create({
  baseURL: API_URL,
  timeout: 10000,
  headers: {
    'Content-Type': 'application/json',
  },
});

export default api;
