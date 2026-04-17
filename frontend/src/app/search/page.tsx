"use client";

import { useSearchParams } from "next/navigation";
import { ProductList } from "@/components/product-list";
import { Suspense } from "react";
import { Loader2 } from "lucide-react";

function SearchResults() {
  const searchParams = useSearchParams();
  const q = searchParams.get("q") || "";

  return (
    <div className="min-h-screen bg-stone-50 pt-32 lg:pt-40 pb-20">
      <div className="container mx-auto px-4 lg:px-8 max-w-7xl">
        <div className="text-center mb-16 space-y-4">
          <h1 className="text-4xl lg:text-5xl font-serif font-bold text-stone-900">
            Search Results
          </h1>
          <div className="h-1 w-24 bg-amber-400 mx-auto rounded-full" />
          <p className="text-stone-500 text-lg">
            {q ? (
              <>
                Showing results for{" "}
                <span className="font-bold text-stone-900">"{q}"</span>
              </>
            ) : (
              "Please enter a search term"
            )}
          </p>
        </div>

        {/* If there is a query, pass it to the ProductList component! */}
        {q ? (
          <ProductList
            slug="search"
            filterQuery={`search=${encodeURIComponent(q)}`}
          />
        ) : (
          <div className="text-center text-stone-400 py-10">
            Type something in the search bar above to get started.
          </div>
        )}
      </div>
    </div>
  );
}

// Next.js requires components using useSearchParams to be wrapped in a Suspense boundary
export default function SearchPage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen flex items-center justify-center">
          <Loader2 className="animate-spin h-10 w-10 text-amber-500" />
        </div>
      }
    >
      <SearchResults />
    </Suspense>
  );
}
