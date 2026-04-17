import { ShieldCheck, Droplet, Sparkles, Award } from "lucide-react";

export default function TrustBadges() {
  const badges = [
    {
      icon: Sparkles,
      title: "18K Gold Plated",
      desc: "Thick vermeil for lasting shine",
    },
    {
      icon: Droplet,
      title: "Water Resistant",
      desc: "Wear it everyday, everywhere",
    },
    {
      icon: ShieldCheck,
      title: "Hypoallergenic",
      desc: "Safe for sensitive skin",
    },
    { icon: Award, title: "1-Year Warranty", desc: "We stand by our quality" },
  ];

  return (
    <section className="py-12 bg-[#F9F8F6] border-y border-stone-200">
      <div className="container mx-auto px-4 max-w-[1200px]">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-4 text-center">
          {badges.map((badge, idx) => (
            <div key={idx} className="flex flex-col items-center gap-3">
              <badge.icon
                className="w-6 h-6 text-stone-700"
                strokeWidth={1.5}
              />
              <div>
                <h4 className="text-[11px] md:text-xs font-bold uppercase tracking-widest text-stone-900 mb-1">
                  {badge.title}
                </h4>
                <p className="text-[10px] md:text-[11px] text-stone-500">
                  {badge.desc}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
