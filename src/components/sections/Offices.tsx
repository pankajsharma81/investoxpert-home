import Container from "@/components/ui/Container";
import SectionHeading from "@/components/ui/SectionHeading";
import { offices, stats } from "@/data/offices";

export default function Offices() {
  return (
    <section className="py-16">
      <Container>
        <SectionHeading eyebrow="Our Presence" title="Across Cities. United by Expertise." />
        <ul className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {offices.map((office) => (
            <li key={office.city} className="overflow-hidden rounded-xl border shadow-sm">
              <div
                className="relative h-36 bg-slate-300 bg-cover bg-center"
                style={{ backgroundImage: `url('${office.image}')` }}
              >
                <span className="absolute left-3 top-3 rounded bg-accent px-2 py-1 text-xs text-white">
                  {office.type}
                </span>
              </div>
              <div className="p-4">
                <h3 className="font-semibold">{office.city}</h3>
                <a
                  href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`InvestoXpert ${office.city}`)}`}
                  target="_blank"
                  rel="noreferrer"
                  className="mt-3 inline-block text-xs text-slate-600 underline"
                >
                  View on map
                </a>
              </div>
            </li>
          ))}
        </ul>
        <dl className="mt-8 grid grid-cols-2 gap-6 rounded-xl bg-slate-900 p-6 text-center text-white lg:grid-cols-4">
          {stats.map((stat) => (
            <div key={stat.label} className="flex flex-col-reverse">
              <dt className="text-xs text-slate-300">{stat.label}</dt>
              <dd className="text-2xl font-semibold">{stat.value}</dd>
            </div>
          ))}
        </dl>
      </Container>
    </section>
  );
}