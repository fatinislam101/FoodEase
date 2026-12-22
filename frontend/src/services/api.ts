import axios from 'axios';
import type { HealthCheckResponse } from '../types/api';

const DEFAULT_API_BASE_URL = import.meta.env.PROD
  ? 'https://foodease-m6uf.onrender.com'
  : 'http://127.0.0.1:8000';

export const API_BASE_URL =
  import.meta.env.VITE_API_BASE_URL?.trim() || DEFAULT_API_BASE_URL;

export const AUTH_TOKEN_STORAGE_KEY = 'foodease_auth_token';

export const api = axios.create({
  baseURL: API_BASE_URL,
  timeout: 10000,
  headers: {
    'Content-Type': 'application/json',
  },
});

api.interceptors.request.use((config) => {
  try {
    const token = localStorage.getItem(AUTH_TOKEN_STORAGE_KEY);
    if (token) {
      config.headers.Authorization = `Token ${token}`;
    }
  } catch {
    // Ignore storage access errors
  }
  return config;
});

export async function checkApiHealth(): Promise<HealthCheckResponse> {
  const response = await api.get<HealthCheckResponse>('/api/health/');
  return response.data;
}
