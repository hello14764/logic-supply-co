"use client";

import { useState } from "react";
import Link from "next/link";

export default function EditorialNavbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-[#FAFAF8]/90 backdrop-blur-md border-b border-[#E8E4DF]">
      <div className="max-w-7xl mx-auto px-8 h-16 flex items-center justify-between">
        {/* Logo */}
        <Link href="/" className="font-serif text-xl font-semibold tracking-tight">
          Logic Supply Co.
        </Link>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-10">
          <Link href="/products" className="text-sm tracking-wide text-[#6B6B6B] hover:text-[#1A1A1A] transition-colors">
            Products
          </Link>
          <Link href="/services" className="text-sm tracking-wide text-[#6B6B6B] hover:text-[#1A1A1A] transition-colors">
            Services
          </Link>
          <Link href="/about" className="text-sm tracking-wide text-[#6B6B6B] hover:text-[#1A1A1A] transition-colors">
            About
          </Link>
          <Link href="/contact" className="text-sm tracking-wide text-[#6B6B6B] hover:text-[#1A1A1A] transition-colors">
            Contact
          </Link>
        </div>

        {/* Right Actions */}
        <div className="flex items-center gap-6">
          <button className="text-sm tracking-wide text-[#6B6B6B] hover:text-[#1A1A1A] transition-colors">
            Search
          </button>
          <button className="relative">
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
            </svg>
            <span className="absolute -top-1 -right-1 w-4 h-4 bg-[#B85C38] text-white text-[10px] rounded-full flex items-center justify-center">0</span>
          </button>
        </div>
      </div>
    </nav>
  );
}
