import Image, { StaticImageData } from "next/image";
import Link from "next/link";
import { ChevronRight } from "lucide-react";

// NOTE: Replace these with your actual image imports
import EarringsImg from "@/public/user/Homepage/Earrings.png";
import NecklacesImg from "@/public/user/Homepage/Necklace.png";
import BraceletsImg from "@/public/user/Homepage/Bracelets.png";
import MangalsutraImg from "@/public/user/Homepage/mangalsutras.png";
import MensImg from "@/public/user/Homepage/Mens.png";
import RingsImg from "@/public/user/Homepage/Rings.png";

interface Category {
  id: number;
  name: string;
  href: string;
  image: string | StaticImageData;
}

const CATEGORIES: Category[] = [
  { id: 1, name: "EARRINGS", href: "/category/earrings", image: EarringsImg },
  {
    id: 2,
    name: "NECKLACES",
    href: "/category/necklaces",
    image: NecklacesImg,
  },
  {
    id: 3,
    name: "BRACELETS",
    href: "/category/bracelets",
    image: BraceletsImg,
  },
  {
    id: 4,
    name: "MANGALSUTRAS",
    href: "/category/mangalsutras",
    image: MangalsutraImg,
  },
  { id: 5, name: "MENS", href: "/category/mens", image: MensImg },
  { id: 6, name: "RINGS", href: "/category/rings", image: RingsImg },
];

export default function CategoryGrid() {
  return (
    <section className="w-full bg-white py-12">
      {/* Section Heading */}
      <div className="text-center mb-8">
        <h2 className="text-[13px] md:text-sm uppercase tracking-[0.2em] text-stone-800">
          EVERYDAY DEMIFINE JEWELLERY
        </h2>
      </div>

      {/* Grid Container - gap-1 creates the thin borders between images */}
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-1 px-1">
        {CATEGORIES.map((category) => (
          <Link
            key={category.id}
            href={category.href}
            className="group relative block aspect-[4/5] bg-[#B3D6B5] overflow-hidden"
          >
            {/* Background Image */}
            <Image
              src={category.image}
              alt={category.name}
              fill
              className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
            />

            {/* Bottom Dark Gradient Overlay for text readability */}
            <div className="absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-black/70 via-black/20 to-transparent opacity-90" />

            {/* Bottom Text and Icon */}
            <div className="absolute inset-x-0 bottom-6 flex items-center justify-center gap-1.5 z-10">
              <span className="text-white font-semibold text-[10px] md:text-[11px] uppercase tracking-widest">
                {category.name}
              </span>

              {/* White Circle with Chevron */}
              <div className="flex items-center justify-center w-[14px] h-[14px] bg-white rounded-full group-hover:bg-stone-200 transition-colors">
                <ChevronRight
                  className="w-3 h-3 text-stone-900"
                  strokeWidth={3}
                />
              </div>
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
}
