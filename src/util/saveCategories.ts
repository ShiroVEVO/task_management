import type { Category } from "@/types/Category";
import { CATEGORIES_KEY } from "./Keys";

export function saveCategories(categories: Category[]): void {
    localStorage.setItem(CATEGORIES_KEY, JSON.stringify(categories));
}