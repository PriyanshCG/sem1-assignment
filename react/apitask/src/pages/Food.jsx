import { useEffect, useState } from 'react'
import Card from '../components/Card'

function Food() {
  const [foods, setFoods] = useState([])

  useEffect(() => {
    fetch('https://www.themealdb.com/api/json/v1/1/search.php?s=')
      .then(res => res.json())
      .then(data => setFoods(data.meals))
  }, [])

  return (
    <div className="container">
      <h2>Food Items</h2>
      <div className="grid">
        {foods?.map(food => (
          <Card
            key={food.idMeal}
            image={food.strMealThumb}
            title={food.strMeal}
          />
        ))}
      </div>
    </div>
  )
}

export default Food
