// frontend/src/app/products/[slug]/page.tsx
"use client";

import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import Image from "next/image";
import api from "@/lib/axios";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  Loader2,
  ShoppingCart,
  Check,
  AlertCircle,
  Truck,
  ShieldCheck,
  ArrowLeft,
  Share2,
  Heart,
} from "lucide-react";
import { useCartStore } from "@/store/cartStore";
import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";

interface Variant {
  id: number;
  name: string;
  sku: string;
  price: number;
  weightGrams: number;
  stock: number;
}

// UPDATED: Matches your new Prisma Schema
interface Product {
  id: number;
  name: string;
  description: string;
  basePrice: number;
  imageUrls: string[];
  category: { name: string };
  material?: string; // "Gold", "Silver", etc.
  gemstone?: string; // "Diamond", "None", etc.
  variants: Variant[];
}

export default function ProductDetailsPage() {
  const { slug } = useParams();

  const [product, setProduct] = useState<Product | null>(null);
  const [loading, setLoading] = useState(true);

  const [selectedVariant, setSelectedVariant] = useState<Variant | null>(null);
  const [activeImage, setActiveImage] = useState("");

  const addItem = useCartStore((state) => state.addItem);

  useEffect(() => {
    const fetchProduct = async () => {
      try {
        setLoading(true);

        const res = await api.get(`/products/slug/${slug}`);
        const data = res.data.data;

        setProduct(data);

        if (data.variants && data.variants.length > 0) {
          setSelectedVariant(data.variants[0]);
        }
        if (data.imageUrls && data.imageUrls.length > 0) {
          setActiveImage(data.imageUrls[0]);
        }
      } catch (err) {
        console.error("Failed to fetch product", err);
      } finally {
        setLoading(false);
      }
    };

    if (slug) fetchProduct();
  }, [slug]);

  const handleAddToCart = () => {
    if (!product || !selectedVariant) return;

    addItem({
      variantId: selectedVariant.id,
      productId: product.id,
      name: product.name,
      image: product.imageUrls[0] || "",
      price: selectedVariant.price,
      quantity: 1,
      variantName: selectedVariant.name,
    });

    alert("Added to cart!");
  };

  if (loading) {
    return (
      <div className="flex h-screen items-center justify-center bg-stone-50">
        <Loader2 className="h-10 w-10 animate-spin text-amber-500" />
      </div>
    );
  }

  if (!product) {
    return (
      <div className="flex flex-col items-center justify-center h-[60vh] gap-4">
        <h2 className="text-2xl font-serif text-stone-900">
          Product Not Found
        </h2>
        <Link href="/">
          <Button variant="outline">Return to Shop</Button>
        </Link>
      </div>
    );
  }

  const currentPrice = selectedVariant
    ? selectedVariant.price
    : product.basePrice;
  const isOutOfStock = selectedVariant ? selectedVariant.stock <= 0 : true;

  return (
    <div className="min-h-screen bg-stone-50 py-12 lg:py-24">
      <div className="container mx-auto px-4 lg:px-8 max-w-7xl">
        {/* Breadcrumb / Back */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          className="mb-8"
        >
          <Link
            href="/"
            className="inline-flex items-center text-sm font-medium text-stone-500 hover:text-stone-900 transition-colors group"
          >
            <ArrowLeft className="h-4 w-4 mr-1 group-hover:-translate-x-1 transition-transform" />
            Back to Collection
          </Link>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20">
          {/* Left: Image Gallery (Sticky) */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="space-y-6 lg:sticky lg:top-24 h-fit"
          >
            <div className="relative aspect-square bg-white rounded-3xl overflow-hidden shadow-lg shadow-stone-200/50 border border-stone-100 group">
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeImage}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.3 }}
                  className="relative w-full h-full"
                >
                  {activeImage ? (
                    <Image
                      src={activeImage}
                      alt={product.name}
                      fill
                      className="object-cover transition-transform duration-700 group-hover:scale-105"
                      priority
                    />
                  ) : (
                    <div className="flex items-center justify-center h-full text-stone-300 bg-stone-50">
                      No Image Available
                    </div>
                  )}
                </motion.div>
              </AnimatePresence>

              {/* Floating Action Buttons */}
              <div className="absolute top-4 right-4 flex flex-col gap-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                <Button
                  size="icon"
                  variant="secondary"
                  className="rounded-full bg-white/90 backdrop-blur-sm shadow-sm hover:bg-white hover:text-red-500 transition-colors"
                >
                  <Heart className="h-5 w-5" />
                </Button>
                <Button
                  size="icon"
                  variant="secondary"
                  className="rounded-full bg-white/90 backdrop-blur-sm shadow-sm hover:bg-white transition-colors"
                >
                  <Share2 className="h-5 w-5" />
                </Button>
              </div>
            </div>

            {/* Thumbnail Strip */}
            {product.imageUrls.length > 1 && (
              <div className="flex gap-4 overflow-x-auto pb-2 scrollbar-hide">
                {product.imageUrls.map((url, idx) => (
                  <button
                    title="Image Thumbnail"
                    key={idx}
                    type="button"
                    onClick={() => setActiveImage(url)}
                    className={`relative w-24 h-24 rounded-xl overflow-hidden flex-shrink-0 transition-all duration-200 ${
                      activeImage === url
                        ? "ring-2 ring-amber-500 ring-offset-2 ring-offset-stone-50 shadow-md scale-105"
                        : "opacity-70 hover:opacity-100 hover:scale-105"
                    }`}
                  >
                    <Image
                      src={url}
                      alt={`View ${idx + 1}`}
                      fill
                      className="object-cover"
                    />
                  </button>
                ))}
              </div>
            )}
          </motion.div>

          {/* Right: Product Details */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2 }}
            className="space-y-8"
          >
            {/* Header Info */}
            <div className="space-y-4 border-b border-stone-200 pb-8">
              <div className="flex items-center gap-3">
                <Badge
                  variant="secondary"
                  className="bg-amber-50 text-amber-800 hover:bg-amber-100 border-amber-100 px-3 py-1 text-xs font-medium tracking-wide uppercase"
                >
                  {product.category?.name || "Jewellery"}
                </Badge>
                {/* Dynamically display "Gold" or "Silver" next to the category badge */}
                {product.material && (
                  <span className="text-xs font-medium text-stone-500 uppercase tracking-wide border-l border-stone-300 pl-3">
                    {product.material}
                  </span>
                )}
              </div>

              <h1 className="text-4xl lg:text-5xl font-serif font-bold text-stone-900 leading-tight">
                {product.name}
              </h1>

              <div className="flex items-end gap-4">
                <span className="text-3xl font-bold text-stone-900">
                  ₹{currentPrice.toLocaleString()}
                </span>
                {selectedVariant && (
                  <span className="text-stone-500 text-sm mb-1.5 font-medium">
                    / {selectedVariant.weightGrams} grams
                  </span>
                )}
              </div>
            </div>

            {/* Description */}
            <div className="prose prose-stone text-stone-600 leading-relaxed">
              <p>{product.description}</p>
            </div>

            {/* Variants Selector */}
            <div className="space-y-4">
              <div className="flex justify-between items-center">
                <label className="text-sm font-semibold text-stone-900 uppercase tracking-wide">
                  Select Variant
                </label>
                {selectedVariant && (
                  <span className="text-xs font-mono text-stone-400">
                    SKU: {selectedVariant.sku}
                  </span>
                )}
              </div>

              <div className="flex flex-wrap gap-3">
                {product.variants.map((v) => {
                  const isSelected = selectedVariant?.id === v.id;
                  return (
                    <button
                      key={v.id}
                      onClick={() => setSelectedVariant(v)}
                      className={`relative px-6 py-3 rounded-lg border text-sm font-medium transition-all duration-200 min-w-[100px] ${
                        isSelected
                          ? "border-amber-500 bg-amber-50 text-amber-900 shadow-sm"
                          : "border-stone-200 bg-white text-stone-600 hover:border-stone-300 hover:bg-stone-50"
                      }`}
                    >
                      <span className="block text-base">{v.name}</span>
                      {isSelected && (
                        <motion.div
                          layoutId="checkmark"
                          className="absolute -top-2 -right-2 bg-amber-500 text-white rounded-full p-0.5 shadow-sm"
                        >
                          <Check className="h-3 w-3" />
                        </motion.div>
                      )}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Specifications Grid */}
            <div className="bg-white rounded-2xl border border-stone-100 p-6 shadow-sm">
              <h3 className="text-sm font-semibold text-stone-900 uppercase tracking-wide mb-4">
                Product Specifications
              </h3>
              <div className="grid grid-cols-2 gap-y-4 gap-x-8 text-sm">
                <div className="flex justify-between border-b border-stone-100 pb-2">
                  <span className="text-stone-500">Material</span>
                  <span className="font-medium text-stone-900">
                    {product.material || "N/A"}
                  </span>
                </div>
                <div className="flex justify-between border-b border-stone-100 pb-2">
                  <span className="text-stone-500">Gemstone</span>
                  <span className="font-medium text-stone-900">
                    {product.gemstone || "N/A"}
                  </span>
                </div>
                <div className="flex justify-between border-b border-stone-100 pb-2">
                  <span className="text-stone-500">Category</span>
                  <span className="font-medium text-stone-900">
                    {product.category?.name || "N/A"}
                  </span>
                </div>
                {selectedVariant && (
                  <div className="flex justify-between border-b border-stone-100 pb-2">
                    <span className="text-stone-500">Weight</span>
                    <span className="font-medium text-stone-900">
                      {selectedVariant.weightGrams} g
                    </span>
                  </div>
                )}
              </div>
            </div>

            {/* Actions & Stock */}
            <div className="space-y-6 pt-4">
              {/* Stock Indicator */}
              <div className="flex items-center gap-3">
                {isOutOfStock ? (
                  <div className="flex items-center text-red-600 gap-2 text-sm font-medium bg-red-50 px-3 py-1.5 rounded-full">
                    <AlertCircle size={16} /> Out of Stock
                  </div>
                ) : (
                  <div className="flex items-center text-green-700 gap-2 text-sm font-medium bg-green-50 px-3 py-1.5 rounded-full">
                    <div className="h-2 w-2 rounded-full bg-green-500 animate-pulse" />
                    In Stock & Ready to Ship
                  </div>
                )}
              </div>

              {/* Add to Cart */}
              <div className="flex gap-4">
                <Button
                  size="lg"
                  className="flex-1 h-14 text-lg font-medium bg-stone-900 hover:bg-stone-800 shadow-xl shadow-stone-900/20 hover:shadow-stone-900/30 transition-all rounded-xl"
                  disabled={isOutOfStock}
                  onClick={handleAddToCart}
                >
                  <ShoppingCart className="mr-2 h-5 w-5" />
                  {isOutOfStock ? "Unavailable" : "Add to Cart"}
                </Button>
              </div>

              {/* Trust Badges */}
              <div className="grid grid-cols-2 gap-4 pt-6">
                <div className="flex items-center gap-3 text-sm text-stone-600">
                  <Truck className="h-5 w-5 text-amber-600" />
                  <span>Free Insured Shipping</span>
                </div>
                <div className="flex items-center gap-3 text-sm text-stone-600">
                  <ShieldCheck className="h-5 w-5 text-amber-600" />
                  <span>BIS Hallmarked</span>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
