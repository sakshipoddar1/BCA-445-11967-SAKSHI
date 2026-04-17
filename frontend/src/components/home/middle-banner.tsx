import Image from "next/image";
import Link from "next/link";

// NOTE: Replace this with your specific banner image for this section
import MidBannerImg from "@/public/user/Homepage/bond.webp";

export default function MiddleBanner() {
  return (
    <section className="w-full py-6 md:py-10 bg-white">
      <div className="container mx-auto px-4 max-w-[1400px]">
        <Link
          href="/collections/new-arrivals"
          className="relative block w-full aspect-[21/9] md:aspect-[5/1] overflow-hidden rounded-md group"
        >
          <Image
            src={MidBannerImg}
            alt="Mid Page Promotion"
            fill
            className="object-cover transition-transform duration-1000 group-hover:scale-105"
            sizes="(max-width: 768px) 100vw, 1400px"
          />

          {/* Light Overlay */}
          <div className="absolute inset-0 bg-black/10 transition-opacity group-hover:bg-black/20" />

          {/* Text Overlay
          <div className="absolute inset-0 flex flex-col items-center justify-center text-center p-4">
            <h3 className="text-white text-[10px] md:text-xs tracking-[0.4em] uppercase font-bold mb-2 drop-shadow-sm">
              Limited Edition
            </h3>
            <h2 className="text-white text-2xl md:text-4xl font-serif font-semibold drop-shadow-md">
              Timeless Classics for Every Bond
            </h2> }
          </div> */}
        </Link>
      </div>
    </section>
  );
}
