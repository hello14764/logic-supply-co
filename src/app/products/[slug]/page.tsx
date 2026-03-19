"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import Link from "next/link";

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

function MagneticButton({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  const [position, setPosition] = useState({ x: 0, y: 0 });
  const [hovered, setHovered] = useState(false);

  const handleMouseMove = (e: React.MouseEvent<HTMLButtonElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = (e.clientX - rect.left - rect.width / 2) * 0.1;
    const y = (e.clientY - rect.top - rect.height / 2) * 0.1;
    setPosition({ x, y });
  };

  const handleMouseLeave = () => {
    setPosition({ x: 0, y: 0 });
    setHovered(false);
  };

  return (
    <motion.button
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={handleMouseLeave}
      animate={{ x: position.x, y: position.y }}
      transition={{ type: "spring", stiffness: 150, damping: 15 }}
      className={`relative z-10 px-10 py-4 bg-[#1A1A1A] text-white font-medium rounded-full transition-all hover:bg-[#1A1A1A]/90 ${className}`}
    >
      {children}
    </motion.button>
  );
}

function LogicPanel({ 
  name, 
  price, 
  specs 
}: { 
  name: string; 
  price: number; 
  specs: string[];
}) {
  const [quantity, setQuantity] = useState(1);
  const [showToast, setShowToast] = useState(false);

  const livePrice = price * quantity;

  const handleAddToCart = () => {
    setShowToast(true);
    setTimeout(() => setShowToast(false), 3000);
  };

  return (
    <div className="sticky top-24">
      <span className="text-[#B85C38] text-sm font-medium uppercase tracking-wider">The Collection</span>
      <h1 className="font-serif text-3xl md:text-4xl font-semibold text-[#1A1A1A] mt-2 mb-4">
        {name}
      </h1>
      
      {/* Specs */}
      <div className="space-y-3 mb-8">
        {specs.map((spec, i) => (
          <div key={i} className="flex items-start gap-3">
            <div className="w-1.5 h-1.5 rounded-full bg-[#B85C38] mt-2" />
            <span className="text-[#6B6B6B]">{spec}</span>
          </div>
        ))}
      </div>

      {/* Live Price */}
      <div className="mb-8">
        <p className="text-sm text-[#6B6B6B] mb-1">Starting at</p>
        <p className="font-serif text-3xl font-semibold text-[#1A1A1A]">${livePrice.toFixed(2)}</p>
      </div>

      {/* Quantity */}
      <div className="mb-6">
        <p className="text-sm text-[#6B6B6B] mb-2">Quantity</p>
        <div className="flex items-center gap-4">
          <button
            onClick={() => setQuantity(Math.max(1, quantity - 1))}
            className="w-10 h-10 rounded-full border border-[#E8E4DF] flex items-center justify-center text-[#1A1A1A] hover:bg-[#E8E4DF] transition-colors"
          >
            −
          </button>
          <span className="font-medium text-lg w-8 text-center">{quantity}</span>
          <button
            onClick={() => setQuantity(quantity + 1)}
            className="w-10 h-10 rounded-full border border-[#E8E4DF] flex items-center justify-center text-[#1A1A1A] hover:bg-[#E8E4DF] transition-colors"
          >
            +
          </button>
        </div>
      </div>

      {/* Add to Cart */}
      <MagneticButton className="w-full mb-4">
        Add to Cart — ${livePrice.toFixed(2)}
      </MagneticButton>

      <p className="text-xs text-[#6B6B6B] text-center">
        Free shipping on orders over $200
      </p>

      {/* Toast */}
      {showToast && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0 }}
          className="fixed bottom-8 left-8 bg-white border border-[#E8E4DF] rounded-lg px-6 py-4 shadow-lg z-50"
        >
          <p className="text-sm text-[#1A1A1A]">
            <span className="text-[#B85C38]">✓</span> Added to cart
          </p>
          <p className="text-xs text-[#6B6B6B] mt-1">A partner in Detroit just ordered 100 units.</p>
        </motion.div>
      )}
    </div>
  );
}

export default function EditorialProductPage() {
  // Demo product - replace with actual data from props
  const product = {
    name: "The Northstar Technical Hoodie",
    price: 78,
    specs: [
      "Non-pill fleece — 12oz heavyweight cotton",
      "Athletic taper fit — structured shoulders",
      "Embroidered logo placement — left chest",
      "Ribbed cuffs and hem — retention stitching"
    ],
    images: [
      { label: "Lifestyle: Model wearing hoodie outdoors" },
      { label: "Detail: Macro shot of stitching and logo" },
      { label: "Inside: Tag and inner lining texture" },
      { label: "The Logic Box: Premium packaging reveal" }
    ]
  };

  return (
    <main className="min-h-screen bg-[#FAFAF8]">
      {/* Editorial Navbar */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-[#FAFAF8]/90 backdrop-blur-md border-b border-[#E8E4DF]">
        <div className="max-w-7xl mx-auto px-8 h-16 flex items-center justify-between">
          <Link href="/" className="font-serif text-xl font-semibold tracking-tight">
            Logic Supply Co.
          </Link>
          <div className="hidden md:flex items-center gap-10">
            <Link href="/products" className="text-sm tracking-wide text-[#6B6B6B] hover:text-[#1A1A1A] transition-colors">
              Products
            </Link>
            <Link href="/about" className="text-sm tracking-wide text-[#6B6B6B] hover:text-[#1A1A1A] transition-colors">
              About
            </Link>
          </div>
          <button className="relative">
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
            </svg>
            <span className="absolute -top-1 -right-1 w-4 h-4 bg-[#B85C38] text-white text-[10px] rounded-full flex items-center justify-center">0</span>
          </button>
        </div>
      </nav>

      {/* Breadcrumb */}
      <div className="pt-32 pb-8 px-8 max-w-7xl mx-auto">
        <nav className="text-sm text-[#6B6B6B]">
          <Link href="/products" className="hover:text-[#B85C38]">Products</Link>
          <span className="mx-2">/</span>
          <span className="text-[#1A1A1A]">{product.name}</span>
        </nav>
      </div>

      {/* Product Layout - Sticky Right Architecture */}
      <section className="px-8 pb-32 max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          {/* Left: Scrollable Images */}
          <div className="space-y-6">
            {product.images.map((img, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
              >
                <div className="aspect-[4/5] rounded-lg overflow-hidden">
                  <PlaceholderImage label={img.label} className="w-full h-full" />
                </div>
              </motion.div>
            ))}
          </div>

          {/* Right: Sticky Logic Panel */}
          <div>
            <LogicPanel
              name={product.name}
              price={product.price}
              specs={product.specs}
            />
          </div>
        </div>
      </section>

      {/* Editorial Footer */}
      <footer className="border-t border-[#E8E4DF] py-16 px-8">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-8">
          <div>
            <p className="font-serif text-xl font-semibold mb-2">Logic Supply Co.</p>
            <p className="text-[#6B6B6B] text-sm">Premium branded merchandise.</p>
          </div>
          <div className="flex gap-8 text-sm text-[#6B6B6B]">
            <Link href="/about" className="hover:text-[#1A1A1A]">About</Link>
            <Link href="/contact" className="hover:text-[#1A1A1A]">Contact</Link>
            <Link href="/faq" className="hover:text-[#1A1A1A]">FAQ</Link>
          </div>
          <p className="text-[#6B6B6B] text-sm">© 2024 Logic Supply Co.</p>
        </div>
      </footer>
    </main>
  );
}
