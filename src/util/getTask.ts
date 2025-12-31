import type { Task } from "@/types/Task";
import { TASKS_KEY } from "./Keys";

export const getTasks = (): Task[] => {
    try {
        const data = localStorage.getItem(TASKS_KEY);
        return data ? JSON.parse(data) : [];
    } catch {
        return [];
    }
}