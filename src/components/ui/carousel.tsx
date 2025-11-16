import React, { useState } from "react";
import { cn } from "@/lib/utils";

interface CarouselProps {
  items: React.ReactNode[];
  className?: string;
}

export const Carousel = ({ items, className }: CarouselProps) => {
  const [index, setIndex] = useState(0);
  const total = items.length;

  const next = () => setIndex((i) => (i + 1) % total);
  const prev = () => setIndex((i) => (i - 1 + total) % total);

  return (
    <div className={cn("relative w-full overflow-hidden", className)}>
      {/* Wrapper */}
      <div
        className="flex transition-transform duration-500"
        style={{ transform: `translateX(-${index * 100}%)` }}
      >
        {items.map((item, i) => (
          <div key={i} className="min-w-full">
            {item}
          </div>
        ))}
      </div>

      {/* Buttons */}
      <button
        onClick={prev}
        className="absolute left-2 top-1/2 -translate-y-1/2 bg-background border border-border w-10 h-10 rounded-full flex items-center justify-center shadow hover:bg-accent transition"
      >
        ‹
      </button>

      <button
        onClick={next}
        className="absolute right-2 top-1/2 -translate-y-1/2 bg-background border border-border w-10 h-10 rounded-full flex items-center justify-center shadow hover:bg-accent transition"
      >
        ›
      </button>

      {/* Dots */}
      <div className="absolute bottom-3 w-full flex items-center justify-center gap-2">
        {items.map((_, i) => (
          <button
            key={i}
            onClick={() => setIndex(i)}
            className={cn(
              "w-3 h-3 rounded-full transition",
              i === index ? "bg-primary" : "bg-muted"
            )}
          />
        ))}
      </div>
    </div>
  );
};
