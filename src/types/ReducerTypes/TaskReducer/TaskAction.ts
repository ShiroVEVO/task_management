import type { AddTaskPayload } from "./AddTaskPayload";
import type { UpdateTaskPayload } from "./UpdateTaskPayload";

export type TaskAction =
    | { type: 'ADD_TASK', payload: AddTaskPayload }
    | { type: 'UPDATE_TASK', payload: UpdateTaskPayload }
    | { type: 'DELETE_TASK', payload: string }
    | { type: 'UPDATE_TASK_STATUS', payload: UpdateTaskPayload };
