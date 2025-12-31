import type { Task } from "../../Task";

export type AddTaskPayload = Omit<Task, 'id' | 'createdAt' | 'updatedAt'>