"use client";

import { useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { ChevronLeft, ChevronRight } from "lucide-react";

// Example Mock Data - Replace with your own images
import Product1Image from "@/public/user/Homepage/day.webp";
import Product2Image from "@/public/user/Homepage/night.webp";
import Product3Image from "@/public/user/Homepage/party.webp";
import Product4Image from "@/public/user/Homepage/office.webp";
import Product5Image from "@/public/user/Homepage/wedding.jpg";
import Product6Image from "@/public/user/Homepage/date.jpg";

// Updated data structure to match the "Occasion" style from your screenshot
const CAROUSEL_ITEMS = [
  { id: 1, title: "DAILY WEAR", image: Product1Image, link: "#" },
  { id: 2, title: "DATE NIGHT", image: Product6Image, link: "#" },
  { id: 3, title: "PARTY WEAR", image: Product3Image, link: "#" },
  { id: 4, title: "OFFICE WEAR", image: Product4Image, link: "#" },
  { id: 5, title: "WEDDING WEAR", image: Product5Image, link: "#" },
  { id: 6, title: "EVENING WEAR", image: Product2Image, link: "#" },
];

// 1. ADD THIS INTERFACE to accept a custom title
interface ProductCarouselProps {
  title: string;
}

// 2. PASS THE TITLE INTO THE COMPONENT
export default function ProductCarousel({ title }: ProductCarouselProps) {
  const scrollRef = useRef<HTMLDivElement>(null);

  // Function to handle sliding left and right
  const scroll = (direction: "left" | "right") => {
    if (scrollRef.current) {
      // Scroll by roughly the width of one card
      const scrollAmount = scrollRef.current.clientWidth / (window.innerWidth > 768 ? 3 : 1);
      scrollRef.current.scrollBy({
        left: direction === "left" ? -scrollAmount : scrollAmount,
        behavior: "smooth",
      });
    }
  };

  return (
    <section className="py-16 bg-white">
      <div className="container mx-auto px-4 max-w-[1400px] relative">

        {/* DYNAMIC SECTION HEADER */}
        <div className="text-center mb-12">
          <h2 className="text-xl md:text-2xl uppercase tracking-[0.2em] text-stone-900">
            {title}
          </h2>
          <div className="h-px w-16 bg-teal-950/20 mx-auto mt-6"></div>
        </div>

        {/* Carousel Wrapper */}
        <div className="relative group">

          {/* Scrollable Container (Hides scrollbar but allows sliding) */}
          <div
            ref={scrollRef}
            className="flex gap-4 overflow-x-auto snap-x snap-mandatory scrollbar-hide pb-4"
            style={{ scrollbarWidth: "none", msOverflowStyle: "none" }}
          >
            {CAROUSEL_ITEMS.map((item) => (
              <Link
                key={item.id}
                href={item.link}
                className="relative flex-none w-[80vw] md:w-[45vw] lg:w-[30vw] aspect-[3/4] snap-center overflow-hidden group/card block"
              >
                {/* Background Image */}
                <Image
                  src={item.image}
                  alt={item.title}
                  fill
                  className="object-cover transition-transform duration-1000 group-hover/card:scale-105"
                  sizes="(max-width: 768px) 80vw, (max-width: 1024px) 45vw, 30vw"
                />

                {/* Bottom Dark Gradient for text readability */}
                <div className="absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />

                {/* Bottom Centered Text & Icon */}
                <div className="absolute inset-x-0 bottom-8 flex flex-col items-center">
                  <h3 className="text-white text-base md:text-lg tracking-widest uppercase mb-4 font-medium">
                    {item.title}
                  </h3>

                  {/* Small Circle Arrow (Appears at the bottom just like the screenshot) */}
                  <div className="w-8 h-8 bg-white rounded-full flex items-center justify-center shadow-lg transform transition-transform duration-300 group-hover/card:scale-110">
                    <ChevronRight className="w-4 h-4 text-stone-900" strokeWidth={2} />
                  </div>
                </div>
              </Link>
            ))}
          </div>

          {/* Left Arrow Button (Appears on hover) */}
          <button
            onClick={() => scroll("left")}
            className="absolute left-2 lg:-left-6 top-1/2 -translate-y-1/2 z-10 w-12 h-12 flex items-center justify-center rounded-full bg-white text-stone-900 shadow-xl opacity-0 md:group-hover:opacity-100 transition-all duration-300 hover:scale-110"
            aria-label="Scroll left"
          >
            <ChevronLeft className="w-6 h-6" strokeWidth={1.5} />
          </button>

          {/* Right Arrow Button (Appears on hover) */}
          <button
            onClick={() => scroll("right")}
            className="absolute right-2 lg:-right-6 top-1/2 -translate-y-1/2 z-10 w-12 h-12 flex items-center justify-center rounded-full bg-white text-stone-900 shadow-xl opacity-0 md:group-hover:opacity-100 transition-all duration-300 hover:scale-110"
            aria-label="Scroll right"
          >
            <ChevronRight className="w-6 h-6" strokeWidth={1.5} />
          </button>

        </div>
      </div>
    </section>
  );
}
