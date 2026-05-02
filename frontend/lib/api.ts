import axios from "axios";
import * as SecureStore from "expo-secure-store";

// URL du backend (à adapter selon l'environnement)
const API_URL = "https://proapp-1oq7.onrender.com/api";
// const API_URL = "http://localhost:3000/api";

const api = axios.create({
  baseURL: API_URL,
  headers: {
    "Content-Type": "application/json",
  },
});

api.interceptors.request.use(
  async (config) => {
    const token = await SecureStore.getItemAsync("userToken");
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error),
);

export default api;
