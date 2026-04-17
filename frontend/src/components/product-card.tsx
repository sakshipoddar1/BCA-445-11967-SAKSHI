
// frontend/src/components/product-card.tsx
"use client";

import Image from "next/image";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardFooter } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { ShoppingCart, Star } from "lucide-react";

// Updated Interface to match backend Product model
interface ProductProps {
  id: number;
  name: string;
  slug: string;
  basePrice: number;
  imageUrls: string[];
  category: { name: string };
  material?: string; // From backend
  gemstone?: string; // From backend
  isNewArrival?: boolean; // From backend
  isBestSeller?: boolean; // From backend
}

export function ProductCard({ product }: { product: ProductProps }) {
  return (
    <Card className="overflow-hidden group hover:shadow-xl transition-all duration-500 border-none bg-white rounded-3xl">
      <Link href={`/product/${product.slug}`}>
        <div className="relative aspect-[4/5] bg-stone-100 overflow-hidden">
          {product.imageUrls[0] ? (
            <Image
              src={product.imageUrls[0]}
              alt={product.name}
              fill
              className="object-cover group-hover:scale-110 transition-transform duration-1000"
              sizes="(max-width: 768px) 100vw, 33vw"
            />
          ) : (
            <div className="flex items-center justify-center h-full text-stone-300">
              No Image
            </div>
          )}

          {/* Top Left: Category Badge */}
          <Badge className="absolute top-3 left-3 bg-white/90 text-stone-900 hover:bg-white border-none shadow-sm font-bold text-[10px] tracking-widest uppercase rounded-full px-3 py-1">
            {product.category.name}
          </Badge>

          {/* Top Right: Status Badges (New/Best Seller) */}
          <div className="absolute top-3 right-3 flex flex-col gap-2 items-end">
            {product.isNewArrival && (
              <Badge className="bg-amber-500 text-white border-none shadow-md font-bold text-[9px] tracking-wider uppercase rounded-full">
                New
              </Badge>
            )}
            {product.isBestSeller && (
              <Badge className="bg-stone-900 text-white border-none shadow-md font-bold text-[9px] tracking-wider uppercase rounded-full flex gap-1 items-center">
                <Star size={8} className="fill-current" /> Best Seller
              </Badge>
            )}
          </div>

          {/* Bottom Left: Material Overlay */}
          {product.material && (
            <div className="absolute bottom-3 left-3">
              <span className="text-[10px] font-bold text-white/80 bg-black/20 backdrop-blur-md px-2 py-1 rounded-md uppercase tracking-widest">
                {product.material}
              </span>
            </div>
          )}
        </div>
      </Link>

      <CardContent className="p-5">
        <div className="flex justify-between items-start gap-2 mb-1">
          <h3 className="font-serif text-lg font-medium text-stone-900 truncate">
            {product.name}
          </h3>
        </div>

        <div className="flex items-baseline gap-2">
          <p className="text-amber-700 font-bold text-xl">
            ₹{product.basePrice.toLocaleString()}
          </p>
          {/* Mock original price for luxury feel if it's a best seller */}
          {product.isBestSeller && (
            <span className="text-stone-400 text-sm line-through decoration-stone-300">
              ₹{(product.basePrice * 1.2).toLocaleString()}
            </span>
          )}
        </div>
      </CardContent>

      <CardFooter className="p-5 pt-0">
        <Link href={`/product/${product.slug}`} className="w-full">
          <Button
            variant="outline"
            className="w-full gap-2 border-stone-200 text-stone-600 hover:border-amber-600 hover:text-amber-700 hover:bg-amber-50 rounded-full transition-all py-6"
          >
            View Details
          </Button>
        </Link>
      </CardFooter>
    </Card>
  );
}
