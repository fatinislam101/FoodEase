import axios from 'axios';
import { api } from './api';
import type {
  AuthResponse,
  AuthUser,
  LoginRequest,
  RegisterRequest,
} from '../types/auth';

function extractAuthError(error: unknown, fallback: string): string {
  if (axios.isAxiosError(error)) {
    const data = error.response?.data;
    if (data && typeof data === 'object') {
      const record = data as Record<string, unknown>;
      if (typeof record.detail === 'string') {
        return record.detail;
      }
      if (Array.isArray(record.non_field_errors) && record.non_field_errors.length > 0) {
        return String(record.non_field_errors[0]);
      }
      const fieldErrors: string[] = [];
      for (const [key, val] of Object.entries(record)) {
        if (Array.isArray(val) && val.length > 0) {
          fieldErrors.push(`${key}: ${String(val[0])}`);
        } else if (typeof val === 'string') {
          fieldErrors.push(`${key}: ${val}`);
        }
      }
      if (fieldErrors.length > 0) {
        return fieldErrors.join(' | ');
      }
    }
    if (error.message) {
      return error.message;
    }
  }
  if (error instanceof Error && error.message) {
    return error.message;
  }
  return fallback;
}

export async function registerUser(
  payload: RegisterRequest
): Promise<AuthResponse> {
  try {
    const response = await api.post<AuthResponse>('/api/auth/register/', payload);
    return response.data;
  } catch (error) {
    throw new Error(extractAuthError(error, 'Registration failed.'));
  }
}

export async function loginUser(payload: LoginRequest): Promise<AuthResponse> {
  try {
    const response = await api.post<AuthResponse>('/api/auth/login/', payload);
    return response.data;
  } catch (error) {
    throw new Error(extractAuthError(error, 'Login failed.'));
  }
}

export async function logoutUser(): Promise<void> {
  try {
    await api.post('/api/auth/logout/');
  } catch {
    // Ignore logout errors (token may already be expired/invalidated)
  }
}

export async function getCurrentUser(): Promise<AuthUser> {
  try {
    const response = await api.get<AuthUser>('/api/auth/me/');
    return response.data;
  } catch (error) {
    throw new Error(extractAuthError(error, 'Unable to verify session.'));
  }
}
