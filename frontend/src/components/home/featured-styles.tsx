"use client";

import { useState } from "react";
import Image, { StaticImageData } from "next/image";
import { Heart } from "lucide-react";
import Link from "next/link";

// Using placeholder images - replace these with your actual product images
import Product1 from "@/public/user/Homepage/neck.webp";
import Product2 from "@/public/user/Homepage/ear.webp";
import Product3 from "@/public/user/Homepage/brac.webp";
import Product4 from "@/public/user/Homepage/ringgggg.webp";

const TABS = [
  "ALL",
  "NECKLACES",
  "BRACELETS",
  "EARRINGS",
  "RINGS",
  "MENS",
  "MANGALSUTRA",
];

interface Product {
  id: number;
  name: string;
  image: StaticImageData | string;
  basePrice: number;
  originalPrice: number;
  discount: number;
  tag: string;
}

const MOCK_PRODUCTS: Product[] = [
  {
    id: 1,
    name: "Hearts All Over Bracelet",
    image: Product1,
    basePrice: 2229.0,
    originalPrice: 3184.0,
    discount: 30,
    tag: "Buy 1 Get 1",
  },
  {
    id: 2,
    name: "Crystal Love Bangle Bracelet",
    image: Product2,
    basePrice: 2659.0,
    originalPrice: 3799.0,
    discount: 30,
    tag: "Buy 1 Get 1",
  },
  {
    id: 3,
    name: "Athena Solitaire Hoop Earrings",
    image: Product3,
    basePrice: 2258.0,
    originalPrice: 3226.0,
    discount: 30,
    tag: "Buy 1 Get 1",
  },
  {
    id: 4,
    name: "Diamond Affair Bracelet",
    image: Product4,
    basePrice: 2553.0,
    originalPrice: 3647.0,
    discount: 30,
    tag: "Buy 1 Get 1",
  },
];

export default function FeaturedStyles() {
  const [activeTab, setActiveTab] = useState("ALL");

  return (
    <section className="py-16 bg-white">
      <div className="container mx-auto px-4 max-w-[1400px]">
        
        {/* Heading */}
        <div className="text-center mb-10">
          <h2 className="text-xl md:text-2xl uppercase tracking-[0.15em] text-stone-900 mb-8">
            JEWELS TOP STYLES
          </h2>

          {/* Navigation Tabs */}
          <div className="flex flex-wrap items-center justify-center gap-2 md:gap-3">
            {TABS.map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`border border-stone-800 px-4 md:px-6 py-2 text-[10px] md:text-xs uppercase tracking-widest transition-colors ${
                  activeTab === tab
                    ? "bg-black text-white"
                    : "bg-white text-stone-800 hover:bg-stone-50"
                }`}
              >
                {tab}
              </button>
            ))}
          </div>
        </div>

        {/* Product Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {MOCK_PRODUCTS.map((product) => (
            <div key={product.id} className="group flex flex-col bg-white">
              
              {/* Image Container */}
              <div className="relative aspect-[4/5] bg-[#F5F5F5] mb-4 overflow-hidden">
                <Image
                  src={product.image}
                  alt={product.name}
                  fill
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                />

                {/* Ribbon Tag (Buy 1 Get 1) */}
                <div
                  className="absolute top-0 left-0 bg-[#E5D5C5] text-stone-800 text-[10px] md:text-xs px-3 py-1 z-10"
                  style={{
                    clipPath: "polygon(0 0, 100% 0, 90% 50%, 100% 100%, 0 100%)",
                  }}
                >
                  {product.tag}
                </div>

                {/* Floating Action Buttons */}
                <div className="absolute bottom-3 left-3 z-10">
                  <button className="bg-white text-stone-900 p-2.5 rounded-full shadow-md hover:scale-110 transition-transform">
                    <Heart className="w-4 h-4" strokeWidth={1.5} />
                  </button>
                </div>
                
                <div className="absolute bottom-3 right-3 z-10">
                  <button className="bg-white text-stone-500 hover:text-stone-900 px-4 py-2 rounded-full text-[9px] md:text-[10px] uppercase font-semibold tracking-wider shadow-md hover:scale-105 transition-all">
                    ADD TO BAG
                  </button>
                </div>
              </div>

              {/* Product Info */}
              <div className="text-center px-2">
                <Link href="#" className="hover:underline text-stone-800">
                  <h3 className="font-medium text-[13px] md:text-sm mb-1.5 text-stone-800 line-clamp-1">
                    {product.name}
                  </h3>
                </Link>
                <div className="flex items-center justify-center gap-1.5 text-xs md:text-sm">
                  <span className="text-stone-800">
                    ₹ {product.basePrice.toLocaleString("en-IN", { minimumFractionDigits: 2 })}
                  </span>
                  <span className="text-stone-500 line-through text-[11px] md:text-xs">
                    ₹ {product.originalPrice.toLocaleString("en-IN", { minimumFractionDigits: 2 })}
                  </span>
                  <span className="text-teal-700 font-medium text-[11px] md:text-xs">
                    ({product.discount}%)
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* View All Button */}
        <div className="mt-12 flex justify-center">
          <Link
            href="/collections/all"
            className="border border-stone-800 px-10 py-2.5 text-xs font-medium uppercase tracking-widest text-stone-800 hover:bg-stone-50 transition-colors"
          >
            VIEW ALL
          </Link>
        </div>
      </div>
    </section>
  );
}