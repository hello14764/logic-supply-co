import Link from 'next/link'
import { supabase } from '@/lib/supabase'

interface Product {
  id: string
  name: string
  slug: string
  description: string | null
  category: string | null
  base_price: number
  image_url: string | null
  logic_durability: number
  logic_softness: number
  logic_printability: number
}

async function getProducts(category?: string, search?: string) {
  let query = supabase.from('products').select('*').order('name')
  
  if (category) {
    query = query.eq('category', category)
  }
  
  if (search) {
    query = query.ilike('name', `%${search}%`)
  }
  
  const { data: products } = await query
  
  return products as Product[] || []
}

export const dynamic = 'force-dynamic'

export const metadata = {
  title: 'Products | Logic Supply Co.',
  description: 'Browse our premium custom branded merchandise.',
}

export default async function ProductsPage(props: { 
  searchParams: Promise<{ category?: string; search?: string }> 
}) {
  const searchParams = await props.searchParams
  const category = searchParams.category
  const search = searchParams.search
  const products = await getProducts(category, search)
  
  // Get all categories for filter
  const allProducts = await getProducts()
  const categories = [...new Set(allProducts.map(p => p.category).filter(Boolean))]

  return (
    <main className="min-h-screen pt-32 pb-20 px-4">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">
            {search 
              ? `Search: "${search}"` 
              : category 
                ? `${category.charAt(0).toUpperCase() + category.slice(1)}` 
                : 'Our Products'
            }
          </h1>
          <p className="text-xl text-gray-400 max-w-2xl mx-auto">
            {search 
              ? `${products.length} result${products.length !== 1 ? 's' : ''} found`
              : 'Premium custom branded merchandise. Built to last.'
            }
          </p>
        </div>

        {/* Category Filter */}
        {!search && categories.length > 0 && (
          <div className="flex flex-wrap justify-center gap-3 mb-12">
            <Link 
              href="/products"
              className={`px-4 py-2 rounded-full font-medium transition-colors ${
                !category 
                  ? 'bg-[#FF6B35] text-white' 
                  : 'bg-gray-800 text-gray-300 hover:bg-gray-700'
              }`}
            >
              All
            </Link>
            {categories.map((cat) => (
              <Link
                key={cat}
                href={`/products?category=${cat}`}
                className={`px-4 py-2 rounded-full font-medium capitalize transition-colors ${
                  category === cat
                    ? 'bg-[#FF6B35] text-white'
                    : 'bg-gray-800 text-gray-300 hover:bg-gray-700'
                }`}
              >
                {cat}
              </Link>
            ))}
          </div>
        )}

        {/* Products Grid */}
        {products.length === 0 ? (
          <div className="text-center py-20">
            <p className="text-gray-400 text-lg mb-4">
              {search ? `No products found for "${search}"` : 'No products in this category.'}
            </p>
            <Link href="/products" className="text-[#FF6B35] hover:underline">
              View all products
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {products.map((product) => (
              <Link
                key={product.id}
                href={`/products/${product.slug}`}
                className="block group"
              >
                <div className="glass-card overflow-hidden transition-all duration-300 group-hover:border-[#FF6B35]/50 h-full">
                  {/* Image */}
                  <div className="aspect-square bg-gray-900 relative">
                    {product.image_url ? (
                      <img 
                        src={product.image_url} 
                        alt={product.name}
                        className="w-full h-full object-cover"
                      />
                    ) : (
                      <div className="w-full h-full flex items-center justify-center">
                        <span className="text-4xl">📦</span>
                      </div>
                    )}
                    {/* Category Badge */}
                    {product.category && (
                      <span className="absolute top-3 left-3 px-3 py-1 bg-[#FF6B35]/20 text-[#FF6B35] text-xs rounded-full capitalize">
                        {product.category}
                      </span>
                    )}
                  </div>
                  
                  {/* Content */}
                  <div className="p-5">
                    <h2 className="text-lg font-semibold text-white group-hover:text-[#FF6B35] transition-colors">
                      {product.name}
                    </h2>
                    <p className="text-gray-400 text-sm mt-1 line-clamp-2">
                      {product.description}
                    </p>
                    
                    {/* Logic Scores Mini */}
                    {(product.logic_durability || product.logic_softness || product.logic_printability) && (
                      <div className="flex gap-3 mt-3 text-xs">
                        {product.logic_durability && (
                          <span className="text-[#00D4AA]">★ {product.logic_durability}/10</span>
                        )}
                        {product.logic_softness && (
                          <span className="text-[#FF6B35]">★ {product.logic_softness}/10</span>
                        )}
                        {product.logic_printability && (
                          <span className="text-[#8B5CF6]">★ {product.logic_printability}/10</span>
                        )}
                      </div>
                    )}
                    
                    {/* Price */}
                    <div className="mt-4 flex items-center justify-between">
                      <span className="text-[#FF6B35] font-bold">
                        From ${product.base_price}
                      </span>
                      <span className="text-gray-500 text-sm group-hover:text-white transition-colors">
                        View →
                      </span>
                    </div>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        )}

        {/* Bottom CTA */}
        <div className="mt-16 text-center">
          <p className="text-gray-400 mb-4">
            Need something custom?
          </p>
          <Link href="/contact" className="btn-primary">
            Get a Quote
          </Link>
        </div>
      </div>
    </main>
  )
}
