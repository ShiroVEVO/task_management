import type { Task } from "@/types/Task";
import { TASKS_KEY } from "./Keys";

export function saveTasks(tasks: Task[]): void {
    localStorage.setItem(TASKS_KEY, JSON.stringify(tasks));
}