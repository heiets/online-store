export default function ProductCard({ product, added, onAdd }) {
  return (
    <div className="bg-white rounded-2xl border border-gray-200 p-5 flex flex-col gap-3 shadow-sm hover:shadow-md transition-shadow">
      <div className="text-4xl text-center py-4">{product.emoji}</div>
      <div className="flex-1">
        <h2 className="text-lg font-semibold text-gray-800">{product.name}</h2>
        <p className="text-green-600 font-bold text-xl mt-1">${product.price}</p>
      </div>
      <button
        onClick={() => onAdd(product)}
        disabled={added}
        className={`w-full py-2 px-4 rounded-xl font-medium transition-colors ${
          added
            ? 'bg-gray-100 text-gray-400 cursor-not-allowed'
            : 'bg-green-500 hover:bg-green-600 text-white cursor-pointer'
        }`}
      >
        {added ? 'Added' : 'Add to Cart'}
      </button>
    </div>
  )
}
