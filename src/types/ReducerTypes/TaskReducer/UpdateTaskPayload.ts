import type { Task } from "../../Task";

export type UpdateTaskPayload = { id: string, updates: Partial<Task> }

