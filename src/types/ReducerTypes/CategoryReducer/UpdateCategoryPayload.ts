import type { Category } from "@/types/Category";

export type UpdateCategoryPayload = {
    id: string;
    updates: Partial<Category>;
}