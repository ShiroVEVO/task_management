import type { Category } from "@/types/Category";

export type AddCategoryPayload = Omit<Category, 'id'>;