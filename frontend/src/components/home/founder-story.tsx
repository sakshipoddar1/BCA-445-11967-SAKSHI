import Image from "next/image";

// NOTE: Replace this with the actual image of Sakshi from your public folder
import FounderImage from "@/public/user/Homepage/sakshii.jpeg"; // Placeholder

export default function FounderStory() {
  return (
    // 1. UPDATED THIS LINE: Changed py-20 md:py-32 to have smaller bottom padding
    <section className="pt-20 pb-8 md:pt-32 md:pb-12 bg-white">
      <div className="container mx-auto px-4 max-w-[1200px]">
        {/* Top Brand Philosophy Text */}
        <div className="text-center max-w-5xl mx-auto mb-20">
          <p className="text-[13px] md:text-sm text-stone-800 leading-relaxed">
            At Jewels, we create jewellery that's made to be worn — every day
            and on the days that matter most. It's premium in quality,
            thoughtful in design, and priced so it feels right. We don't believe
            in saving the good stuff for later.{" "}
            <span className="font-bold">
              Because with Jewels, the sparkle is always yours to keep.
            </span>
          </p>
        </div>

        {/* Section Heading */}
        <div className="text-center mb-16">
          <h2 className="text-lg md:text-xl uppercase tracking-[0.15em] text-stone-900">
            FROM SAKSHI, FOR YOU
          </h2>
        </div>

        {/* Image and Quote Split */}
        {/* 2. UPDATED THIS LINE: Added mb-8 on mobile to push the next component down slightly if needed, but the main space issue is the section padding above. Changed gap to be tighter. */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-16 items-center max-w-5xl mx-auto mb-8 md:mb-0">
          {/* Left: Founder Image */}
          <div className="relative aspect-[4/5] w-full max-w-md mx-auto md:mx-0 overflow-hidden bg-stone-100">
            <Image
              src={FounderImage} // Make sure to swap this with Sakshi's actual image!
              alt="Sakshi - Founder"
              fill
              className="object-cover"
              sizes="(max-width: 768px) 100vw, 50vw"
            />
          </div>

          {/* Right: Founder Quote */}
          <div className="text-center md:text-left px-4 md:px-8">
            <p className="text-[14px] md:text-[15px] text-stone-800 leading-loose">
              "A lot of us find real gold too expensive — and we don't want our
              jewellery locked away. At the same time, imitation jewellery
              fades, breaks, and doesn't last. So at Jewels, we're building
              something in the middle — a new category called Demifine : 18k
              thick gold plating on premium metals, so everyone can enjoy
              jewellery that's trendy, lasting, and high on quality."
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}