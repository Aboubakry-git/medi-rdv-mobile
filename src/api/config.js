import axios from 'axios';
import AsyncStorage from '@react-native-async-storage/async-storage';

// Grâce à "adb reverse tcp:5000 tcp:5000", localhost sur le téléphone pointe vers la VM
const API_URL = 'http://192.168.1.102:5000/api';

const api = axios.create({
  baseURL: API_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Intercepteur pour ajouter automatiquement le token JWT s'il existe
api.interceptors.request.use(
  async (config) => {
    const token = await AsyncStorage.getItem('token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

export default api;
