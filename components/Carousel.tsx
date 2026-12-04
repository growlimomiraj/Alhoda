"use client";

import { Children, useRef } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";

type Props = {
  children: React.ReactNode;
  /** Tailwind width classes for each slide, e.g. "basis-full md:basis-1/3" */
  slideClass: string;
  label: string;
  arrowClass?: string;
};

// Lightweight scroll-snap carousel with previous/next buttons (no extra library).
export default function Carousel({ children, slideClass, label, arrowClass = "" }: Props) {
  const track = useRef<HTMLDivElement>(null);

  const scroll = (dir: -1 | 1) => {
    const el = track.current;
    if (!el) return;
    const slide = el.firstElementChild as HTMLElement | null;
    const step = slide ? slide.offsetWidth : el.clientWidth;
    const atEnd = el.scrollLeft + el.clientWidth >= el.scrollWidth - 4;
    const atStart = el.scrollLeft <= 4;
    if (dir === 1 && atEnd) el.scrollTo({ left: 0, behavior: "smooth" });
    else if (dir === -1 && atStart) el.scrollTo({ left: el.scrollWidth, behavior: "smooth" });
    else el.scrollBy({ left: dir * step, behavior: "smooth" });
  };

  const arrow =
    "absolute top-1/2 z-10 grid size-11 -translate-y-1/2 place-items-center rounded-full bg-white text-brand shadow-md transition hover:bg-brand hover:text-white " +
    arrowClass;

  return (
    <div className="relative" role="region" aria-roledescription="carousel" aria-label={label}>
      <div ref={track} className="no-scrollbar flex snap-x snap-mandatory overflow-x-auto scroll-smooth">
        {Children.map(children, (child, i) => (
          <div className={`shrink-0 snap-start ${slideClass}`} aria-roledescription="slide" aria-label={`${i + 1}`}>
            {child}
          </div>
        ))}
      </div>
      <button type="button" aria-label="Previous" onClick={() => scroll(-1)} className={`${arrow} -left-3 sm:-left-5`}>
        <ChevronLeft className="size-6" />
      </button>
      <button type="button" aria-label="Next" onClick={() => scroll(1)} className={`${arrow} -right-3 sm:-right-5`}>
        <ChevronRight className="size-6" />
      </button>
    </div>
  );
}
