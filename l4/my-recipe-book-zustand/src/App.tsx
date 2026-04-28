import './App.css'
import AddRecipeForm from './components/AddRecipeForm'
import Filters from './components/Filters'
import RecipeList from './components/RecipeList'

function App() {

  return (
      <div className="container">
        <h1>Ksiazka kucharska</h1>
        <AddRecipeForm />
        <Filters />
        <RecipeList />
      </div>
  )
}

export default App
