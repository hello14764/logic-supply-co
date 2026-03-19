import { Metadata } from 'next'
import Link from 'next/link'

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params
  const titles: Record<string, string> = {
    'logic-box': 'The Logic Box | Logic Supply Co.',
    'kitting': 'Custom Kitting | Logic Supply Co.',
    'fulfillment': 'Fulfillment Services | Logic Supply Co.'
  }
  return {
    title: titles[slug] || 'Services | Logic Supply Co.',
    description: 'Premium merchandise services from Logic Supply Co.'
  }
}

const services: Record<string, { title: string; description: string; features: string[]; emoji: string }> = {
  'logic-box': {
    title: 'The Logic Box',
    description: 'Curated sample kit of our best-selling premium merchandise. Feel the quality before you order.',
    features: [
      '5-7 premium product samples',
      'Fabric & quality guide included',
      '$25 credited toward your first order',
      'Free shipping',
      'Perfect for decision makers'
    ],
    emoji: '📦'
  },
  'kitting': {
    title: 'Custom Kitting',
    description: 'We design and assemble custom merchandise kits for your team, events, or clients. Everything packed and ready to go.',
    features: [
      'Custom product selection',
      'Branded packaging options',
      'Individual or bulk packing',
      'Event-ready fulfillment',
      'Drop-shipping available'
    ],
    emoji: '🎁'
  },
  'fulfillment': {
    title: 'Fulfillment Services',
    description: 'Store inventory, handle shipping, and manage recurring orders. We handle the logistics so you can focus on your business.',
    features: [
      'Secure inventory storage',
      'On-demand shipping',
      'Recurring order management',
      'White-label packaging',
      'Real-time inventory tracking'
    ],
    emoji: '🚚'
  }
}

export default async function ServicePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const service = services[slug]

  if (!service) {
    return (
      <main className="min-h-screen pt-32 pb-20 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="text-4xl font-bold text-white mb-4">Service Not Found</h1>
          <Link href="/services" className="btn-primary">
            Back to Services
          </Link>
        </div>
      </main>
    )
  }

  return (
    <main className="min-h-screen pt-32 pb-20 px-4">
      <div className="max-w-4xl mx-auto">
        <nav className="text-sm text-gray-500 mb-8">
          <Link href="/">Home</Link> / <Link href="/services">Services</Link> / <span className="text-gray-300">{service.title}</span>
        </nav>

        <div className="text-6xl mb-6">{service.emoji}</div>
        <h1 className="text-4xl font-bold text-white mb-4">{service.title}</h1>
        <p className="text-xl text-gray-400 mb-12">{service.description}</p>

        <div className="glass-card p-8 mb-8">
          <h2 className="text-2xl font-semibold text-white mb-6">What's Included</h2>
          <ul className="space-y-4">
            {service.features.map((feature, i) => (
              <li key={i} className="flex items-start gap-3 text-gray-400">
                <span className="text-[#00D4AA] text-xl">✓</span>
                {feature}
              </li>
            ))}
          </ul>
        </div>

        <div className="flex gap-4">
          <Link href="/contact" className="btn-primary">
            Get Started
          </Link>
          <Link href="/services" className="btn-secondary">
            All Services
          </Link>
        </div>
      </div>
    </main>
  )
}
