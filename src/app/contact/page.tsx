import { Metadata } from 'next'
import Link from 'next/link'

export const metadata: Metadata = {
  title: 'Contact Us | Logic Supply Co.',
  description: 'Contact Logic Supply Co. in Birmingham, MI. Get in touch for custom branded merchandise quotes.',
}

export default function ContactPage() {
  return (
    <main className="min-h-screen pt-32 pb-20 px-4">
      <div className="max-w-4xl mx-auto">
        <nav className="text-sm text-gray-500 mb-8">
          <Link href="/">Home</Link> / <span className="text-gray-300">Contact</span>
        </nav>

        <h1 className="text-4xl font-bold text-white mb-6">Contact Us</h1>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-8">
          <div className="glass-card p-8">
            <h2 className="text-xl font-semibold text-white mb-6">Get in Touch</h2>
            
            <div className="space-y-4">
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 bg-[#FF6B35]/20 rounded-lg flex items-center justify-center text-[#FF6B35]">
                  📍
                </div>
                <div>
                  <p className="text-white font-medium">Address</p>
                  <p className="text-gray-400">Birmingham, MI 48009</p>
                  <p className="text-gray-500 text-sm">United States</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-10 h-10 bg-[#FF6B35]/20 rounded-lg flex items-center justify-center text-[#FF6B35]">
                  📧
                </div>
                <div>
                  <p className="text-white font-medium">Email</p>
                  <a href="mailto:hello@logicsupply.co" className="text-gray-400 hover:text-[#FF6B35]">
                    hello@logicsupply.co
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-10 h-10 bg-[#FF6B35]/20 rounded-lg flex items-center justify-center text-[#FF6B35]">
                  📱
                </div>
                <div>
                  <p className="text-white font-medium">Phone</p>
                  <a href="tel:+12485550199" className="text-gray-400 hover:text-[#FF6B35]">
                    (248) 555-0199
                  </a>
                </div>
              </div>
            </div>
          </div>

          <div className="glass-card p-8">
            <h2 className="text-xl font-semibold text-white mb-6">Business Hours</h2>
            
            <div className="space-y-3 text-gray-400">
              <div className="flex justify-between">
                <span>Monday - Friday</span>
                <span className="text-white">9:00 AM - 6:00 PM EST</span>
              </div>
              <div className="flex justify-between">
                <span>Saturday</span>
                <span className="text-gray-500">Closed</span>
              </div>
              <div className="flex justify-between">
                <span>Sunday</span>
                <span className="text-gray-500">Closed</span>
              </div>
            </div>

            <div className="mt-8 pt-6 border-t border-gray-700">
              <p className="text-gray-400 text-sm">
                We typically respond to inquiries within 24 hours during business days.
              </p>
            </div>
          </div>
        </div>

        <div className="glass-card p-8">
          <h2 className="text-xl font-semibold text-white mb-6">What to Expect</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="text-center">
              <div className="text-3xl mb-3">📋</div>
              <h3 className="text-white font-medium mb-2">Quote Request</h3>
              <p className="text-gray-500 text-sm">Tell us about your needs—products, quantities, and timeline.</p>
            </div>
            <div className="text-center">
              <div className="text-3xl mb-3">🎨</div>
              <h3 className="text-white font-medium mb-2">Design Consultation</h3>
              <p className="text-gray-500 text-sm">We help you choose the best products and decoration options.</p>
            </div>
            <div className="text-center">
              <div className="text-3xl mb-3">📦</div>
              <h3 className="text-white font-medium mb-2">Production & Delivery</h3>
              <p className="text-gray-500 text-sm">Your order ships directly to your door, on time.</p>
            </div>
          </div>
        </div>
      </div>
    </main>
  )
}
