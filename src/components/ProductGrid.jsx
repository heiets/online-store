import ProductCard from './ProductCard'

export default function ProductGrid({ products, cartItems, onAdd }) {
  const cartIds = new Set(cartItems.map(item => item.id))

  return (
    <div>
      <h2 className="text-xl font-semibold text-gray-700 mb-4">Products</h2>
      <div className="grid grid-cols-2 xl:grid-cols-3 gap-4">
        {products.map(product => (
          <ProductCard
            key={product.id}
            product={product}
            added={cartIds.has(product.id)}
            onAdd={onAdd}
          />
        ))}
      </div>
    </div>
  )
}
