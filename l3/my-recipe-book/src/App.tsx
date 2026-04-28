import './App.css'
import { RecipeProvider } from './context/RecipeProvider'
import AddRecipeForm from './components/AddRecipeForm'
import Filters from './components/Filters'
import RecipeList from './components/RecipeList'

function App() {

  return (
      <div className="container">
        <h1>Ksiazka kucharska</h1>
        <RecipeProvider>
          <AddRecipeForm />
          <Filters />
          <RecipeList />
        </RecipeProvider>
      </div>
  )
}

export default App
