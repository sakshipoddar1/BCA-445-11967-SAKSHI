"use client";

import { useParams } from "next/navigation";
import { ProductList } from "@/components/product-list";
import Link from "next/link";
import { ChevronRight } from "lucide-react";

export default function SubCollectionPage() {
  const params = useParams();
  const slug = typeof params?.slug === "string" ? params.slug : "";
  const subSlug = typeof params?.subSlug === "string" ? params.subSlug : "";

  const title = subSlug
    .replace(/-/g, " ")
    .replace(/(^\w{1})|(\s+\w{1})/g, (l) => l.toUpperCase());

  // Smart URL parser to build complex backend queries natively
  const getFilterQuery = () => {
    let queryParams = [];

    // 1. Material Check
    if (subSlug.includes("gold")) queryParams.push("material=Gold");
    else if (subSlug.includes("silver")) queryParams.push("material=Silver");
    else if (subSlug.includes("platinum"))
      queryParams.push("material=Platinum");

    // 2. Gemstone Check
    if (subSlug.includes("diamond")) queryParams.push("gemstone=Diamond");

    // 3. Category Check (Use SINGULAR to match database slugs like "gold-ring")
    if (subSlug.includes("ring")) queryParams.push("category=ring");
    else if (subSlug.includes("necklace"))
      queryParams.push("category=necklace");
    else if (subSlug.includes("earring") || subSlug.includes("stud"))
      queryParams.push("category=earring");
    else if (subSlug.includes("bangle") || subSlug.includes("bracelet"))
      queryParams.push("category=bangle");

    // 4. Fallback
    if (queryParams.length === 0) {
      return `collection=${subSlug}`;
    }

    return queryParams.join("&");
  };

  return (
    <div className="min-h-screen bg-stone-50 pt-32 pb-20">
      <div className="container mx-auto px-4 lg:px-8">
        {/* Breadcrumb */}
        <nav className="flex items-center gap-2 text-xs font-medium text-stone-400 mb-8 uppercase tracking-widest">
          <Link href="/" className="hover:text-amber-600 transition-colors">
            Home
          </Link>
          <ChevronRight className="h-3 w-3" />
          <Link
            href={`/collections/${slug}`}
            className="hover:text-amber-600 transition-colors"
          >
            {slug.replace(/-/g, " ")}
          </Link>
          <ChevronRight className="h-3 w-3" />
          <span className="text-stone-900">{title}</span>
        </nav>

        {/* Header */}
        <div className="text-center mb-16">
          <h1 className="text-4xl lg:text-6xl font-serif font-bold text-stone-900 mb-4 tracking-tight">
            {title}
          </h1>
          <div className="h-1 w-20 bg-amber-500 mx-auto rounded-full" />
        </div>

        {/* Product Grid */}
        <ProductList slug={subSlug} filterQuery={getFilterQuery()} />
      </div>
    </div>
  );
}
