import { useRecipeContext } from "../context/useRecipeContext";
import RecipeItem from "./RecipeItem";

export default function RecipeList() {
  const { state, dispatch } = useRecipeContext();

  const filtered = state.recipes
    .filter(r =>
      r.title.toLowerCase().includes(state.search.toLowerCase()) ||
      r.content.toLowerCase().includes(state.search.toLowerCase())
    )
    .filter(r => (state.showFavorites ? r.favorite : true));

  return (
    <div className="list">
      {filtered.map(r => (
        <RecipeItem key={r.id} recipe={r} dispatch={dispatch} />
      ))}
    </div>
  );
}