"use client";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation"; // Next.js 15 App Router

export default function ProductsList() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const router = useRouter();

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const res = await fetch("/api/products");
        const data = await res.json();
        if (res.ok) setProducts(data.products);
        else console.error(data.error);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };

    fetchProducts();
  }, []);

  if (loading) return <p>Loading products...</p>;

  return (
    <div className="p-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
      {products.map((prod) => (
        <div key={prod._id} className="border rounded-xl p-4 shadow hover:shadow-lg transition flex flex-col">
          <img
            src={prod.image}
            alt={prod.title}
            className="w-full h-48 object-cover rounded"
          />
          <h2 className="text-lg font-bold mt-2">{prod.title}</h2>
          <p className="text-gray-600 mt-1">{prod.description}</p>
          <p className="font-semibold mt-2">Price: ৳{prod.price}</p>
          <p>Quantity: {prod.quantity} | Stock: {prod.stock}</p>

          {/* See Details Button */}
          <button
            onClick={() => router.push(`/products/${prod._id}`)}
            className="mt-auto bg-blue-600 text-white py-2 px-4 rounded hover:bg-blue-700 transition mt-4"
          >
            See Details
          </button>
        </div>
      ))}
    </div>
  );
}
