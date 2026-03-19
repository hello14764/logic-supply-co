import Link from 'next/link'

export default function AdminDashboard() {
  return (
    <div>
      <h1 className="text-3xl font-bold text-white mb-8">Dashboard</h1>
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        {/* Stats Cards */}
        <div className="bg-gray-800 rounded-xl p-6 border border-gray-700">
          <p className="text-gray-400 text-sm">Total Orders</p>
          <p className="text-3xl font-bold text-white mt-2">0</p>
        </div>
        <div className="bg-gray-800 rounded-xl p-6 border border-gray-700">
          <p className="text-gray-400 text-sm">Pending Orders</p>
          <p className="text-3xl font-bold text-yellow-500 mt-2">0</p>
        </div>
        <div className="bg-gray-800 rounded-xl p-6 border border-gray-700">
          <p className="text-gray-400 text-sm">Products</p>
          <p className="text-3xl font-bold text-[#FF6B35] mt-2">3</p>
        </div>
        <div className="bg-gray-800 rounded-xl p-6 border border-gray-700">
          <p className="text-gray-400 text-sm">Revenue</p>
          <p className="text-3xl font-bold text-[#00D4AA] mt-2">$0</p>
        </div>
      </div>

      {/* Quick Links */}
      <h2 className="text-xl font-bold text-white mb-4">Quick Actions</h2>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Link href="/admin/orders" className="bg-gray-800 p-6 rounded-xl border border-gray-700 hover:border-[#FF6B35] transition-colors">
          <h3 className="text-white font-semibold">Manage Orders</h3>
          <p className="text-gray-400 text-sm mt-1">View and process customer orders</p>
        </Link>
        <Link href="/admin/products" className="bg-gray-800 p-6 rounded-xl border border-gray-700 hover:border-[#FF6B35] transition-colors">
          <h3 className="text-white font-semibold">Manage Products</h3>
          <p className="text-gray-400 text-sm mt-1">Add or edit products in catalog</p>
        </Link>
        <Link href="/admin/pos" className="bg-gray-800 p-6 rounded-xl border border-gray-700 hover:border-[#FF6B35] transition-colors">
          <h3 className="text-white font-semibold">Generate POs</h3>
          <p className="text-gray-400 text-sm mt-1">Create vendor purchase orders</p>
        </Link>
      </div>
    </div>
  )
}
