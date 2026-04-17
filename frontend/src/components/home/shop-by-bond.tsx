"use client";

import Image from "next/image";
import Link from "next/link";

// Placeholder images - इन्हें अपनी असली इमेजेस से रिप्लेस करें!
import WifeImg from "@/public/user/Homepage/wife1.jpg";
import HusbandImg from "@/public/user/Homepage/husband1.jpg";
import MotherImg from "@/public/user/Homepage/mother1.jpg";
import BrothersImg from "@/public/user/Homepage/brother1.jpg";
import SisterImg from "@/public/user/Homepage/sister1.jpg";
import FriendsImg from "@/public/user/Homepage/friends1.jpg";

const BONDS = [
  { id: 1, title: "Wife", image: WifeImg, link: "/collections/gifts-for-wife" },
  {
    id: 2,
    title: "Husband",
    image: HusbandImg,
    link: "/collections/gifts-for-husband",
  },
  {
    id: 3,
    title: "Mother",
    image: MotherImg,
    link: "/collections/gifts-for-mother",
  },
  {
    id: 4,
    title: "Brothers",
    image: BrothersImg,
    link: "/collections/gifts-for-brothers",
  },
  {
    id: 5,
    title: "Sister",
    image: SisterImg,
    link: "/collections/gifts-for-sister",
  },
  {
    id: 6,
    title: "Friends",
    image: FriendsImg,
    link: "/collections/gifts-for-friends",
  },
];

export default function ShopByBond() {
  return (
    <section className="py-12 bg-white">
      <div className="container mx-auto px-4 max-w-[1400px]">
        {/* Heading */}
        <div className="text-center mb-10">
          <h2 className="text-2xl md:text-3xl text-stone-900 font-medium tracking-wide">
            Shop by Bond
          </h2>
        </div>

        {/* Horizontal Scroll on Mobile / Grid on Desktop */}
        <div
          className="flex overflow-x-auto lg:grid lg:grid-cols-6 gap-4 md:gap-6 pb-4 snap-x snap-mandatory scrollbar-hide"
          style={{ scrollbarWidth: "none", msOverflowStyle: "none" }}
        >
          {BONDS.map((bond) => (
            <Link
              key={bond.id}
              href={bond.link}
              className="group flex flex-col flex-none w-[45vw] sm:w-[30vw] md:w-[25vw] lg:w-auto bg-[#EFEFEF] p-2.5 rounded-2xl hover:shadow-md transition-shadow snap-center"
            >
              {/* Image Container with inner rounded corners */}
              <div className="relative aspect-square w-full rounded-xl overflow-hidden mb-3 bg-[#E5D2B8]">
                <Image
                  src={bond.image}
                  alt={bond.title}
                  fill
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                  sizes="(max-width: 1024px) 50vw, 16vw"
                />
              </div>

              {/* Text Label */}
              <div className="text-center pb-1">
                <h3 className="text-stone-900 text-lg md:text-xl font-medium tracking-wide">
                  {bond.title}
                </h3>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
