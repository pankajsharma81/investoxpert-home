"use client";

import { useRef } from "react";
import Image from "next/image";
import Container from "@/components/ui/Container";
import MediaCard from "@/components/ui/MediaCard";
import { insights } from "@/data/insights";

const arrow =
  "shrink-0 rounded-full xl:absolute xl:top-1/2 xl:-translate-y-1/2";

export default function Insights() {
  const trackRef = useRef<HTMLUListElement>(null);

  function scroll(direction: 1 | -1) {
    const track = trackRef.current;
    track?.scrollBy({ left: direction * track.clientWidth, behavior: "smooth" });
  }

  return (
    <section className="py-12 lg:py-24">
      <Container>
        <p className="text-lg font-medium uppercase text-accent">Market Intelligence</p>
        <h2 className="mt-2 text-[22px] font-medium text-[#111]">Insights That Move Markets</h2>
        <p className="mt-3 max-w-[470px] text-xs leading-[17px] text-slate-500">
          Stay ahead with expert perspectives, industry developments, and market
          analysis shaping the future of real estate.
        </p>

        <div className="relative mt-6">
          <ul
            ref={trackRef}
            className="grid snap-x snap-mandatory auto-cols-[85%] grid-flow-col grid-rows-2 gap-9 overflow-x-auto px-2.5 pb-4 lg:auto-cols-[calc(50%-18px)]"
          >
            {insights.map((insight) => (
              <li key={insight.title} className="snap-start">
                <MediaCard badge="Market Insights" {...insight} />
              </li>
            ))}
          </ul>

          <div className="mt-4 flex justify-center gap-3 xl:contents">
            <button type="button" aria-label="Previous insights" onClick={() => scroll(-1)} className={`${arrow} xl:-left-12`}>
              <Image src="/images/left-arrow.png" alt="" width={40} height={40} />
            </button>
            <button type="button" aria-label="Next insights" onClick={() => scroll(1)} className={`${arrow} xl:-right-14`}>
              <Image src="/images/right-arrow.png" alt="" width={40} height={40} />
            </button>
          </div>
        </div>
      </Container>
    </section>
  );
}