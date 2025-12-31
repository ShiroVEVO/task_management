import type { AddCategoryPayload } from "./AddCategoryPayload";
import type { UpdateCategoryPayload } from "./UpdateCategoryPayload";

export type CategoryAction =
    | { type: 'ADD_CATEGORY', payload: AddCategoryPayload }
    | { type: 'DELETE_CATEGORY', payload: string }
    | { type: 'UPDATE_CATEGORY', payload: UpdateCategoryPayload }
    | { type: 'GET_CATEGORY_BY_ID', payload: string };