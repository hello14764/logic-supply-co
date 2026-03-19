import Link from 'next/link'

export default function AdminOrders() {
  return (
    <div>
      <div className="flex justify-between items-center mb-8">
        <h1 className="text-2xl font-bold text-white">Orders</h1>
        <button className="bg-[#FF6B35] text-white px-4 py-2 rounded-lg font-medium">
          Refresh
        </button>
      </div>

      <div className="bg-gray-800 rounded-xl border border-gray-700 overflow-hidden">
        <table className="w-full">
          <thead className="bg-gray-700">
            <tr>
              <th className="text-left text-gray-300 px-6 py-3">Order ID</th>
              <th className="text-left text-gray-300 px-6 py-3">Customer</th>
              <th className="text-left text-gray-300 px-6 py-3">Date</th>
              <th className="text-left text-gray-300 px-6 py-3">Total</th>
              <th className="text-left text-gray-300 px-6 py-3">Status</th>
              <th className="text-left text-gray-300 px-6 py-3">Actions</th>
            </tr>
          </thead>
          <tbody className="text-gray-300">
            <tr className="border-t border-gray-700">
              <td colSpan={6} className="px-6 py-8 text-center text-gray-500">
                No orders yet. Orders will appear here when customers complete checkout.
              </td>
            </tr>
          </tbody>
        </table>
      </div>

      <div className="mt-6">
        <Link href="/admin" className="text-[#FF6B35] hover:underline">
          ← Back to Dashboard
        </Link>
      </div>
    </div>
  )
}
