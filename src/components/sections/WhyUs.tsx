import Container from "@/components/ui/Container";
import SectionHeading from "@/components/ui/SectionHeading";

const reasons = [
  { title: "Verified Network", text: "Work with trusted developers and checked projects." },
  { title: "Strategic Advisory", text: "Get guidance that matches your budget and goals." },
  { title: "Research-Led Insights", text: "Decide using market data and trend analysis." },
  { title: "End-to-End Assistance", text: "Get support from the first search to possession." },
];

export default function WhyUs() {
  return (
    <section className="bg-slate-50 py-16">
      <Container className="grid gap-8 lg:grid-cols-[280px_1fr]">
        <SectionHeading
          eyebrow="Why InvestoXpert"
          title="Why Thousands Trust InvestoXpert"
          description="Trusted by buyers and investors for clear, reliable advice."
        />
        <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {reasons.map((reason) => (
            <li key={reason.title} className="rounded-xl border bg-white p-5 shadow-sm">
              <span aria-hidden="true" className="flex size-10 items-center justify-center rounded-full bg-accent/10 text-accent">
                ✓
              </span>
              <h3 className="mt-4 text-sm font-semibold">{reason.title}</h3>
              <p className="mt-2 text-xs leading-relaxed text-slate-500">{reason.text}</p>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}