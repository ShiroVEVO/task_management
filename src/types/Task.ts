import type { RecurrenceRule } from "./RecurrenceRule";
import type { TaskStatus } from "./TaskStatus";

export interface Task {
    id: string;
    title: string;
    description: string;
    categoryId: string;
    status: TaskStatus;
    startDate: string; // ISO date string
    startTime: string; // HH:mm format
    endDate: string; // ISO date string
    endTime: string; // HH:mm format
    recurrence?: RecurrenceRule;
    createdAt: string;
    updatedAt: string;
    completedAt?: string;
}