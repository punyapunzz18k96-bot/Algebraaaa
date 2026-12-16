/**
 * Tasks and auth share a single axios instance so the base URL, credentials,
 * and bearer-token handling cannot drift apart. Configuration lives in
 * `services/authService.ts` (`VITE_API_BASE_URL`).
 */
export { apiClient } from '../../../services/authService';
