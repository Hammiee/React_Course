import { useRecipeStore } from "../context/useRecipeStore";
import RecipeItem from "./RecipeItem";

export default function RecipeList() {
  const { recipes, search, showFavorites } = useRecipeStore();

  const filtered = recipes
    .filter(r =>
      r.title.toLowerCase().includes(search.toLowerCase()) ||
      r.content.toLowerCase().includes(search.toLowerCase())
    )
    .filter(r => (showFavorites ? r.favorite : true));

  return (
    <div className="list">
      {filtered.map(r => (
        <RecipeItem key={r.id} recipe={r} />
      ))}
    </div>
  );
}