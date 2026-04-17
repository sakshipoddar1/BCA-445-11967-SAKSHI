import Image from "next/image";
import { Instagram } from "lucide-react";
import Banner1 from "@/public/user/Homepage/daimondd.webp";
import BraceletsImg from "@/public/user/Homepage/daimond neckless.webp";

const FEED_IMAGES = [Banner1, BraceletsImg, Banner1, BraceletsImg, Banner1];

export default function InstaFeed() {
  return (
    <section className="py-16 bg-white overflow-hidden">
      <div className="text-center mb-10">
        <h2 className="text-lg md:text-xl uppercase tracking-[0.2em] text-stone-900 mb-2">
          Styled By You
        </h2>
        <a
          href="#"
          className="text-xs text-stone-500 hover:text-stone-900 transition-colors tracking-widest"
        >
          @Jewels
        </a>
      </div>
      <div className="flex gap-1 px-1 overflow-x-auto snap-x scrollbar-hide">
        {FEED_IMAGES.map((img, idx) => (
          <a
            title="cbsdfg"
            key={idx}
            href="#"
            target="_blank"
            rel="noopener noreferrer"
            className="group relative flex-none w-[60vw] md:w-[20vw] aspect-square bg-stone-100 snap-center overflow-hidden"
          >
            <Image
              src={img}
              alt="UGC"
              fill
              className="object-cover group-hover:scale-110 transition-transform duration-700"
            />
            <div className="absolute inset-0 bg-black/0 group-hover:bg-black/30 transition-colors duration-300 flex items-center justify-center">
              <Instagram className="text-white opacity-0 group-hover:opacity-100 transition-opacity duration-300 w-8 h-8" />
            </div>
          </a>
        ))}
      </div>
    </section>
  );
}
