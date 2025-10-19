import React, { useEffect, useState } from 'react'
import { getProducts, createOrder } from '../api.js'
import ProductCard from '../components/ProductCard.jsx'

export default function Products() {
  const [products, setProducts] = useState([])

  useEffect(() => {
    getProducts().then(setProducts).catch(console.error)
  }, [])

  const handleBuy = async (product) => {
    try {
      await createOrder({ productId: product.id, quantity: 1 })
      alert('Order created successfully!')
    } catch (err) {
      alert('Failed to create order')
    }
  }

  return (
    <div className="container">
      <h2>Products</h2>
      <div className="grid">
        {products.map((p) => (
          <ProductCard key={p.id} product={p} onBuy={handleBuy} />
        ))}
      </div>
    </div>
  )
}
