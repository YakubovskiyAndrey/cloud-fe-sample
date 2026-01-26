export enum TaskStatus {
  PENDING = 'PENDING',
  IN_PROGRESS = 'IN_PROGRESS',
  COMPLETED = 'COMPLETED',
  CANCELLED = 'CANCELLED',
  ON_HOLD = 'ON_HOLD',
}

export interface Task {
  id: number;
  userId: string;
  title: string;
  status: TaskStatus;
}

export interface TaskWithUser extends Task {
  user: User;
}

export interface CreateTaskRequest {
  userId: string;
  title: string;
}

export interface UpdateTaskStatusRequest {
  status: TaskStatus;
}

export interface User {
  id: string;
  name: string;
  email: string;
}

export interface CreateUserRequest {
  name: string;
  email: string;
}

export interface UpdateUserRequest {
  name: string;
  email: string;
}
