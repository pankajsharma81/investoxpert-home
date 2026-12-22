import Image from "next/image";
import Container from "@/components/ui/Container";
import SectionHeading from "@/components/ui/SectionHeading";
import { cities } from "@/data/cities";

export default function CityMarkets() {
  return (
    <section className="py-16">
      <Container>
        <SectionHeading
          eyebrow="Explore Market"
          title="Fastest Growing Real Estate Markets in India"
        />
        <ul className="mt-8 grid grid-cols-2 gap-3 md:grid-cols-3 lg:grid-cols-5">
          {cities.map((city) => (
            <li key={city.name} className="overflow-hidden rounded-xl border shadow-sm">
              <div className="relative h-32 bg-slate-300">
                <Image
                  src={city.image}
                  alt={`${city.name} skyline`}
                  fill
                  sizes="(min-width: 1024px) 220px, (min-width: 768px) 33vw, 50vw"
                  className="object-cover"
                />
              </div>
              <div className="p-4">
                <h3 className="font-semibold">{city.name}</h3>
                <p className="mt-2 text-xs text-slate-500">
                  Avg Price:{" "}
                  <span className="font-medium text-text">{city.price}/sq.ft</span>
                </p>
                <a href="#" className="mt-3 block rounded-md border px-3 py-2 text-xs">
                  Explore {city.name} →
                </a>
              </div>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}