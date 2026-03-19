import { Metadata } from 'next'
import Link from 'next/link'

export const metadata: Metadata = {
  title: 'About Us | Logic Supply Co.',
  description: 'Learn about Logic Supply Co. - Premium branded merchandise provider serving businesses since 2018. Located in Birmingham, MI.',
}

export default function AboutPage() {
  return (
    <main className="min-h-screen pt-32 pb-20 px-4">
      <div className="max-w-4xl mx-auto">
        <nav className="text-sm text-gray-500 mb-8">
          <Link href="/">Home</Link> / <span className="text-gray-300">About</span>
        </nav>

        <h1 className="text-4xl font-bold text-white mb-6">About Logic Supply Co.</h1>
        
        <div className="glass-card p-8 mb-8">
          <h2 className="text-2xl font-semibold text-white mb-4">Our Story</h2>
          <p className="text-gray-400 text-lg leading-relaxed mb-6">
            Founded in 2018, Logic Supply Co. was built on a simple premise: corporate merchandise should be premium quality, not an afterthought. We saw companies settling for cheap, throwaway swag—and we knew there was a better way.
          </p>
          <p className="text-gray-400 text-lg leading-relaxed">
            Today, we serve businesses across the country with high-quality branded apparel that's built to last. Every product we offer is vetted for durability, comfort, and print quality.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <div className="glass-card p-6 text-center">
            <div className="text-4xl font-bold text-[#FF6B35] mb-2">2018</div>
            <p className="text-gray-400">Founded</p>
          </div>
          <div className="glass-card p-6 text-center">
            <div className="text-4xl font-bold text-[#FF6B35] mb-2">500+</div>
            <p className="text-gray-400">Businesses Served</p>
          </div>
          <div className="glass-card p-6 text-center">
            <div className="text-4xl font-bold text-[#FF6B35] mb-2">Birmingham</div>
            <p className="text-gray-400">Michigan, USA</p>
          </div>
        </div>

        <div className="glass-card p-8 mb-8">
          <h2 className="text-2xl font-semibold text-white mb-4">Our Mission</h2>
          <p className="text-gray-400 text-lg leading-relaxed">
            We believe your brand deserves better than cheap tees that shrink after one wash. Every item we supply is selected for:
          </p>
          <ul className="mt-4 space-y-3 text-gray-400">
            <li className="flex items-start gap-3">
              <span className="text-[#00D4AA]">✓</span>
              <span><strong className="text-white">Durability</strong> - Fabrics that hold up to repeated wear and washing</span>
            </li>
            <li className="flex items-start gap-3">
              <span className="text-[#00D4AA]">✓</span>
              <span><strong className="text-white">Comfort</strong> - Soft, breathable materials your team will actually want to wear</span>
            </li>
            <li className="flex items-start gap-3">
              <span className="text-[#00D4AA]">✓</span>
              <span><strong className="text-white">Print Quality</strong> - Surfaces that hold vibrant, long-lasting decorations</span>
            </li>
          </ul>
        </div>

        <div className="glass-card p-8">
          <h2 className="text-2xl font-semibold text-white mb-4">Our Guarantee</h2>
          <p className="text-gray-400 text-lg leading-relaxed">
            We're not satisfied until you're proud to wear your merchandise. If any product doesn't meet your expectations, we'll make it right.
          </p>
        </div>
      </div>
    </main>
  )
}
