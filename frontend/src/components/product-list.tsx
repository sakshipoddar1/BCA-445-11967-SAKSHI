"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Loader2 } from "lucide-react";
import api from "@/lib/axios";
import { ProductCard } from "@/components/product-card"; // Reusing your beautiful Card UI

interface Product {
  id: number;
  name: string;
  slug: string;
  basePrice: number;
  imageUrls: string[];
  category: { name: string };
  material?: string;
  gemstone?: string;
  isNewArrival?: boolean;
  isBestSeller?: boolean;
  variants: { id: number; price: number; name: string }[];
}

interface ProductListProps {
  slug: string;
  filterQuery?: string;
}

export function ProductList({ slug, filterQuery }: ProductListProps) {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        setLoading(true);

        // Fetch based on dynamic filter query (e.g. ?material=Gold&category=rings)
        const finalQuery = filterQuery || `collection=${slug}`;
        const res = await api.get(`products?${finalQuery}`);

        setProducts(res.data.data);
      } catch (err) {
        console.error("Fetch Error:", err);
      } finally {
        setLoading(false);
      }
    };
    fetchProducts();
  }, [slug, filterQuery]);

  if (loading)
    return (
      <div className="py-20 flex justify-center w-full">
        <Loader2 className="animate-spin h-8 w-8 text-amber-500" />
      </div>
    );

  if (products.length === 0)
    return (
      <div className="py-20 text-center flex flex-col items-center w-full">
        <p className="text-lg text-stone-500 mb-2">
          No items found in this collection yet.
        </p>
        <Link href="/">
          <button className="mt-4 text-amber-700 font-medium hover:underline">
            Browse all products
          </button>
        </Link>
      </div>
    );

  return (
    <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 lg:gap-8 w-full">
      {products.map((product) => (
        <ProductCard key={product.id} product={product} />
      ))}
    </div>
  );
}
