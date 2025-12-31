import type { CategoryAction } from "@/types/ReducerTypes/CategoryReducer/CategoryAction";
import type { CategoryState } from "@/types/ReducerTypes/CategoryReducer/CategoryState";
import { generateId } from "@/util/generateId";
import { getCategories } from "@/util/getCategories";

export const CategoryReducer = (state: CategoryState, action: CategoryAction) => {
    switch (action.type) {
        case 'ADD_CATEGORY': {
            const newState: CategoryState = {
                ...state,
                categories: [...state.categories, {
                    ...action.payload,
                    id: generateId(),
                }]
            }
            return newState;
        }

        case 'UPDATE_CATEGORY': {
            const newState: CategoryState = {
                ...state,
                categories: state.categories.map(category => category.id === action.payload.id ? {
                    ...category,
                    ...action.payload.updates,
                } : category),
            }
            return newState;
        }

        case 'DELETE_CATEGORY': {
            const newState: CategoryState = {
                ...state,
                categories: state.categories.filter(category => category.id !== action.payload)
            }
            return newState;
        }

        case 'GET_CATEGORY_BY_ID': {
            const newState: CategoryState = {
                ...state,
                selectedCategory: state.categories.find(category => category.id === action.payload)
            };
            return newState;
        }

        default:
            return state;
    }
}

export const getInitialCategoryState = (): CategoryState => ({
    categories: getCategories(),
});
