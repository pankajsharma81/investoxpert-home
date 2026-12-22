import Image from "next/image";
import Container from "@/components/ui/Container";
import { cities } from "@/data/cities";

export default function CityMarkets() {
  return (
    <section className="py-12 lg:py-24">
      <Container>
        <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
          <div>
            <p className="font-medium text-accent">Explore Market</p>
            <h2 className="mt-2 text-xl font-medium text-[#111]">
              Fastest Growing Real Estate Markets in India
            </h2>
          </div>
          <p className="max-w-[440px] font-light leading-6 text-slate-400">
            Explore high potential cities driving India’s real estate growth and
            investment returns.
          </p>
        </div>

        <ul className="mt-6 grid grid-cols-1 gap-2.5 min-[420px]:grid-cols-2 md:grid-cols-3 lg:grid-cols-5">
          {cities.map((city) => (
            <li key={city.name} className="overflow-hidden rounded bg-white shadow-[0_4px_12px_rgba(0,0,0,0.15)]">
              <div className="relative aspect-[216/124]">
                <Image
                  src={city.image}
                  alt={`${city.name} skyline`}
                  fill
                  sizes="(min-width: 1024px) 216px, (min-width: 768px) 33vw, (min-width: 420px) 50vw, 100vw"
                  className="object-cover"
                />
              </div>
              <div className="p-3 lg:px-4">
                <h3 className="font-medium text-[#111]">{city.name}</h3>
                <p className="mt-2 flex flex-wrap items-center gap-x-1 text-xs text-slate-400">
                  <span className="mr-1">Avg Price</span>
                  <span className="font-medium text-text">{city.price}</span>
                  sq. ft.
                </p>
                <a href="#" className="mt-2 flex justify-between gap-2 rounded border border-slate-200 px-3 py-1.5 text-xs text-slate-400 hover:border-accent hover:text-accent">
                  Explore {city.name}
                  <span aria-hidden="true">→</span>
                </a>
              </div>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}