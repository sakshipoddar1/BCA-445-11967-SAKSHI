"use client";
import React, { useState } from "react";
import { motion } from "framer-motion";
import Image from "next/image";
import Bracelets from "@/public/user/Homepage/Bracelets.png";
import Earrings from "@/public/user/Homepage/Earrings.png";
import Necklaces from "@/public/user/Homepage/Necklace.png";
import Mens from "@/public/user/Homepage/Mens.png";
import Rings from "@/public/user/Homepage/Rings.png";
import Mangalsutra from "@/public/user/Homepage/mangalsutras.png";

const JEWELRY_DATA = [
  { id: 1, name: "Bracelets", price: "2000", image: Bracelets },
  {
    id: 2,
    name: "Pearl Drop Earrings",
    price: "1200",
    image: Earrings,
  },
  { id: 3, name: "Snake Chain", price: "9506", image: Necklaces },
  { id: 4, name: "Stellar Studs", price: "6554", image: Mens },
  { id: 5, name: "Rings", price: "82415", image: Rings },
  { id: 6, name: "Mangalsutra", price: "654485", image: Mangalsutra },
];

const JewelryMarquee = () => {
  const [isPaused, setIsPaused] = useState(false);

  return (
    <section className="py-24 bg-[#FCFCFC] overflow-hidden">
      {/* <div className="container mx-auto px-4 text-center mb-16">
        <div className="h-px w-20 bg-teal-950/20 mx-auto mt-6"></div>
      </div> */}

      <div className="relative flex">
        <motion.div
          className="flex flex-nowrap min-w-max gap-8 px-4" // min-w-max prevents cards from collapsing
          animate={{ x: isPaused ? undefined : [0, "-50%"] }}
          transition={{
            repeat: Infinity,
            ease: "linear",
            duration: 30,
          }}
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => setIsPaused(false)}
        >
          {/* We use a combined array to ensure the loop is seamless */}
          {[...JEWELRY_DATA, ...JEWELRY_DATA].map((item, idx) => (
            <div
              key={`${item.id}-${idx}`}
              className="relative w-72 md:w-80 flex-shrink-0 group cursor-pointer"
            >
              {/* Image Container - Forced height via aspect ratio */}
              <div className="relative aspect-[4/5] w-full overflow-hidden bg-gray-100 mb-6 transition-all duration-500 group-hover:shadow-2xl group-hover:shadow-black/10">
                <Image
                  src={item.image}
                  alt={item.name}
                  fill
                  priority={idx < 4}
                  className="object-cover transition-transform duration-1000 ease-out group-hover:scale-110"
                  sizes="(max-width: 768px) 288px, 320px"
                />
                {/* Overlay shadow for depth */}
                <div className="absolute inset-0 bg-black/0 group-hover:bg-black/5 transition-colors duration-500" />
              </div>

              {/* Text Label */}
              <div className="text-center">
                <h3 className="text-teal-950 font-medium text-xs md:text-sm uppercase tracking-[0.2em] mb-2">
                  {item.name}
                </h3>
                <p className="text-gray-400 font-light text-sm italic">
                  ₹{Number(item.price).toLocaleString("en-IN")}
                </p>
              </div>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default JewelryMarquee;
