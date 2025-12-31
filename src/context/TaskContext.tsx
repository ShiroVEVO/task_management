import { CategoryReducer, getInitialCategoryState } from '@/reducers/CategoryReducer';
import { getInitialTaskState, TaskReducer } from '@/reducers/TaskReducer';
import type { Category } from '@/types/Category';
import type { AddCategoryPayload } from '@/types/ReducerTypes/CategoryReducer/AddCategoryPayload';
import type { UpdateCategoryPayload } from '@/types/ReducerTypes/CategoryReducer/UpdateCategoryPayload';
import type { AddTaskPayload } from '@/types/ReducerTypes/TaskReducer/AddTaskPayload';
import type { UpdateTaskPayload } from '@/types/ReducerTypes/TaskReducer/UpdateTaskPayload';
import type { Task } from '@/types/Task';
import { saveCategories } from '@/util/saveCategories';
import { saveTasks } from '@/util/saveTasks';
import { createContext, useEffect, useReducer, type PropsWithChildren } from 'react'

interface TaskContextProps {
    tasks: Task[];
    categories: Category[];
    addTask: (payload: AddTaskPayload) => void;
    updateTask: (payload: UpdateTaskPayload) => void;
    deleteTask: (payload: string) => void;
    updateTaskStatus: (payload: UpdateTaskPayload) => void;
    addCategory: (payload: AddCategoryPayload) => void;
    updateCategory: (payload: UpdateCategoryPayload) => void;
    deleteCategory: (payload: string) => void;
    getTaskById: (id: string) => Task | undefined;
    getCategoryById: (id: string) => Category | undefined;
}
export const TaskContext = createContext({} as TaskContextProps);

const TaskContextProvider = ({ children }: PropsWithChildren) => {
    const [taskState, taskDispatch] = useReducer(TaskReducer, getInitialTaskState());
    const [categoryState, categoryDispatch] = useReducer(CategoryReducer, getInitialCategoryState());

    const { tasks } = taskState;
    const { categories } = categoryState;

    // Save tasks whenever they change
    useEffect(() => {
        if (tasks.length > 0 || localStorage.getItem('taskmanager_tasks')) {
            saveTasks(tasks);
        }
    }, [tasks]);

    // Save categories whenever they change
    useEffect(() => {
        if (categories.length > 0) {
            saveCategories(categories);
        }
    }, [categories]);

    const addTask = (payload: AddTaskPayload) => {
        taskDispatch({ type: 'ADD_TASK', payload });
    }

    const updateTask = (payload: UpdateTaskPayload) => {
        taskDispatch({ type: 'UPDATE_TASK', payload });
    }

    const deleteTask = (payload: string) => {
        taskDispatch({ type: 'DELETE_TASK', payload });
    }

    const updateTaskStatus = (payload: UpdateTaskPayload) => {
        taskDispatch({ type: 'UPDATE_TASK_STATUS', payload });
    }

    const getTaskById = (id: string) => {
        return tasks.find(task => task.id === id);
    }

    const addCategory = (payload: AddCategoryPayload) => {
        categoryDispatch({ type: 'ADD_CATEGORY', payload });
    }

    const updateCategory = (payload: UpdateCategoryPayload) => {
        categoryDispatch({ type: 'UPDATE_CATEGORY', payload });
    }

    const deleteCategory = (payload: string) => {
        categoryDispatch({ type: 'DELETE_CATEGORY', payload });
    }

    const getCategoryById = (id: string) => {
        return categories.find(category => category.id === id);
    }

    return (
        <TaskContext value={{
            tasks,
            categories,
            addTask,
            updateTask,
            deleteTask,
            updateTaskStatus,
            getTaskById,
            addCategory,
            updateCategory,
            deleteCategory,
            getCategoryById,
        }}>
            {children}
        </TaskContext>
    )
}

export default TaskContextProvider;
