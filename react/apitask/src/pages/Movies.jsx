import { useEffect, useState } from 'react'
import Card from '../components/Card'

function Movies() {
  const [movies, setMovies] = useState([])

  useEffect(() => {
    fetch('https://api.tvmaze.com/shows')
      .then(res => res.json())
      .then(data => setMovies(data.slice(0, 12)))
  }, [])

  return (
    <div className="container">
      <h2>Movies</h2>
      <div className="grid">
        {movies.map(m => (
          <Card
            key={m.id}
            image={m.image?.medium}
            title={m.name}
            description={`Rating: ${m.rating.average || 'N/A'}`}
          />
        ))}
      </div>
    </div>
  )
}

export default Movies
