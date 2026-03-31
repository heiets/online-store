import { useState } from 'react'
import ProductGrid from './components/ProductGrid'
import Cart from './components/Cart'

const PRODUCTS = [
  { id: 1, name: 'Avocado', price: 4, emoji: '🥑' },
  { id: 2, name: 'Blueberries', price: 6, emoji: '🫐' },
  { id: 3, name: 'Croissant', price: 3, emoji: '🥐' },
  { id: 4, name: 'Cheddar Cheese', price: 8, emoji: '🧀' },
  { id: 5, name: 'Salmon Fillet', price: 18, emoji: '🐟' },
  { id: 6, name: 'Olive Oil', price: 14, emoji: '🫒' },
  { id: 7, name: 'Dark Chocolate', price: 5, emoji: '🍫' },
  { id: 8, name: 'Almond Butter', price: 11, emoji: '🥜' },
  { id: 9, name: 'Mango', price: 7, emoji: '🥭' },
  { id: 10, name: 'Truffle Pasta', price: 22, emoji: '🍝' },
]

export default function App() {
  const [cartItems, setCartItems] = useState([])

  function addToCart(product) {
    setCartItems(prev => [...prev, product])
  }

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col">
      <header className="bg-white border-b border-gray-200 px-6 py-4">
        <h1 className="text-2xl font-bold text-gray-800">Fresh Market</h1>
      </header>
      <div className="flex flex-1 overflow-hidden">
        <main className="w-4/5 p-6 overflow-y-auto">
          <ProductGrid
            products={PRODUCTS}
            cartItems={cartItems}
            onAdd={addToCart}
          />
        </main>
        <aside className="w-1/5 bg-white border-l border-gray-200 flex flex-col">
          <Cart cartItems={cartItems} />
        </aside>
      </div>
    </div>
  )
}
