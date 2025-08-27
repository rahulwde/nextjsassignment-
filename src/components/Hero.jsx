"use client";

import { useRouter } from "next/navigation";

export default function Hero() {
  const router = useRouter();

  return (
    <section className="relative bg-gradient-to-r from-blue-600 to-purple-600 text-white min-h-[80vh] flex items-center justify-center">
      {/* Background Overlay */}
      <div className="absolute inset-0 bg-black/40"></div>

      {/* Content */}
      <div className="relative z-10 text-center max-w-2xl px-6">
        <h1 className="text-4xl md:text-6xl font-bold mb-4">
          Welcome to Our Store
        </h1>
        <p className="text-lg md:text-xl mb-6">
          Discover amazing products at the best prices. Shop now and experience
          quality like never before.
        </p>
        <button
          onClick={() => router.push("/products")}
          className="px-6 py-3 bg-yellow-400 text-black font-semibold rounded-lg hover:bg-yellow-500 transition"
        >
          Explore Products
        </button>
      </div>
    </section>
  );
}
