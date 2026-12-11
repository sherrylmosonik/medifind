import axios from "axios";

// Single Axios instance shared by the whole app. JWT interceptors are added in Phase 2.
const api = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL || "http://localhost:8000/api",
  timeout: 10000,
});

export const getHealth = () => api.get("/health/").then((res) => res.data);

export default api;
