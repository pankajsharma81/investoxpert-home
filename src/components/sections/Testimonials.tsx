"use client";

import { useState } from "react";
import Container from "@/components/ui/Container";
import SectionHeading from "@/components/ui/SectionHeading";

const testimonials = [
  { name: "Rahul & Neha Malhotra", image: "/images/story-1.jpg" },
  { name: "Vikram Mehta", image: "/images/story-2.jpg" },
  { name: "Rahul Sharma", image: "/images/story-3.jpg" },
  { name: "Rajeev Mehta", image: "/images/story-4.jpg" },
];

export default function Testimonials() {
  const [activeIndex, setActiveIndex] = useState(0);
  const active = testimonials[activeIndex];

  return (
    <section className="bg-slate-950 py-16 text-white">
      <Container className="grid gap-8 lg:grid-cols-[250px_1fr_220px]">
        <SectionHeading eyebrow="Video Testimonials" title="Their Stories Say It Best" />

        <figure
          className="flex min-h-72 flex-col justify-end rounded-xl bg-slate-700 bg-cover bg-center p-4"
          style={{ backgroundImage: `url('${active.image}')` }}
        >
          <figcaption className="rounded-lg bg-black/60 p-3 text-sm">
            {active.name}
          </figcaption>
        </figure>

        <ul className="flex gap-3 overflow-x-auto lg:flex-col">
          {testimonials.map((item, index) => (
            <li key={item.name} className="shrink-0">
              <button
                type="button"
                aria-pressed={index === activeIndex}
                onClick={() => setActiveIndex(index)}
                className={`w-44 rounded-lg border p-3 text-left text-sm lg:w-full ${
                  index === activeIndex ? "border-accent" : "border-white/20"
                }`}
              >
                ▶ {item.name}
              </button>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}