import type { TaskAction } from "@/types/ReducerTypes/TaskAction"
import type { TaskState } from "@/types/ReducerTypes/TaskState"
import type { Task } from "@/types/Task";
import { generateId } from "@/util/generateId";

export const taskReducer = (state: TaskState, action: TaskAction): TaskState => {
    switch (action.type) {
        case 'ADD_TASK': {
            const now: string = new Date().toISOString();
            const newTask: Task = {
                ...action.payload,
                id: generateId(),
                createdAt: now,
                updatedAt: now,
            };
            const newState: TaskState = {
                ...state,
                tasks: [...state.tasks, newTask]
            };
            return newState;
        }

        case 'UPDATE_TASK': {
            const newState: TaskState = {
                ...state,
                tasks: state.tasks.map(task => task.id === action.payload.id ? {
                    ...task,
                    ...action.payload.updates,
                    updatedAt: new Date().toISOString()
                } : task),
            }
            return newState;
        }

        case 'DELETE_TASK': {
            const newState = {
                ...state,
                tasks: state.tasks.filter(task => task.id !== action.payload)
            }
            return newState;
        }

        case 'UPDATE_TASK_STATUS':
            return state;
        default:
            return state;
    }
}