"use client";

import { useRef } from "react";
import Container from "@/components/ui/Container";
import SectionHeading from "@/components/ui/SectionHeading";

const events = [1, 2, 3, 4, 5, 6];

export default function Events() {
  const trackRef = useRef<HTMLUListElement>(null);

  function showNext() {
    trackRef.current?.scrollBy({ left: 280, behavior: "smooth" });
  }

  return (
    <section className="py-16">
      <Container className="grid gap-8 lg:grid-cols-[260px_minmax(0,1fr)]">
        <div>
          <SectionHeading eyebrow="Past Events" title="Meet, Learn & Grow Together" />
          <a href="#" className="mt-5 inline-block rounded-md bg-accent px-5 py-2 text-sm text-white">
            View all events →
          </a>
        </div>
        <div className="min-w-0">
          <ul ref={trackRef} className="flex snap-x gap-4 overflow-x-auto">
            {events.map((event) => (
              <li
                key={event}
                role="img"
                aria-label={`InvestoXpert event ${event}`}
                className="h-48 w-64 shrink-0 snap-start rounded-xl bg-slate-300 bg-cover bg-center"
                style={{ backgroundImage: `url('/images/event-${event}.jpg')` }}
              />
            ))}
          </ul>
          <button type="button" aria-label="Next events" onClick={showNext} className="ml-auto mt-4 block size-10 rounded-full bg-accent text-white">
            →
          </button>
        </div>
      </Container>
    </section>
  );
}