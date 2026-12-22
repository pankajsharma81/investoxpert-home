import Image from "next/image";
import Container from "@/components/ui/Container";
import SearchPanel from "./SearchPanel";

export default function Hero() {
  return (
    <section className="relative isolate overflow-hidden bg-black text-white">
      <Image
        src="/images/hero.jpg"
        alt=""
        fill
        priority
        sizes="100vw"
        className="-z-20 object-cover object-[70%_center] lg:object-center"
      />
      <div className="absolute inset-0 -z-10 bg-black/60 lg:bg-transparent lg:bg-gradient-to-r lg:from-black lg:from-20% lg:to-transparent lg:to-55%" />

      <Container className="pb-10 pt-28 md:pt-36 lg:min-h-[1024px] lg:pb-48 lg:pt-[195px]">
        <div className="max-w-[500px]">
          <p className="text-base uppercase md:text-2xl">
            Trusted by 10,000+ property buyers
          </p>
          <h1 className="mt-3">
            <span className="block text-6xl font-bold leading-none md:text-8xl">
              India’s
            </span>
            <span className="block text-2xl font-bold md:text-[32px]">
              <span className="text-accent">#1</span> Real Estate Partner
            </span>
          </h1>
          <p className="mt-5 max-w-[450px] text-base leading-relaxed md:text-lg">
            We don’t just help you find a property. From identifying
            high-potential opportunities to supporting you beyond the purchase,
            InvestoXpert brings the expertise needed to help you invest with
            confidence all across India.
          </p>
        </div>
        <SearchPanel />
      </Container>
    </section>
  );
}