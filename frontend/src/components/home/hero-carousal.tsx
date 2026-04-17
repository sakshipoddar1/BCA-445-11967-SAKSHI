"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import { motion, AnimatePresence, Variants } from "framer-motion";
import { ChevronLeft, ChevronRight } from "lucide-react";

// Import your 4 images directly here
import Banner1 from "@/public/user/Homepage/Banner4.jpeg";
import Banner2 from "@/public/user/Homepage/Banner3.jpeg";
import Banner3 from "@/public/user/Homepage/banner2.webp";
import Banner4 from "@/public/user/Homepage/banner3.webp";

// Hardcode the 4 images into an array
const DEFAULT_IMAGES = [Banner1, Banner2, Banner3, Banner4];

export default function HeroCarousel() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [direction, setDirection] = useState(0);
  const [isPaused, setIsPaused] = useState(false); // Added pause state

  // Framer Motion variants for smooth sliding
  const slideVariants: Variants = {
    enter: (direction: number) => ({
      x: direction > 0 ? "100%" : "-100%",
      opacity: 0.5,
    }),
    center: {
      zIndex: 1,
      x: 0,
      opacity: 1,
      transition: { duration: 0.6, ease: [0.32, 0.72, 0, 1] },
    },
    exit: (direction: number) => ({
      zIndex: 0,
      x: direction < 0 ? "100%" : "-100%",
      opacity: 0.5,
      transition: { duration: 0.6, ease: [0.32, 0.72, 0, 1] },
    }),
  };

  const handleNext = () => {
    setDirection(1);
    setCurrentIndex((prev) =>
      prev + 1 === DEFAULT_IMAGES.length ? 0 : prev + 1,
    );
  };

  const handlePrev = () => {
    setDirection(-1);
    setCurrentIndex((prev) =>
      prev - 1 < 0 ? DEFAULT_IMAGES.length - 1 : prev - 1,
    );
  };

  const goToSlide = (index: number) => {
    setDirection(index > currentIndex ? 1 : -1);
    setCurrentIndex(index);
  };

  // Auto-slide effect (Slides every 5 seconds)
  useEffect(() => {
    // If user is hovering over the carousel, don't auto-slide
    if (isPaused) return;

    const timer = setInterval(() => {
      handleNext();
    }, 5000);

    return () => clearInterval(timer);
  }, [currentIndex, isPaused]); // Added isPaused to dependency array

  return (
    <section
      className="relative w-full h-[60vh] md:h-[75vh] lg:h-[85vh] overflow-hidden bg-stone-100 group"
      onMouseEnter={() => setIsPaused(true)} // Pause auto-slide on hover
      onMouseLeave={() => setIsPaused(false)} // Resume auto-slide when mouse leaves
    >
      <AnimatePresence initial={false} custom={direction}>
        <motion.div
          key={currentIndex}
          custom={direction}
          variants={slideVariants}
          initial="enter"
          animate="center"
          exit="exit"
          className="absolute inset-0 w-full h-full"
        >
          <Image
            src={DEFAULT_IMAGES[currentIndex]}
            alt={`Carousel Slide ${currentIndex + 1}`}
            fill
            priority={currentIndex === 0}
            className="object-cover"
            sizes="100vw"
          />
        </motion.div>
      </AnimatePresence>

      {/* Navigation Arrows - Visible on hover */}
      <button
        onClick={handlePrev}
        className="absolute left-4 md:left-8 top-1/2 -translate-y-1/2 z-10 p-3 rounded-full bg-white/30 text-white backdrop-blur-sm opacity-0 group-hover:opacity-100 transition-all duration-300 hover:bg-white hover:text-stone-900"
        aria-label="Previous slide"
      >
        <ChevronLeft className="w-6 h-6" />
      </button>

      <button
        onClick={handleNext}
        className="absolute right-4 md:right-8 top-1/2 -translate-y-1/2 z-10 p-3 rounded-full bg-white/30 text-white backdrop-blur-sm opacity-0 group-hover:opacity-100 transition-all duration-300 hover:bg-white hover:text-stone-900"
        aria-label="Next slide"
      >
        <ChevronRight className="w-6 h-6" />
      </button>

      {/* Dot Indicators */}
      <div className="absolute bottom-6 inset-x-0 flex justify-center gap-2.5 z-10">
        {DEFAULT_IMAGES.map((_, idx) => (
          <button
            key={idx}
            onClick={() => goToSlide(idx)}
            className={`transition-all duration-300 rounded-full ${
              currentIndex === idx
                ? "w-8 h-2 bg-white"
                : "w-2 h-2 bg-white/50 hover:bg-white/80"
            }`}
            aria-label={`Go to slide ${idx + 1}`}
          />
        ))}
      </div>
    </section>
  );
}
