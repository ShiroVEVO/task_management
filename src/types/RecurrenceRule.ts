export interface RecurrenceRule {
    type: 'INTERVAL' | 'WEEKDAYS' | 'MONTHLY';
    interval?: number; // Every X days/weeks/months
    intervalUnit?: 'DAYS' | 'WEEKS' | 'MONTHS';
    weekdays?: number[]; // 0-6 (Sunday-Saturday)
    monthDays?: number[]; // 1-31
    startDate: string; // ISO date string
    endDate?: string; // ISO date string, optional
}