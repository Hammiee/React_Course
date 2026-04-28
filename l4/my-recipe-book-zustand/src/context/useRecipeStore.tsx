import { create } from "zustand";
import {persist} from "zustand/middleware"

export interface Recipe {
    id: string;
    title: string;
    content: string;
    favorite: boolean;
}

interface RecipeState {
    recipes: Recipe[];
    showFavorites: boolean;
    search: string;

    addRecipe: (title: string, content: string) => void;
    deleteRecipe: (id: string) => void;
    toggleFavorite: (id: string) => void;
    setSearch: (value: string) => void;
    toggleFilter: () => void;
}

const initialRecipes: Recipe[] = [
    {
        id: crypto.randomUUID(),
        title: "Omlet mleczna kanapka",
        content: `biszkopt do „kanapki”:
    -2 jajka
    -2 łyżki erytrolu

białka oddziel od żółtek, ubij białka na sztywno z erytrolem
    -3-5 myszek mleka
    -1/2 łyżeczki PDP
    -2-3 łyżki soku z cytryny
    -2 łyżki mąki orkiszowej jasnej
    -1 łyżeczka kakao gorzkiego
    -olej do smażenia

biały krem:
    -100-120g twarogu
    -1/2 opakowania (75g) waniliowego skyru
    -1 łyżka erytrolu
    -kilka kropli aromatu pomarańczowego`,
        favorite:false,
    },
    {
        id: crypto.randomUUID(),
        title: "Cheesecake",
        content: `500g cream cheese (room temp)
100g (1/2 cup) caster sugar
1/2 vanilla pod (I’m using @vanilla_trading_malaysia *Red Vanilla)
370ml (1 1/2 cup) whipping cream (room temp)
3 large eggs (room temp)
24g (3 tbsp) all-purpose flour

120ml (1/2 cup) whipping cream
120ml (1/2 cup) whole milk
25g (2 tbsp) sugar
1/4 tsp salt
2 egg yolks
150g dark chocolate

*I use 8”x4” loaf pan for this recipe
*I bake them at 220°C for 30 minutes for that creamy centre. Bake 5-10 minutes longer if you prefer your cheesecake more firm.`,
        favorite: true,
    },
    {
        id: crypto.randomUUID(),
        title: "Mayak Eggs",
        content: `For 5-6soft boiled eggs
(Marinated sauce)
1tbsp of chill flakes
1clove of garlic (minced)
Green onions
1-2tbsp of sesame seeds
1tbsp of honey (you can also use sugar, maple syrup)
2tbsp of heated neutral oil
100ml of soy sauce
100ml of water

1. Make soft-boiled eggs
In a pot, bring water to boil
Once it’s boiled, add eggs and cook for 6 minutes
Take eggs out and put in cold water (ice cube in it)
Peel the egg shells

2. In a heat proof container, add chill fakes, minced garlic, chopped green onions, sesame seeds, and honey.
Pour heated neutral oil and mix everything well.
Add soy sauce, water and mix again.
Add soft boiled eggs
Marinate for overnight

3. Enjoy with rice! `,
        favorite: false,
    }
]

export const useRecipeStore = create<RecipeState>()(
    persist(
        (set) => ({
            recipes: initialRecipes,
            showFavorites: false,
            search: "",

            addRecipe: (title, content) =>
                set((state) => ({
                recipes: [
                    ...state.recipes,
                    {
                    id: crypto.randomUUID(),
                    title,
                    content,
                    favorite: false,
                    },
                ],
                })),

            deleteRecipe: (id) =>
                set((state) => ({
                recipes: state.recipes.filter((r) => r.id !== id),
                })),

            toggleFavorite: (id) =>
                set((state) => ({
                recipes: state.recipes.map((r) =>
                    r.id === id ? { ...r, favorite: !r.favorite } : r
                ),
                })),

            setSearch: (value) => set({ search: value }),

            toggleFilter: () =>
                set((state) => ({
                showFavorites: !state.showFavorites,
                })),
        }),
        {name: "recipes",},
));