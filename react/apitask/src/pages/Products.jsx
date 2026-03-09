import { useEffect, useState } from 'react'
import Card from '../components/Card'

function Products() {
  const [products, setProducts] = useState([])

  useEffect(() => {
    fetch('https://fakestoreapi.com/products')
      .then(res => res.json())
      .then(data => setProducts(data))
  }, [])

  return (
    <div className="container">
      <h2>Products</h2>
      <div className="grid">
        {products.map(p => (
          <Card
            key={p.id}
            image={p.image}
            title={p.title}
            description={`₹ ${p.price}`}
          />
        ))}
      </div>
    </div>
  )
}

export default Products
