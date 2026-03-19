import Link from 'next/link'

export default function AdminProducts() {
  return (
    <div>
      <div className="flex justify-between items-center mb-8">
        <h1 className="text-2xl font-bold text-white">Products</h1>
        <button className="bg-[#FF6B35] text-white px-4 py-2 rounded-lg font-medium">
          Add Product
        </button>
      </div>

      <div className="bg-gray-800 rounded-xl border border-gray-700 p-8 text-center">
        <p className="text-gray-400">
          Product management is handled in Supabase and Sanity. 
          Add products directly in the Supabase dashboard or connect a vendor API.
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
