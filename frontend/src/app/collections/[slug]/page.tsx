"use client";

import { useParams, useRouter } from "next/navigation";
import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { ProductList } from "@/components/product-list";

const collectionConfig: Record<
  string,
  {
    title: string;
    description: string;
    subCategories: { name: string; slug: string; image: string }[];
  }
> = {
  "new-arrivals": {
    title: "New Arrivals",
    description:
      "Discover our latest masterpieces, fresh from the artisan's hands.",
    subCategories: [],
  },
  "best-seller": {
    title: "Best Sellers",
    description: "Our most loved pieces, chosen by you.",
    subCategories: [],
  },
  gold: {
    title: "Fine Gold Jewellery",
    description: "Experience the timeless elegance of 18KT and 22KT gold.",
    subCategories: [],
  },
  silver: {
    title: "Sterling Silver",
    description: "Pure, radiant, and versatile silver collection.",
    subCategories: [],
  },
  diamonds: {
    title: "Forever Diamonds",
    description: "Ethically sourced brilliant diamond jewellery.",
    subCategories: [],
  },
  platinum: {
    title: "Pure Platinum",
    description: "Rare and eternal. Perfect for engagements and milestones.",
    subCategories: [],
  },
  "rare-collections": {
    title: "Rare Collections",
    description: "Exclusive heritage pieces and limited edition artistry.",
    subCategories: [],
  },
  gifting: {
    title: "Gifting Lounge",
    description: "Make their day special with a gift that lasts forever.",
    subCategories: [],
  },
  default: {
    title: "Collection",
    description: "Explore our exclusive jewellery selection.",
    subCategories: [],
  },
};

export default function CollectionCategoryPage() {
  const params = useParams();
  const router = useRouter();

  const slug = typeof params?.slug === "string" ? params.slug : "";
  const config = collectionConfig[slug] || collectionConfig["default"];

  const displayTitle =
    config.title === "Collection"
      ? slug.replace(/-/g, " ").toUpperCase()
      : config.title;

  // Determine query parameters for top-level direct list routes
  // Determine query parameters for top-level direct list routes
  let directQuery = `collection=${slug}`;

  // Marketing Flags
  if (slug === "new-arrivals") directQuery = "isNewArrival=true";
  if (slug === "best-seller") directQuery = "isBestSeller=true";

  // Material Routing
  if (slug === "gold") directQuery = "material=Gold";
  if (slug === "silver") directQuery = "material=Silver";
  if (slug === "platinum") directQuery = "material=Platinum";

  // Gemstone Routing
  if (slug === "diamonds") directQuery = "gemstone=Diamond";
  return (
    <div className="min-h-screen bg-stone-50 pt-32 lg:pt-40 pb-20">
      <div className="container mx-auto px-4 lg:px-8">
        <div className="text-center mb-16 space-y-4">
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-4xl lg:text-6xl font-serif font-bold text-stone-900"
          >
            {displayTitle}
          </motion.h1>
          <div className="h-1 w-24 bg-amber-400 mx-auto rounded-full" />
          <p className="text-stone-500 max-w-2xl mx-auto text-lg">
            {config.description}
          </p>
        </div>

        {config.subCategories.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {config.subCategories.map((sub, idx) => (
              <motion.div
                key={sub.slug}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: idx * 0.1 }}
                onClick={() => router.push(`/collections/${slug}/${sub.slug}`)}
                className="group cursor-pointer relative aspect-4/5 rounded-2xl overflow-hidden shadow-lg hover:shadow-xl transition-all duration-500"
              >
                <Image
                  src={sub.image}
                  alt={sub.name}
                  fill
                  className="object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-linear-to-t from-black/80 via-black/20 to-transparent opacity-80 group-hover:opacity-90 transition-opacity" />
                <div className="absolute bottom-0 left-0 w-full p-8 flex flex-col items-start transform translate-y-2 group-hover:translate-y-0 transition-transform duration-500">
                  <h3 className="text-2xl font-serif font-bold text-white mb-2">
                    {sub.name}
                  </h3>
                  <div className="flex items-center gap-2 text-amber-400 text-sm font-medium opacity-0 group-hover:opacity-100 transition-opacity duration-300 delay-100">
                    <span>View Collection</span>
                    <ArrowRight className="h-4 w-4" />
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        ) : (
          <ProductList slug={slug} filterQuery={directQuery} />
        )}
      </div>
    </div>
  );
}
