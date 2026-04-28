import { useRecipeContext } from "../context/useRecipeContext";

export default function Filters() {
  const { state, dispatch } = useRecipeContext();//could use different contexts for filters and recipes to separate them

  return (
    <div className="filters">
      <input
        placeholder="Find..."
        value={state.search}
        onChange={e =>
          dispatch({ type: "SET_SEARCH", payload: e.target.value })
        }
      />

      <label>
        <input
          type="checkbox"
          checked={state.showFavorites}
          onChange={() => dispatch({ type: "TOGGLE_FILTER" })}
        />
        Show only favorites
      </label>
    </div>
  );
}