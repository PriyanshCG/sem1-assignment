import { useEffect, useState } from "react"

function Assignment6() {
  const [products, setProducts] = useState([])
  const [search, setSearch] = useState("")

  useEffect(() => {
    fetch("https://fakestoreapi.com/products")
      .then(res => res.json())
      .then(data => setProducts(data))
  }, [])

  const filtered = products.filter(p =>
    p.title.toLowerCase().includes(search.toLowerCase())
  )

  return (
    <>
      <input
        type="text"
        placeholder="Search products..."
        value={search}
        onChange={e => setSearch(e.target.value)}
      />

      <div className="grid">
        {filtered.map(product => (
          <div key={product.id} className="card product-card">
            <h3>{product.title}</h3>
            <p>₹ {product.price}</p>
            <span className="tag">{product.category}</span>
          </div>
        ))}
      </div>
    </>
  )
}

export default Assignment6
