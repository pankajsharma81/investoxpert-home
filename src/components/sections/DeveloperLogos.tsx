import Image from "next/image";
import Container from "@/components/ui/Container";

const developers = [
  { name: "Palm Olympia", file: "dev-palm-olympia.png" },
  { name: "M3M", file: "dev-m3m.png" },
  { name: "Lodha", file: "dev-lodha.png" },
  { name: "DLF", file: "dev-dlf.png" },
  { name: "Sobha Realty", file: "dev-sobha.png" },
  { name: "Omaxe", file: "dev-omaxe.png" },
  { name: "Emaar India", file: "dev-emaar.png" },
];

export default function DeveloperLogos() {
  return (
    <section aria-label="Our trusted developers" className="bg-[#f7f9f8] py-6 lg:py-10">
      <Container className="flex flex-col items-center gap-6 xl:flex-row">
        <p className="shrink-0 text-sm uppercase xl:w-[124px] xl:border-r xl:border-black xl:py-2">
          Our trusted developers
        </p>
        <ul className="grid w-full grid-cols-2 place-items-center gap-6 sm:grid-cols-4 xl:flex xl:flex-1 xl:justify-between xl:gap-4">
          {developers.map(({ name, file }) => (
            <li key={name} className="relative h-10 w-24">
              <Image
                src={`/images/${file}`}
                alt={name}
                fill
                sizes="96px"
                className="object-contain"
              />
            </li>
          ))}
          <li className="whitespace-nowrap rounded-lg border border-black px-4 py-2 text-sm">
            & 50+ More
          </li>
        </ul>
      </Container>
    </section>
  );
}