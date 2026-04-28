import type { Action, State } from "./types";

export function recipeReducer(state: State, action: Action): State {
    switch(action.type) {
        case "ADD":
            return {
                ...state,
                recipes: [
                    ...state.recipes,
                    {
                        id: crypto.randomUUID(),
                        title: action.payload.title,
                        content: action.payload.content,
                        favorite:false,
                    },
                ],
            };

        case "DELETE":
            return {
                ...state,
                recipes: state.recipes.filter(r => r.id !== action.payload),
            };

        case "TOGGLE_FAVORITE":
            return {
                ...state,
                recipes: state.recipes.map(r =>
                    r.id === action.payload ? {...r, favorite: !r.favorite} : r
                ),
            };

        case "SET_SEARCH":
            return { ...state, search: action.payload};

        case "TOGGLE_FILTER":
            return { ...state, showFavorites: !state.showFavorites};

        default:
            return state;
    }
}