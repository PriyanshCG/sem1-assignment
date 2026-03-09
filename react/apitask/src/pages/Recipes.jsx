import { useEffect, useState } from 'react'
import Card from '../components/Card'

function Recipes() {
  const [recipes, setRecipes] = useState([])

  useEffect(() => {
    fetch('https://www.themealdb.com/api/json/v1/1/search.php?s=chicken')
      .then(res => res.json())
      .then(data => setRecipes(data.meals))
  }, [])

  return (
    <div className="container">
      <h2>Recipes</h2>
      <div className="grid">
        {recipes?.map(r => (
          <Card
            key={r.idMeal}
            image={r.strMealThumb}
            title={r.strMeal}
          />
        ))}
      </div>
    </div>
  )
}

export default Recipes
