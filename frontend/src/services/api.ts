import { apiClient } from './authService';

/** Lightweight backend liveness check used by development tooling. */
export async function checkBackend() {
  const response = await apiClient.get('/health');
  return response.data;
}
