import type { Task } from "../../Task";

export interface TaskState {
    tasks: Task[];
    selectedTask?: Task;
    //    length: number;
}