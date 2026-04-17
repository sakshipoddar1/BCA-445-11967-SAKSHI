import Image from "next/image";
import Link from "next/link";
import Banner1 from "@/public/user/Homepage/her.webp";
import RingsImg from "@/public/user/Homepage/him.webp"; // Assuming this is the 'Him' image or similar

export default function GiftingEdit() {
  return (
    <section className="py-16 bg-white">
      <div className="container mx-auto px-4 max-w-[1200px]">
        {/* Section Header */}
        <div className="text-center mb-10">
          <h2 className="text-2xl md:text-3xl font-medium text-stone-800">
            Shop By Recipient
          </h2>
        </div>

        {/* Two Column Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          
          {/* Card: For Her */}
          <Link href="/gifts/for-her" className="group block">
            <div className="bg-[#F5F3F0] rounded-lg p-4 transition-shadow hover:shadow-md">
              <div className="relative aspect-[1/1] overflow-hidden rounded-md mb-6">
                <Image
                  src={Banner1}
                  alt="Gifts for Her"
                  fill
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                />
              </div>
              <div className="flex items-center justify-center gap-2 pb-2">
                <span className="text-lg md:text-xl font-light text-stone-800">
                  Gifts For <span className="font-semibold">Her</span>
                </span>
                <div className="w-5 h-5 rounded-full bg-black flex items-center justify-center">
                  <span className="text-white text-[10px]">▶</span>
                </div>
              </div>
            </div>
          </Link>

          {/* Card: For Him */}
          <Link href="/gifts/for-him" className="group block">
            <div className="bg-[#F5F3F0] rounded-lg p-4 transition-shadow hover:shadow-md">
              <div className="relative aspect-[1/1] overflow-hidden rounded-md mb-6">
                <Image
                  src={RingsImg} 
                  alt="Gifts for Him"
                  fill
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                />
              </div>
              <div className="flex items-center justify-center gap-2 pb-2">
                <span className="text-lg md:text-xl font-light text-stone-800">
                  Gifts For <span className="font-semibold">Him</span>
                </span>
                <div className="w-5 h-5 rounded-full bg-black flex items-center justify-center">
                  <span className="text-white text-[10px]">▶</span>
                </div>
              </div>
            </div>
          </Link>

        </div>
      </div>
    </section>
  );
}