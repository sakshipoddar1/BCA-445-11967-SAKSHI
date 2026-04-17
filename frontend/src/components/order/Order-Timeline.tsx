"use client";

interface OrderTimelineProps {
  status: string;
}

export default function OrderTimeline({ status }: OrderTimelineProps) {
  const steps = ["Placed", "Processing", "Shipped", "Delivered"];

  return (
    <div className="mt-8 pt-6 border-t border-stone-200">
      <p className="text-xs font-medium text-stone-400 uppercase tracking-wider mb-4">
        Order Progress
      </p>
      <div className="flex items-center justify-between relative">
        {/* Line */}
        <div className="absolute top-1/2 left-0 w-full h-0.5 bg-stone-200 -z-10" />

        {/* Steps */}
        {steps.map((step, i) => {
          const isCompleted =
            i === 0 ||
            (status === "DELIVERED" && i <= 3) ||
            (status === "SHIPPED" && i <= 2);

          return (
            <div
              key={step}
              className="flex flex-col items-center gap-2 bg-stone-50/50 px-2"
            >
              <div
                className={`w-3 h-3 rounded-full border-2 ${
                  isCompleted
                    ? "bg-green-500 border-green-500"
                    : "bg-white border-stone-300"
                }`}
              />
              <span
                className={`text-[10px] font-medium ${
                  isCompleted ? "text-stone-900" : "text-stone-400"
                }`}
              >
                {step}
              </span>
            </div>
          );
        })}
      </div>
    </div>
  );
}
