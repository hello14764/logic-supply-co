import { Metadata } from 'next'
import Link from 'next/link'

export const metadata: Metadata = {
  title: 'Services | Logic Supply Co.',
  description: 'Premium merchandise services including The Logic Box, custom kitting, and fulfillment. Built to last.',
}

const servicesSchema = {
  "@context": "https://schema.org",
  "@type": "ItemList",
  "itemListElement": [
    {
      "@type": "ListItem",
      "position": 1,
      "item": {
        "@type": "Service",
        "name": "The Logic Box",
        "description": "Curated sample kit of our best-selling premium merchandise. Feel the quality before you order.",
        "provider": {
          "@type": "Organization",
          "name": "Logic Supply Co."
        },
        "offers": {
          "@type": "Offer",
          "price": "25.00",
          "priceCurrency": "USD"
        }
      }
    },
    {
      "@type": "ListItem",
      "position": 2,
      "item": {
        "@type": "Service",
        "name": "Custom Kitting",
        "description": "We design and assemble custom merchandise kits for your team, events, or clients. Everything packed and ready to go.",
        "provider": {
          "@type": "Organization",
          "name": "Logic Supply Co."
        }
      }
    },
    {
      "@type": "ListItem",
      "position": 3,
      "item": {
        "@type": "Service",
        "name": "Fulfillment Services",
        "description": "Store inventory, handle shipping, and manage recurring orders. We handle the logistics so you can focus on your business.",
        "provider": {
          "@type": "Organization",
          "name": "Logic Supply Co."
        }
      }
    }
  ]
}

export default function ServicesPage() {
  const services = [
    {
      slug: 'logic-box',
      name: 'The Logic Box',
      emoji: '📦',
      price: '$25',
      description: 'Curated sample kit of our best-selling premium merchandise. Feel the quality before you order.',
      features: [
        '5-7 premium product samples',
        'Fabric & quality guide',
        '$25 credited toward first order',
        'Free shipping'
      ]
    },
    {
      slug: 'kitting',
      name: 'Custom Kitting',
      emoji: '🎁',
      description: 'We design and assemble custom merchandise kits for your team, events, or clients.',
      features: [
        'Custom product selection',
        'Branded packaging options',
        'Individual or bulk packing',
        'Event-ready fulfillment'
      ]
    },
    {
      slug: 'fulfillment',
      name: 'Fulfillment Services',
      emoji: '🚚',
      description: 'Store inventory, handle shipping, and manage recurring orders.',
      features: [
        'Inventory storage',
        'On-demand shipping',
        'Recurring order management',
        'White-label options'
      ]
    }
  ]

  return (
    <main className="min-h-screen pt-32 pb-20 px-4">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(servicesSchema) }} />
      
      <div className="max-w-6xl mx-auto">
        <nav className="text-sm text-gray-500 mb-8">
          <Link href="/">Home</Link> / <span className="text-gray-300">Services</span>
        </nav>

        <h1 className="text-4xl font-bold text-white mb-4">Our Services</h1>
        <p className="text-gray-400 text-lg mb-12 max-w-2xl">
          Beyond products—we offer end-to-end merchandise solutions for businesses of any size.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {services.map((service) => (
            <div key={service.slug} className="glass-card p-8 hover:border-[#FF6B35] transition-colors">
              <div className="text-4xl mb-4">{service.emoji}</div>
              <h2 className="text-2xl font-bold text-white mb-3">{service.name}</h2>
              <p className="text-gray-400 mb-6">{service.description}</p>
              
              {service.price && (
                <p className="text-[#FF6B35] font-bold text-xl mb-4">{service.price}</p>
              )}
              
              <ul className="space-y-2 mb-6">
                {service.features.map((feature, i) => (
                  <li key={i} className="flex items-start gap-2 text-gray-400 text-sm">
                    <span className="text-[#00D4AA]">✓</span>
                    {feature}
                  </li>
                ))}
              </ul>
              
              <Link 
                href={`/services/${service.slug}`}
                className="btn-primary block text-center"
              >
                Learn More
              </Link>
            </div>
          ))}
        </div>

        <div className="mt-16 glass-card p-8 text-center">
          <h2 className="text-2xl font-bold text-white mb-4">Need something custom?</h2>
          <p className="text-gray-400 mb-6">
            We work with businesses of all sizes to create custom solutions.
          </p>
          <Link href="/contact" className="btn-primary">
            Get a Quote
          </Link>
        </div>
      </div>
    </main>
  )
}
