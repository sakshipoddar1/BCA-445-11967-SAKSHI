import Image from "next/image";
import Link from "next/link";

import BannerImage from "@/public/user/Homepage/banner8.webp"; // Placeholder

export default function SecondaryBanner() {
  return (
    <section className="w-full bg-[#FAFAFA] pt-8 pb-4">
      <div className="container mx-auto px-4 max-w-[1400px]">
        <Link
          href="/collections/new-arrivals"
          className="relative block w-full aspect-[21/9] md:aspect-[4/1] overflow-hidden rounded-sm group shadow-sm"
        >
          {/* Background Image */}
          <Image
            src={BannerImage}
            alt="Discover the New Collection"
            fill
            className="object-cover transition-transform duration-1000 group-hover:scale-105"
            sizes="(max-width: 768px) 100vw, 1400px"
          />

          {/* Dark Overlay for better text visibility */}
          <div className="absolute inset-0 bg-black/20 group-hover:bg-black/30 transition-colors duration-500" />

          {/* Centered Text Overlay
          <div className="absolute inset-0 flex flex-col items-center justify-center text-center p-4">
            <h3 className="text-white text-sm md:text-base tracking-[0.3em] uppercase font-medium mb-2 drop-shadow-md">
              The Wedding Edit
            </h3>
            <h2 className="text-white text-3xl md:text-5xl font-serif font-bold mb-6 drop-shadow-lg">
              Elegance in Every Detail
            </h2>
            <span className="bg-white text-stone-900 px-8 py-3 text-xs md:text-sm font-bold uppercase tracking-widest hover:bg-stone-900 hover:text-white transition-colors duration-300">
              Explore Now
            </span>
          </div> */}
        </Link>
      </div>
    </section>
  );
}
