import Container from "@/components/ui/Container";

const developers = ["Elan", "M3M", "Lodha", "DLF", "Sobha", "Omaxe", "Emaar"];

export default function DeveloperLogos() {
  return (
    <section aria-label="Our trusted developers" className="border-b py-8">
      <Container>
        <ul className="flex items-center justify-between gap-10 overflow-x-auto">
          {developers.map((developer) => (
            <li key={developer} className="shrink-0 text-xl font-semibold text-slate-500">
              {developer}
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}