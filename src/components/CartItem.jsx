export default function CartItem({ item }) {
  return (
    <div className="flex items-center justify-between py-2 border-b border-gray-100 last:border-0">
      <span className="text-sm text-gray-700">{item.name}</span>
      <span className="text-sm font-semibold text-green-600">${item.price}</span>
    </div>
  )
}
