import type { Category } from "@/types/Category";
import { CATEGORIES_KEY } from "./Keys";

export const getCategories = (): Category[] => {
    // Default Categories
    const DEFAULT_CATEGORIES: Category[] = [
        { id: '1', name: 'Work', color: '#FF5733' },
    ];

    try {
        const data = localStorage.getItem(CATEGORIES_KEY);
        if (data) {
            return JSON.parse(data);
        }
        return DEFAULT_CATEGORIES;
    } catch {
        return DEFAULT_CATEGORIES;
    }
}