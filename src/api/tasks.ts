import apiClient from './client';
import { Task, CreateTaskRequest, UpdateTaskStatusRequest } from './types';

const BASE_PATH = '/api/tasks';

export const getTasks = async (): Promise<Task[]> => {
  const response = await apiClient.get<Task[]>(BASE_PATH);
  return response.data;
};

export const getTaskById = async (id: number): Promise<Task> => {
  const response = await apiClient.get<Task>(`${BASE_PATH}/${id}`);
  return response.data;
};

export const createTask = async (data: CreateTaskRequest): Promise<Task> => {
  const response = await apiClient.post<Task>(BASE_PATH, data);
  return response.data;
};

export const updateTaskStatus = async (
  id: number,
  data: UpdateTaskStatusRequest
): Promise<Task> => {
  const response = await apiClient.patch<Task>(`${BASE_PATH}/${id}/status`, data);
  return response.data;
};

export const deleteTask = async (id: number): Promise<void> => {
  await apiClient.delete(`${BASE_PATH}/${id}`);
};
