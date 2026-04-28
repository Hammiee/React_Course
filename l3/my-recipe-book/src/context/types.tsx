export interface Recipe {
    id: string;
    title: string;
    content: string;
    favorite: boolean;
}

export interface State {
    recipes: Recipe[];
    showFavorites: boolean;
    search: string;
}

export type Action =
    | { type: "ADD"; payload: { title: string; content: string } }
    | { type: "DELETE"; payload: string }
    | { type: "TOGGLE_FAVORITE"; payload: string }
    | { type: "SET_SEARCH"; payload: string }
    | { type: "TOGGLE_FILTER" };