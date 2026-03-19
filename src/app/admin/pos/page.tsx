import Link from 'next/link'

export default function AdminPOs() {
  return (
    <div>
      <h1 className="text-2xl font-bold text-white mb-8">Vendor Purchase Orders</h1>

      <div className="bg-gray-800 rounded-xl border border-gray-700 p-8 text-center">
        <p className="text-gray-400 mb-4">
          Purchase Orders will be automatically generated when orders contain products from multiple vendors.
        </p>
        <p className="text-gray-500 text-sm">
          Each PO will be grouped by vendor and ready for export.
        </p>
      </div>

      <div className="mt-6">
        <Link href="/admin" className="text-[#FF6B35] hover:underline">
          ← Back to Dashboard
        </Link>
      </div>
    </div>
  )
}
