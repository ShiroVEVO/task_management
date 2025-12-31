import type { TaskAction } from "@/types/ReducerTypes/TaskReducer/TaskAction"
import type { TaskState } from "@/types/ReducerTypes/TaskReducer/TaskState"
import type { Task } from "@/types/Task";
import { generateId } from "@/util/generateId";
import { getTasks } from "@/util/getTask";

export const TaskReducer = (state: TaskState, action: TaskAction): TaskState => {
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

        case 'UPDATE_TASK_STATUS': {
            const newState = {
                ...state,
                tasks: state.tasks.map(task => task.id === action.payload.id ? {
                    ...task,
                    ...action.payload.updates,
                    updatedAt: new Date().toISOString(),
                    completedAt: action.payload.updates.status === 'DONE' ? new Date().toISOString() : task.completedAt,
                } : task),
            }
            return newState;
        }

        default:
            return state;
    }
}

export const getInitialTaskState = (): TaskState => ({
    tasks: getTasks(),
});