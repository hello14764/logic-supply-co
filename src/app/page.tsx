"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import EditorialNavbar from "@/components/EditorialNavbar";

function PlaceholderImage({ label, className = "" }: { label: string; className?: string }) {
  return (
    <div className={`bg-gradient-to-br from-[#E8E4DF] to-[#F5F3EF] flex items-center justify-center relative ${className}`}>
      <div className="text-center p-8">
        <div className="w-16 h-16 mx-auto mb-4 rounded-full border-2 border-dashed border-[#B85C38]/30 flex items-center justify-center">
          <svg className="w-8 h-8 text-[#B85C38]/50" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
          </svg>
        </div>
        <p className="text-xs text-[#B85C38]/70 font-medium uppercase tracking-wider">{label}</p>
      </div>
    </div>
  );
}

function SocialProofTicker() {
  const logos = ["Averna", "Sparrow", "Meridian", "Northstar", "Vault", "Atlas", "Crest", "Summit"];

  return (
    <div className="border-y border-[#E8E4DF] py-6 overflow-hidden bg-[#FAFAF8]">
      <div className="flex animate-ticker">
        {[...logos, ...logos].map((logo, i) => (
          <div key={i} className="flex-shrink-0 px-12">
            <span className="text-[#6B6B6B]/40 text-sm tracking-[0.3em] uppercase font-light">{logo}</span>
          </div>
        ))}
      </div>
      <style jsx>{`
        @keyframes ticker {
          0% { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }
        .animate-ticker {
          animation: ticker 20s linear infinite;
        }
      `}</style>
    </div>
  );
}

function DiscoveryTile({ title, image, href }: { title: string; image: string; href: string }) {
  return (
    <Link href={href} className="group block">
      <div className="tile-hover aspect-[4/5] rounded-lg overflow-hidden mb-4">
        <PlaceholderImage label={`Add: ${image}`} className="w-full h-full" />
      </div>
      <h3 className="font-serif text-xl font-semibold text-[#1A1A1A] group-hover:text-[#B85C38] transition-colors">
        {title}
      </h3>
    </Link>
  );
}

export default function EditorialHome() {
  return (
    <main className="min-h-screen bg-[#FAFAF8]">
      <EditorialNavbar />

      {/* Hero - Full Bleed */}
      <section className="relative h-screen flex items-center justify-center">
        <div className="absolute inset-0">
          <PlaceholderImage label="Add: Hero Lifestyle Image (premium hoodie, close-up fabric texture)" className="w-full h-full" />
          <div className="absolute inset-0 bg-black/30" />
        </div>
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease: [0.4, 0, 0.2, 1] }}
          className="relative z-10 text-center text-white max-w-4xl px-8"
        >
          <h1 className="font-serif text-6xl md:text-8xl font-semibold tracking-tight mb-6">
            The Standard of Identity.
          </h1>
          <p className="text-lg md:text-xl text-white/80 mb-8 max-w-2xl mx-auto font-light">
            Vetted gear. Expert kitting. Logical fulfillment. Welcome to the Supply Co.
          </p>
          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            className="px-10 py-4 bg-white text-[#1A1A1A] font-medium rounded-full transition-all hover:bg-white/90"
          >
            Explore Collection
          </motion.button>
        </motion.div>
      </section>

      {/* Discovery Grid */}
      <section className="py-32 px-8 max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="mb-16"
        >
          <h2 className="font-serif text-4xl md:text-5xl font-semibold text-[#1A1A1A] mb-4">
            The Collection
          </h2>
          <p className="text-[#6B6B6B] text-lg">
            Curated pieces. Built to last.
          </p>
        </motion.div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          <DiscoveryTile title="Outerwear" image="lifestyle outerwear shot" href="/products?category=outerwear" />
          <DiscoveryTile title="Headwear" image="lifestyle headwear shot" href="/products?category=headwear" />
          <DiscoveryTile title="Kits" image="bundled kits shot" href="/products?category=kits" />
          <DiscoveryTile title="The Logic Box" image="premium packaging shot" href="/products?category=logic-box" />
        </div>
      </section>

      {/* Social Proof Ticker */}
      <SocialProofTicker />

      {/* Editorial Feature */}
      <section className="py-32 px-8">
        <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <PlaceholderImage label="Add: About/Lifestyle Image" className="aspect-[4/5] rounded-lg" />
          </motion.div>
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <span className="text-[#B85C38] text-sm font-medium uppercase tracking-wider">Our Philosophy</span>
            <h2 className="font-serif text-4xl md:text-5xl font-semibold text-[#1A1A1A] mt-4 mb-6">
              Logic in Every Thread.
            </h2>
            <p className="text-[#6B6B6B] text-lg leading-relaxed mb-8">
              We don&apos;t just source merchandise. We engineer brand experiences. Every piece is selected for durability, every kitting process is optimized for efficiency, and every fulfillment is handled with precision.
            </p>
            <div className="space-y-4">
              {[
                "12oz heavyweight cotton fleece",
                "Double-needle stitching throughout",
                "Pre-shrunk and garment-washed"
              ].map((spec, i) => (
                <div key={i} className="flex items-center gap-3">
                  <div className="w-1.5 h-1.5 rounded-full bg-[#B85C38]" />
                  <span className="text-[#1A1A1A]">{spec}</span>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* Featured Products */}
      <section className="py-32 px-8 bg-[#F5F3EF]">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="font-serif text-4xl md:text-5xl font-semibold text-[#1A1A1A]">
              Featured Pieces
            </h2>
          </motion.div>

          <div className="grid grid-cols-2 md:grid-cols-3 gap-8">
            {[1, 2, 3].map((i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
              >
                <Link href={`/products/${i}`} className="group block">
                  <div className="tile-hover aspect-square rounded-lg overflow-hidden mb-4 bg-white">
                    <PlaceholderImage label={`Add: Product Image ${i}`} className="w-full h-full" />
                  </div>
                  <h3 className="font-serif text-lg font-semibold text-[#1A1A1A] group-hover:text-[#B85C38] transition-colors">
                    Northstar Technical Hoodie
                  </h3>
                  <p className="text-[#6B6B6B] text-sm mt-1">$78.00</p>
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-32 px-8 text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="max-w-2xl mx-auto"
        >
          <h2 className="font-serif text-4xl md:text-5xl font-semibold text-[#1A1A1A] mb-6">
            Ready to Build Your Brand?
          </h2>
          <p className="text-[#6B6B6B] text-lg mb-10">
            Let&apos;s talk about your next order. Custom quotes. Expert guidance.
          </p>
          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            className="px-10 py-4 bg-[#1A1A1A] text-white font-medium rounded-full transition-all hover:bg-[#1A1A1A]/90"
          >
            Request a Quote
          </motion.button>
        </motion.div>
      </section>

      {/* Footer */}
      <footer className="border-t border-[#E8E4DF] py-16 px-8">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-8">
          <div>
            <p className="font-serif text-xl font-semibold mb-2">Logic Supply Co.</p>
            <p className="text-[#6B6B6B] text-sm">Premium branded merchandise.</p>
          </div>
          <div className="flex gap-8 text-sm text-[#6B6B6B]">
            <Link href="/about" className="hover:text-[#1A1A1A] transition-colors">About</Link>
            <Link href="/contact" className="hover:text-[#1A1A1A] transition-colors">Contact</Link>
            <Link href="/faq" className="hover:text-[#1A1A1A] transition-colors">FAQ</Link>
          </div>
          <p className="text-[#6B6B6B] text-sm">© 2024 Logic Supply Co.</p>
        </div>
      </footer>
    </main>
  );
}
