export default function ProductCard({ product, onBuy }) {
  return (
    <div className="product-card">
      <h3>{product.name}</h3>
      <p>{product.category}</p>
      <p>${product.price}</p>
      <button onClick={() => onBuy(product)}>Buy</button>
    </div>
  )
}