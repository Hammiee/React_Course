import { useRecipeStore } from "../context/useRecipeStore";

export default function Filters() {
  const { search, showFavorites, setSearch, toggleFilter } = useRecipeStore();//could use different contexts for filters and recipes to separate them

  return (
    <div className="filters">
      <input
        placeholder="Find..."
        value={search}
        onChange={e => setSearch(e.target.value)}
      />

      <label>
        <input
          type="checkbox"
          checked={showFavorites}
          onChange={toggleFilter}
        />
        Show only favorites
      </label>
    </div>
  );
}