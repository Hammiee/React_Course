import type { Action, Recipe } from "../context/types";
//import { useRecipeContext } from "../context/useRecipeContext";

type RecipeItemProps = {
    recipe: Recipe
    dispatch: React.Dispatch<Action>
}

export default function RecipeItem({ recipe, dispatch }:  RecipeItemProps ) {
  //const { dispatch } = useRecipeContext();
  //  recipe bierz tez z kontekstu, a przekazuj tylko id
  //    albo przekaz dispatch tez z gory a tu tylko uzywaj

  return (
    <div className={`card ${recipe.favorite ? "fav" : ""}`}>
      <h3>{recipe.title}</h3>
      <p className="content">{recipe.content}</p>

      <div className="actions">
        <button onClick={() => dispatch({ type: "TOGGLE_FAVORITE", payload: recipe.id })}>
          ☆
        </button>
        <button onClick={() => dispatch({ type: "DELETE", payload: recipe.id })}>
          🗑
        </button>
      </div>
    </div>
  );
}