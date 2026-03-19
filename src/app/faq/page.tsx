import { Metadata } from 'next'
import Link from 'next/link'

export const metadata: Metadata = {
  title: 'FAQ | Logic Supply Co.',
  description: 'Frequently asked questions about ordering custom branded merchandise. Learn about minimum orders, turnaround times, samples, and more.',
}

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  "mainEntity": [
    {
      "@type": "Question",
      "name": "What is the minimum order quantity?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Our minimum order is 12 units per design. This allows us to offer competitive pricing while keeping orders accessible for smaller teams and events."
      }
    },
    {
      "@type": "Question",
      "name": "How long does fulfillment take?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Standard turnaround is 7-10 business days from art approval. Rush orders (5-day turnaround) are available for an additional fee."
      }
    },
    {
      "@type": "Question",
      "name": "Do you offer samples?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Yes! We recommend ordering a sample kit ($25, credited toward your first order) so you can feel the quality before committing to a full order."
      }
    },
    {
      "@type": "Question",
      "name": "What file formats do you need for logos?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "We prefer vector files (AI, EPS, SVG, PDF) for best print quality. High-resolution PNG or JPEG files (300 DPI minimum) are also accepted."
      }
    },
    {
      "@type": "Question",
      "name": "What is your return policy?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "We stand behind our products. If there's a quality issue or error on our part, we'll remake or refund the affected items. Custom orders with correct artwork are non-refundable."
      }
    },
    {
      "@type": "Question",
      "name": "Do you ship internationally?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Currently we ship within the United States. International shipping may be available for large orders—contact us to discuss."
      }
    }
  ]
}

export default function FAQPage() {
  const faqs = [
    {
      question: "What is the minimum order quantity?",
      answer: "Our minimum order is 12 units per design. This allows us to offer competitive pricing while keeping orders accessible for smaller teams and events."
    },
    {
      question: "How long does fulfillment take?",
      answer: "Standard turnaround is 7-10 business days from art approval. Rush orders (5-day turnaround) are available for an additional fee."
    },
    {
      question: "Do you offer samples?",
      answer: "Yes! We recommend ordering a sample kit ($25, credited toward your first order) so you can feel the quality before committing to a full order."
    },
    {
      question: "What file formats do you need for logos?",
      answer: "We prefer vector files (AI, EPS, SVG, PDF) for best print quality. High-resolution PNG or JPEG files (300 DPI minimum) are also accepted."
    },
    {
      question: "What is your return policy?",
      answer: "We stand behind our products. If there's a quality issue or error on our part, we'll remake or refund the affected items. Custom orders with correct artwork are non-refundable."
    },
    {
      question: "Do you ship internationally?",
      answer: "Currently we ship within the United States. International shipping may be available for large orders—contact us to discuss."
    },
    {
      question: "Can I get a proof before ordering?",
      answer: "Yes! Once you provide your logo and select products, we'll create a digital proof for your review before production begins."
    },
    {
      question: "What decoration methods do you offer?",
      answer: "We offer screen printing, embroidery, heat transfer, and DTG (direct-to-garment) printing. The best method depends on your design and quantity."
    },
    {
      question: "How do bulk discounts work?",
      answer: "Pricing tiers are based on quantity—the more you order, the lower the per-unit cost. Check our pricing calculator on any product page for exact quotes."
    },
    {
      question: "Can you store my artwork for future orders?",
      answer: "Yes! Create an account and we'll securely store your logos and designs for quick reordering on future orders."
    }
  ]

  return (
    <main className="min-h-screen pt-32 pb-20 px-4">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      
      <div className="max-w-4xl mx-auto">
        <nav className="text-sm text-gray-500 mb-8">
          <Link href="/">Home</Link> / <span className="text-gray-300">FAQ</span>
        </nav>

        <h1 className="text-4xl font-bold text-white mb-4">Frequently Asked Questions</h1>
        <p className="text-gray-400 text-lg mb-12">
          Everything you need to know about ordering custom branded merchandise.
        </p>

        <div className="space-y-4">
          {faqs.map((faq, index) => (
            <div key={index} className="glass-card p-6">
              <h2 className="text-xl font-semibold text-white mb-3">{faq.question}</h2>
              <p className="text-gray-400 leading-relaxed">{faq.answer}</p>
            </div>
          ))}
        </div>

        <div className="mt-12 glass-card p-8 text-center">
          <h2 className="text-2xl font-semibold text-white mb-4">Still have questions?</h2>
          <p className="text-gray-400 mb-6">We're here to help. Reach out and we'll get back to you within 24 hours.</p>
          <Link href="/contact" className="btn-primary">
            Contact Us
          </Link>
        </div>
      </div>
    </main>
  )
}
