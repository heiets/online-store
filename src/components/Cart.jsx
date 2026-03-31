import CartItem from './CartItem'

export default function Cart({ cartItems }) {
  const total = cartItems.reduce((sum, item) => sum + item.price, 0)

  return (
    <div className="flex flex-col h-full p-4">
      <h2 className="text-lg font-bold text-gray-800 mb-4 flex items-center gap-2">
        Cart
        {cartItems.length > 0 && (
          <span className="bg-green-500 text-white text-xs font-bold rounded-full w-5 h-5 flex items-center justify-center">
            {cartItems.length}
          </span>
        )}
      </h2>

      {cartItems.length === 0 ? (
        <div className="flex-1 flex flex-col items-center justify-center text-center text-gray-400 gap-2">
          <span className="text-4xl">🛒</span>
          <p className="text-sm">Your cart is empty</p>
        </div>
      ) : (
        <>
          <div className="flex-1 overflow-y-auto">
            {cartItems.map(item => (
              <CartItem key={item.id} item={item} />
            ))}
          </div>
          <div className="border-t border-gray-200 pt-4 mt-4">
            <div className="flex items-center justify-between">
              <span className="font-semibold text-gray-700">Total</span>
              <span className="font-bold text-xl text-green-600">${total}</span>
            </div>
            <button className="mt-3 w-full bg-green-500 hover:bg-green-600 text-white font-semibold py-2 rounded-xl transition-colors cursor-pointer">
              Checkout
            </button>
          </div>
        </>
      )}
    </div>
  )
}
