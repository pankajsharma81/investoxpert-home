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
        sizes="(min-width: 1320px) 1320px, 100vw"
        className="-z-20 object-cover object-[70%_center] lg:object-[47%_center] min-[1320px]:object-contain min-[1320px]:object-right"
      />
      <div className="absolute inset-0 -z-10 bg-black/60 lg:bg-transparent lg:bg-gradient-to-r lg:from-black lg:from-20% lg:to-transparent lg:to-55% min-[1320px]:bg-[linear-gradient(to_right,#000_calc(100%-1320px),transparent_calc(100%-620px))]" />

      <Container className="pb-10 pt-28 md:pt-36 lg:min-h-[1024px] lg:pb-48 lg:pt-[215px]">
        <div className="max-w-[560px]">
          <p className="text-base uppercase md:text-2xl min-[1320px]:text-[30px]">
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
          <p className="mt-5 max-w-[500px] text-base leading-relaxed md:text-lg min-[1320px]:text-xl">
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