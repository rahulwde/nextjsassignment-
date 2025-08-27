"use client";

import { useState } from "react";
import Link from "next/link";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="bg-blue-600 text-white shadow-md">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <Link href="/" className="text-2xl font-bold">
            My Shop
          </Link>

          {/* Desktop Menu */}
          <div className="hidden md:flex space-x-6">
            <Link href="/" className="hover:text-gray-200">Home</Link>
            <Link href="/products" className="hover:text-gray-200">Products</Link>
                <Link href="/create-product" className="block hover:text-gray-200">Create Products</Link>
          <Link href="/login" className="block hover:text-gray-200">Login</Link>
          <Link href="/register" className="block hover:text-gray-200">Sign up</Link>
          </div>

          {/* Mobile Button */}
          <div className="md:hidden">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="focus:outline-none"
            >
              {isOpen ? "✖" : "☰"}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden px-4 pb-3 space-y-2 bg-blue-700">
          <Link href="/" className="block hover:text-gray-200">Home</Link>
          <Link href="/products" className="block hover:text-gray-200">Products</Link>
          <Link href="/create-products" className="block hover:text-gray-200">Create Products</Link>
          <Link href="/login" className="block hover:text-gray-200">Login</Link>
          <Link href="/register" className="block hover:text-gray-200">Sign up</Link>
        </div>
      )}
    </nav>
  );
}
