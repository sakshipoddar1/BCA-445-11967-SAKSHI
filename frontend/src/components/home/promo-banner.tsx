import Image from "next/image";
import Link from "next/link";

// NOTE: Replace this with the actual banner image from your third screenshot
import PromoImage from "@/public/user/Homepage/banner9.webp"; // Placeholder

export default function PromoBanner() {
  return (
    <section className="w-full relative py-8 md:py-16">
      <div className="container mx-auto px-4 max-w-[1600px]">
        {/* Banner Container */}
        <Link
          href="/collections/gift-combos"
          className="relative block w-full aspect-[2/1] md:aspect-[3/1] lg:aspect-[4/1] overflow-hidden group"
        >
          {/* Background Image */}
          <Image
            src={PromoImage} // <-- Make sure to use your actual "Gift Combos" image here!
            alt="Gift Combos - Flat 50% Off"
            fill
            className="object-cover transition-transform duration-1000 group-hover:scale-105"
            sizes="(max-width: 768px) 100vw, 100vw"
            priority // Good idea to prioritize large banners
          />

          {/* Subtle overlay for text readability, if needed */}
          <div className="absolute inset-0 bg-black/10 transition-colors duration-300 group-hover:bg-black/20" />

          {/* Text Overlay (Positioned to match your screenshot)
          <div className="absolute inset-y-0 right-0 w-full md:w-1/2 flex flex-col justify-center items-center md:items-end pr-8 md:pr-16 lg:pr-24 text-center md:text-right">
            <h3 className="text-white text-lg md:text-2xl font-medium tracking-widest uppercase mb-2">
              GIFT COMBOS
            </h3>
            <h2 className="text-white text-4xl md:text-5xl lg:text-6xl font-bold uppercase tracking-wide mb-6">
              FLAT 50% OFF
            </h2>
            <span className="text-white text-xs md:text-sm uppercase tracking-[0.2em] border-b border-white pb-1 hover:text-stone-200 hover:border-stone-200 transition-colors">
              SHOP NOW
            </span>
          </div> */}
        </Link>
      </div>
    </section>
  );
}
