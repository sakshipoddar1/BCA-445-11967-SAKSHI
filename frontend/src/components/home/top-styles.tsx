"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Heart, Loader2, Star } from "lucide-react";
import { useRouter } from "next/navigation";
import api from "@/lib/axios";


import { useCartStore } from "@/store/cartStore";


interface Product {
  id: number;
  name: string;
  slug: string;
  basePrice: number;
  imageUrls: string[];
  material?: string;
  isBestSeller?: boolean;
}

export default function TopStyles() {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);

  const router = useRouter();


  const { addItem } = useCartStore();

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const res = await api.get("/products?limit=8");
        if (res.data && res.data.success) {
          setProducts(res.data.data);
        }
      } catch (error) {
        console.error("Failed to fetch products:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchProducts();
  }, []);


  const handleAddToCart = (product: Product) => {

    addItem({
      variantId: product.id,
      productId: product.id,
      name: product.name,
      image:
        product.imageUrls && product.imageUrls.length > 0
          ? product.imageUrls[0]
          : "",
      price: product.basePrice,
      quantity: 1,
      variantName: "Standard",
    });


    router.push("/cart");
  };

  return (
    <section className="py-16 bg-[#FAFAFA]">
      <div className="container mx-auto px-4 max-w-[1400px]">
        {/* Section Heading */}
        <div className="text-center mb-10">
          <h2 className="text-2xl md:text-3xl tracking-wide text-stone-800 font-medium">
            NEW ARRIVALS
          </h2>
        </div>

        {loading ? (
          <div className="flex justify-center items-center py-20">
            <Loader2 className="w-8 h-8 animate-spin text-[#F27A92]" />
          </div>
        ) : (
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
            {products.map((product) => {

              const mockOriginalPrice = Math.round(product.basePrice * 1.4);

              return (
                <div
                  key={product.id}
                  className="group flex flex-col relative bg-[#FAFAFA] hover:shadow-sm transition-shadow rounded-sm overflow-hidden"
                >
                  {/* Image Area */}
                  <div className="relative aspect-square bg-[#F5F5F5] flex items-center justify-center overflow-hidden mb-3">
                    {/* Pink Bestseller Ribbon */}
                    <div
                      className="absolute top-0 left-0 bg-[#F27A92] text-white text-[10px] md:text-xs px-3 py-1 font-medium z-10"
                      style={{
                        clipPath: "polygon(0 0, 100% 0, 85% 100%, 0% 100%)",
                      }}
                    >
                      Bestseller
                    </div>

                    <Link
                      href={`/product/${product.slug}`}
                      className="absolute inset-0 z-0"
                    >
                      {product.imageUrls && product.imageUrls.length > 0 ? (
                        <Image
                          src={product.imageUrls[0]}
                          alt={product.name}
                          fill
                          className="object-contain p-2 mix-blend-multiply transition-transform duration-700 group-hover:scale-105"
                          sizes="(max-width: 768px) 50vw, 25vw"
                        />
                      ) : (
                        <div className="w-full h-full bg-stone-100 flex items-center justify-center text-stone-400 text-xs">
                          No Image
                        </div>
                      )}
                    </Link>

                    {/* Wishlist Heart Icon */}
                    <button
                      className="absolute top-3 right-3 text-[#F27A92] hover:scale-110 transition-transform z-10 bg-white/50 p-1.5 rounded-full"
                      aria-label="Add to wishlist"
                    >
                      <Heart
                        className="w-4 h-4 md:w-5 md:h-5"
                        strokeWidth={2}
                      />
                    </button>

                    {/* Rating Badge */}
                    <div className="absolute bottom-3 left-3 bg-white text-[9px] md:text-[10px] px-1.5 py-0.5 rounded shadow-sm flex items-center gap-1 text-stone-600 font-medium z-10">
                      4.8{" "}
                      <Star className="w-2.5 h-2.5 text-[#F5A623] fill-[#F5A623]" />{" "}
                      | 927
                    </div>
                  </div>

                  {/* Product Details Area */}
                  <div className="flex flex-col flex-grow px-1">
                    {/* Price Block */}
                    <div className="flex items-end gap-2 mb-1">
                      <span className="text-sm md:text-base font-bold text-stone-900">
                        ₹{product.basePrice.toLocaleString("en-IN")}
                      </span>
                      <span className="text-stone-400 line-through text-[11px] md:text-xs mb-0.5">
                        ₹{mockOriginalPrice.toLocaleString("en-IN")}
                      </span>
                    </div>

                    {/* Title */}
                    <Link href={`/product/${product.slug}`}>
                      <h3 className="text-[12px] md:text-[13px] text-stone-500 line-clamp-1 hover:text-stone-800 transition-colors mb-1.5">
                        {product.name}
                      </h3>
                    </Link>

                    {/* Coupon Text */}
                    <p className="text-[#1D4E89] text-[10px] md:text-[11px] font-semibold mb-3">
                      EXTRA 15% OFF with coupon
                    </p>

                    {/* Add to Cart Button */}
                    <button
                      onClick={() => handleAddToCart(product)}
                      className="w-full bg-[#FCE3E8] hover:bg-[#F9D0DA] text-stone-900 py-2.5 md:py-3 rounded-md text-[13px] md:text-sm font-medium transition-colors mt-auto"
                    >
                      Add to Cart
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        )}

        {/* Bottom Actions (View More Pill Button) */}
        {!loading && products.length > 0 && (
          <div className="mt-12 flex justify-center">
            <Link
              href="/collections/new-arrivals"
              className="border border-stone-800 px-8 py-2.5 rounded-full text-[13px] md:text-sm font-medium text-stone-800 hover:bg-stone-50 transition-colors"
            >
              View More
            </Link>
          </div>
        )}
      </div>
    </section>
  );
}
