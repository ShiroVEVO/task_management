import type { Category } from "@/types/Category";

export type CategoryState = {
    categories: Category[];
    selectedCategory?: Category;
};