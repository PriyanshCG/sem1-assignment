function Navbar({ setPage }) {
  return (
    <nav className="navbar">
      <button onClick={() => setPage('home')}>Home</button>
      <button onClick={() => setPage('food')}>Food</button>
      <button onClick={() => setPage('products')}>Products</button>
      <button onClick={() => setPage('movies')}>Movies</button>
      <button onClick={() => setPage('recipes')}>Recipes</button>
    </nav>
  )
}

export default Navbar
