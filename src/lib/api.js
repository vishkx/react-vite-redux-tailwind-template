import axios from "axios";

// Shared client for your backend. Set VITE_BACKEND_API_URL in .env to point it elsewhere.
export const api = axios.create({
  baseURL: import.meta.env.VITE_BACKEND_API_URL || "/",
  timeout: 10_000,
});
