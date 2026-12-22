import Container from "@/components/ui/Container";
import SearchPanel from "./SearchPanel";

export default function Hero() {
  return (
    <section
      className="relative flex min-h-[640px] items-center bg-slate-900 bg-cover bg-center text-white lg:min-h-[800px]"
      style={{
        backgroundImage:
          "linear-gradient(90deg, rgba(0,0,0,.75), rgba(0,0,0,.2)), url('/images/hero.jpg')",
      }}
    >
      <Container>
        <div className="max-w-[560px] pt-24">
          <p className="text-lg uppercase md:text-2xl">
            Trusted by 10,000+ property buyers
          </p>
          <h1 className="mt-4 font-semibold">
            <span className="block text-6xl md:text-8xl">India’s</span>
            <span className="block text-2xl md:text-4xl">
              <span className="text-accent">#1</span> Real Estate Partner
            </span>
          </h1>
          <p className="mt-5 text-base leading-relaxed md:text-lg">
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