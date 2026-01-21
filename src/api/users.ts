import apiClient from './client';
import { User, CreateUserRequest, UpdateUserRequest } from './types';

const BASE_PATH = '/api/users';

export const getUsers = async (): Promise<User[]> => {
  const response = await apiClient.get<User[]>(BASE_PATH);
  return response.data;
};

export const getUserById = async (id: string): Promise<User> => {
  const response = await apiClient.get<User>(`${BASE_PATH}/${id}`);
  return response.data;
};

export const createUser = async (data: CreateUserRequest): Promise<User> => {
  const response = await apiClient.post<User>(BASE_PATH, data);
  return response.data;
};

export const updateUser = async (id: string, data: UpdateUserRequest): Promise<User> => {
  const response = await apiClient.put<User>(`${BASE_PATH}/${id}`, data);
  return response.data;
};

export const deleteUser = async (id: string): Promise<void> => {
  await apiClient.delete(`${BASE_PATH}/${id}`);
};
