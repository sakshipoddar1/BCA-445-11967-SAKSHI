import Image from "next/image";

// Placeholder images - Replace with your actual product/customer photos
import Product1 from "@/public/user/Homepage/vir.webp";
import Product2 from "@/public/user/Homepage/priya.webp";
import Product3 from "@/public/user/Homepage/harsh.webp";

const REVIEWS = [
  {
    id: 1,
    name: "Sakshi",
    text: "A big shout out to you guys for improving my hubby's gifting tastes. Completely in love with my ring!",
    image: Product1,
  },
  {
    id: 2,
    name: "Manisha",
    text: "Never thought buying jewellery would be this easy, thanks for helping make my mom's birthday special.",
    image: Product2,
  },
  {
    id: 3,
    name: "Khushi",
    text: "Gifted these earrings to my sister on her wedding and she loved them! I am obsessed with buying gifts from Jewels.",
  image: Product3,
  },
];

export default function CustomerStories() {
  return (
    <section className="py-20 bg-white">
      <div className="container mx-auto px-4 max-w-[1400px]">
        {/* Section Heading */}
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-serif text-stone-900 tracking-tight">
            Customer Stories
          </h2>
        </div>

        {/* Testimonials Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-6">
          {REVIEWS.map((review) => (
            <div key={review.id} className="relative flex flex-col items-center">
              {/* The Yellow Card */}
              <div className="bg-[#FEF0C2] rounded-2xl p-8 md:p-12 text-center min-h-[300px] flex flex-col justify-center w-full mb-10">
                <h3 className="text-2xl md:text-3xl font-serif text-stone-900 mb-6">
                  {review.name}
                </h3>
                <p className="text-stone-800 text-sm md:text-base leading-relaxed max-w-[280px] mx-auto">
                  {review.text}
                </p>
              </div>

              {/* Overlapping Circular Image */}
              <div className="absolute -bottom-6 w-24 h-24 md:w-28 md:h-28 rounded-full border-4 border-white shadow-lg overflow-hidden bg-white z-10">
                <Image
                  src={review.image}
                  alt={`${review.name}'s purchase`}
                  fill
                  className="object-cover"
                />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}