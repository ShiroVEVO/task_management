import type { Task } from "../Task";
import type { TaskStatus } from "../TaskStatus";

export type UpdateTaskPayload = { id: string, updates: Partial<Task> }

export type UpdateTaskStatus = { id: string, status: TaskStatus }