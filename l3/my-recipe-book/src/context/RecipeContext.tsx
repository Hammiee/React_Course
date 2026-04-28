import { createContext } from "react";
import type { State, Action} from './types'

interface ContextType {
    state: State;
    dispatch: React.Dispatch<Action>;
}

export const RecipeContext = createContext<ContextType | undefined>(undefined);
