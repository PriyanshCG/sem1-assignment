import { useState } from 'react'
import Navbar from './components/Navbar'
import Home from './pages/Home'
import Food from './pages/Food'
import Products from './pages/Products'
import Movies from './pages/Movies'
import Recipes from './pages/Recipes'

function App() {
  const [page, setPage] = useState('home')

  return (
    <>
      <Navbar setPage={setPage} />

      {page === 'home' && <Home setPage={setPage} />}
      {page === 'food' && <Food />}
      {page === 'products' && <Products />}
      {page === 'movies' && <Movies />}
      {page === 'recipes' && <Recipes />}
    </>
  )
}

export default App
