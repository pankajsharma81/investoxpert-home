import Image from "next/image";
import Container from "@/components/ui/Container";

const steps = [
  { title: "Select Property", subtitle: "Find Your Perfect Match", text: "Browse verified properties and choose the one that fits your needs and budget." },
  { title: "Meet Our Expert", subtitle: "Guidance Every Step Of The Way", text: "Get expert advice to help you make the right decision with confidence." },
  { title: "Visit Property", subtitle: "See It For Yourself", text: "Schedule a visit and experience the property firsthand before making your choice." },
  { title: "Loan Assistance", subtitle: "Easy Financing Options", text: "We help you find the right home loan with guidance throughout the process." },
  { title: "Book Your Home", subtitle: "Make It Yours", text: "Complete the paperwork with our support and book your new home." },
  { title: "Customer Support", subtitle: "We’re Here for You", text: "Even after your purchase, we’re here to help with any questions or assistance you need." },
];

export default function Journey() {
  return (
    <section className="py-12 lg:py-16">
      <Container>
        <div className="relative flex flex-col overflow-hidden bg-[#01060f] text-white md:min-h-[353px] md:justify-center">
          <div className="relative h-52 md:absolute md:inset-y-0 md:right-0 md:h-auto md:w-3/5">
            <Image src="/images/journey.jpg" alt="" fill sizes="(min-width: 768px) 672px, 100vw" className="object-cover" />
            <div className="absolute inset-0 hidden bg-gradient-to-r from-[#01060f] to-transparent to-40% md:block" />
          </div>
          <div className="relative p-6 md:w-1/2 md:p-12">
            <p className="inline-block border-b border-accent pb-1 font-medium uppercase text-accent">Our Investment Journey</p>
            <h2 className="mt-5 text-3xl font-medium leading-tight lg:text-[40px]">
              Buy Your Dream Home with Confidence
            </h2>
            <p className="mt-5 max-w-[390px] text-sm font-light leading-6">
              Finding the right home doesn’t have to be complicated. Our team
              guides you from property search to home ownership.
            </p>
          </div>
        </div>

        <div className="mt-10 text-center">
          <h3 className="inline-block border-b border-accent pb-3 uppercase">Our commitment. Your growth.</h3>
          <p className="mx-auto mt-4 max-w-[420px] text-xs leading-5">
            Our experts guide you through every stage with clear advice, honest
            support, and complete transparency.
          </p>
        </div>

        <ol className="relative mt-10 space-y-10 lg:space-y-0 lg:before:absolute lg:before:inset-y-0 lg:before:left-1/2 lg:before:w-0.5 lg:before:-translate-x-1/2 lg:before:bg-black">
          {steps.map((step, index) => {
            const textOnRight = index % 2 === 0;

            return (
              <li key={step.title} className="relative grid items-center gap-5 md:grid-cols-2 md:gap-10 lg:h-[200px] lg:gap-[120px]">
                <span aria-hidden="true" className="absolute left-1/2 top-1/2 hidden size-2.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-black lg:block" />

                <div className={`relative aspect-[450/222] w-full overflow-hidden rounded-lg ${textOnRight ? "" : "md:order-2"}`}>
                  <Image src={`/images/step-${index + 1}.jpg`} alt="" fill sizes="(min-width: 1024px) 450px, (min-width: 768px) 50vw, 100vw" className="object-cover" />
                </div>

                <div className="flex items-start gap-3 sm:gap-5">
                  <span aria-hidden="true" className="text-3xl lg:text-4xl">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <div className="min-w-0 flex-1">
                    <h4 className="text-xl lg:text-[22px]">{step.title}</h4>
                    <span aria-hidden="true" className="my-2 block h-px w-6 bg-black" />
                    <p className="text-xs font-medium">{step.subtitle}</p>
                    <p className="mt-2 text-xs leading-5">{step.text}</p>
                  </div>
                  <Image
                    src={`/images/icon-${index + 1}.svg`}
                    alt=""
                    width={120}
                    height={120}
                    className={`size-16 shrink-0 lg:size-[120px] ${textOnRight ? "" : "lg:order-first"}`}
                  />
                </div>
              </li>
            );
          })}
        </ol>
      </Container>
    </section>
  );
}