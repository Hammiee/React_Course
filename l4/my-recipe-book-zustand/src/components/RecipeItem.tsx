import { useShallow } from "zustand/shallow";
import type { Recipe } from "../context/useRecipeStore";
import { useRecipeStore } from "../context/useRecipeStore";
//import { useRecipeContext } from "../context/useRecipeContext";

type RecipeItemProps = {
  recipe: Recipe;
};

export default function RecipeItem( {recipe} :  RecipeItemProps ) {
  //const { dispatch } = useRecipeContext();
  //  recipe bierz tez z kontekstu, a przekazuj tylko id
  //    albo przekaz dispatch tez z gory a tu tylko uzywaj
  const { toggleFavorite, deleteRecipe } = useRecipeStore(useShallow(store => ({toggleFavorite: store.toggleFavorite, deleteRecipe: store.deleteRecipe})));

  return (
    <div className={`card ${recipe.favorite ? "fav" : ""}`}>
      <h3>{recipe.title}</h3>
      <p className="content">{recipe.content}</p>

      <div className="actions">
        <button onClick={() => toggleFavorite(recipe.id) }>
          ☆
        </button>
        <button onClick={() =>  deleteRecipe(recipe.id) }>
          🗑
        </button>
      </div>
    </div>
  );
}