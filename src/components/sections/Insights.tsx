"use client";

import { useRef } from "react";
import Container from "@/components/ui/Container";
import MediaCard from "@/components/ui/MediaCard";
import SectionHeading from "@/components/ui/SectionHeading";
import { insights } from "@/data/insights";

export default function Insights() {
  const trackRef = useRef<HTMLUListElement>(null);

  function scroll(direction: 1 | -1) {
    const track = trackRef.current;
    track?.scrollBy({ left: direction * track.clientWidth, behavior: "smooth" });
  }

  return (
    <section className="bg-slate-50 py-16">
      <Container>
        <SectionHeading
          eyebrow="Market Intelligence"
          title="Insights That Move Markets"
          description="Stay ahead with expert perspectives, industry developments, and market analysis shaping the future of real estate."
        />
        <ul
          ref={trackRef}
          className="mt-8 grid snap-x snap-mandatory auto-cols-[85%] grid-flow-col grid-rows-2 gap-5 overflow-x-auto lg:auto-cols-[calc(50%-10px)]"
        >
          {insights.map((insight) => (
            <li key={insight.title} className="snap-start">
              <MediaCard badge="Market Insights" {...insight} />
            </li>
          ))}
        </ul>
        <div className="mt-6 flex justify-end gap-3">
          <button type="button" aria-label="Previous insights" onClick={() => scroll(-1)} className="size-10 rounded-full bg-accent text-white">
            ←
          </button>
          <button type="button" aria-label="Next insights" onClick={() => scroll(1)} className="size-10 rounded-full bg-accent text-white">
            →
          </button>
        </div>
      </Container>
    </section>
  );
}