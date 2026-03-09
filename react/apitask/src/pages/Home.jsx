function Home({ setPage }) {
  return (
    <div className="container">
      <h1>API Explorer App</h1>
      <p>
        This project demonstrates React routing concepts and API integration
        without using any external routing library.
      </p>

      <div className="grid">
        <div
          className="card home-card"
          onClick={() => setPage('food')}
        >
          <h3>🍔 Food API</h3>
          <p>Explore delicious food items</p>
        </div>

        <div
          className="card home-card"
          onClick={() => setPage('products')}
        >
          <h3>🛒 Products API</h3>
          <p>Browse online store products</p>
        </div>

        <div
          className="card home-card"
          onClick={() => setPage('movies')}
        >
          <h3>🎬 Movies API</h3>
          <p>Discover popular movies</p>
        </div>

        <div
          className="card home-card"
          onClick={() => setPage('recipes')}
        >
          <h3>🍳 Recipes API</h3>
          <p>Find tasty recipes</p>
        </div>
      </div>
    </div>
  )
}

export default Home
