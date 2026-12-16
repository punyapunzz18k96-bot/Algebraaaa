import { httpTasksApi } from './tasksApi';
import { mockTasksApi } from './mockTasks';
import type { TasksApi } from '../types';

/**
 * Auth and task data use the same switch so the app never runs half real and
 * half mock. Enable the backend with `VITE_USE_REAL_API=true`.
 */
export const isMockMode = import.meta.env.VITE_USE_REAL_API !== 'true';
export const tasksApi: TasksApi = isMockMode ? mockTasksApi : httpTasksApi;
