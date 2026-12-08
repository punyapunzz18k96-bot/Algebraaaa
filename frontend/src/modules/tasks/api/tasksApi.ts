import { apiClient } from './client';
import type {
  ApiEnvelope,
  NewComment,
  NewProgressUpdate,
  ProgressUpdate,
  TaskComment,
  TaskDraft,
  TaskRecord,
  TasksApi,
} from '../types';

function unwrap<T>(envelope: ApiEnvelope<T>): T {
  if (envelope.success === false) {
    throw new Error(envelope.message || 'The request could not be completed.');
  }
  return envelope.data;
}

const path = (id: string) => `/tasks/${encodeURIComponent(id)}`;

/** HTTP implementation. Used only when VITE_API_URL is configured. */
export const httpTasksApi: TasksApi = {
  async list() {
    const { data } = await apiClient.get<ApiEnvelope<TaskRecord[]>>('/tasks');
    return unwrap(data);
  },

  async get(id) {
    const { data } = await apiClient.get<ApiEnvelope<TaskRecord>>(path(id));
    return unwrap(data);
  },

  async create(input: TaskDraft) {
    const { data } = await apiClient.post<ApiEnvelope<TaskRecord>>('/tasks', input);
    return unwrap(data);
  },

  async update(id, patch: Partial<TaskDraft>) {
    const { data } = await apiClient.patch<ApiEnvelope<TaskRecord>>(path(id), patch);
    return unwrap(data);
  },

  async remove(id) {
    await apiClient.delete(path(id));
  },

  async addComment(taskId: string, input: NewComment) {
    const { data } = await apiClient.post<ApiEnvelope<TaskComment>>(
      `${path(taskId)}/comments`,
      input,
    );
    return unwrap(data);
  },

  async addProgressUpdate(taskId: string, input: NewProgressUpdate) {
    const { data } = await apiClient.post<ApiEnvelope<ProgressUpdate>>(
      `${path(taskId)}/progress`,
      input,
    );
    return unwrap(data);
  },
};
