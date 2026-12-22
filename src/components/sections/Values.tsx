import Container from "@/components/ui/Container";
import SectionHeading from "@/components/ui/SectionHeading";

const values = [
  { title: "Integrity", text: "We build every relationship on honesty." },
  { title: "Accountability", text: "We take responsibility for what we commit to." },
  { title: "Client Commitment", text: "We put your goals first." },
  { title: "Excellence", text: "We keep improving the experience we deliver." },
];

export default function Values() {
  return (
    <section className="py-16">
      <Container>
        <div className="grid items-center gap-8 md:grid-cols-2">
          <SectionHeading
            eyebrow="Our Values"
            title="What We Stand For"
            description="Guiding every interaction, every relationship, every outcome."
          />
          <div className="h-64 rounded-xl bg-slate-300 bg-cover bg-center" style={{ backgroundImage: "url('/images/team.jpg')" }} />
        </div>
        <ul className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {values.map((value) => (
            <li key={value.title} className="rounded-xl border p-6 text-center">
              <h3 className="text-sm font-semibold uppercase">{value.title}</h3>
              <p className="mt-3 text-xs text-slate-500">{value.text}</p>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}