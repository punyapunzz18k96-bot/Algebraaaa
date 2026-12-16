import axios from 'axios';

const configuredBase = (import.meta.env.VITE_API_URL as string | undefined)?.trim();

export const apiClient = axios.create({
  baseURL: configuredBase ? configuredBase.replace(/\/+$/, '') : '/api',
  timeout: 10_000,
  // Session cookies must be sent so the backend can derive role/team scope.
  withCredentials: true,
  headers: { 'Content-Type': 'application/json' },
});
