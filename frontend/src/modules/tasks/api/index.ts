import { httpTasksApi } from './tasksApi';
import { mockTasksApi } from './mockTasks';
import type { TasksApi } from '../types';

const configuredBase = (import.meta.env.VITE_API_URL as string | undefined)?.trim();

/** Demo data is the default until the backend task endpoints are available. */
export const isMockMode = !configuredBase;
export const tasksApi: TasksApi = configuredBase ? httpTasksApi : mockTasksApi;
