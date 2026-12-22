import Image from "next/image";
import Container from "@/components/ui/Container";

const values = [
  { title: "Integrity", icon: "value-1.svg", text: "We believe every relationship begins with trust. That’s why transparency guides every recommendation we make." },
  { title: "Accountability", icon: "value-2.svg", text: "We take responsibility for outcomes, approaching every challenge with initiative, and a solutions-first mindset." },
  { title: "Client Commitment", icon: "value-3.svg", text: "Our clients always come first. We listen carefully, understand their needs, and act with their best interests in mind." },
  { title: "Excellence", icon: "value-4.svg", text: "We continuously raise our standards and strive for exceptional execution in everything we do." },
];

export default function Values() {
  return (
    <section className="py-12">
      <Container>
        <div className="grid gap-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,618px)]">
          <div className="md:pt-3 lg:pl-3">
            <h2 className="text-3xl font-medium lg:text-[44px]">What We Stand For</h2>
            <span aria-hidden="true" className="mt-4 block h-[3px] w-[50px] bg-slate-500" />
            <p className="mt-5 text-base leading-relaxed text-slate-500 lg:text-lg">
              Guiding every interaction, every relationship, every outcome.
            </p>
          </div>
          <div className="relative aspect-[618/472] w-full">
            <Image src="/images/team.jpg" alt="The InvestoXpert team" fill sizes="(min-width: 1024px) 618px, 100vw" className="object-cover" />
          </div>
        </div>

        <ul className="relative mt-6 grid rounded-xl bg-[#fdfcfa] py-4 shadow-xl sm:grid-cols-2 lg:-mt-[70px] lg:grid-cols-4 lg:py-7">
          {values.map((value) => (
            <li
              key={value.title}
              className="flex flex-col items-center border-b border-slate-300 px-7 py-5 text-center last:border-b-0 sm:border-b-0 lg:border-r lg:last:border-r-0"
            >
              <Image src={`/images/${value.icon}`} alt="" width={56} height={56} className="size-14 object-contain" />
              <h3 className="mt-5 font-medium uppercase">{value.title}</h3>
              <p className="mt-4 text-xs font-light leading-[19px]">{value.text}</p>
              <span aria-hidden="true" className="mt-auto block pt-4">
                <span className="block h-[3px] w-[50px] bg-slate-500" />
              </span>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}