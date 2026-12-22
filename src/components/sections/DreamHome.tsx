import Image from "next/image";
import Container from "@/components/ui/Container";

export default function DreamHome() {
  return (
    <section className="overflow-hidden border border-[#d9d9d9] bg-[#ebebeb] py-12 lg:flex lg:min-h-[582px] lg:items-center">
      <Container className="grid items-center gap-8 lg:grid-cols-[minmax(0,720px)_minmax(0,1fr)]">
        <div className="text-[#111]">
          <h2 className="text-3xl font-medium leading-snug md:text-5xl lg:text-[56px] lg:leading-[80px]">
            Your Dream Home Is Just One Connection Away
          </h2>
          <p className="mt-5 text-base leading-7 lg:mt-7 lg:text-xl lg:leading-[38px]">
            A personalized experience, expert guidance, and the right
            opportunities, all connected to help you invest with confidence.
          </p>
          <a
            href="#contact"
            className="mt-7 inline-flex items-center gap-7 rounded-lg bg-accent px-3.5 py-3.5 text-base font-medium text-white lg:text-lg"
          >
            Connect With Us Now
            <span aria-hidden="true">→</span>
          </a>
        </div>

        <div className="relative mx-auto aspect-[410/290] w-full max-w-[460px] lg:mx-0 lg:mt-20 lg:max-w-none xl:-mr-24 xl:w-[calc(100%+6rem)]">
          <Image
            src="/images/family.png"
            alt="A family looking at a model house together"
            width={411}
            height={247}
            unoptimized
            className="h-auto w-full max-w-[411px] justify-self-center lg:mt-20 xl:w-[411px] xl:max-w-none xl:translate-x-[60px] xl:justify-self-start"
          />
        </div>
      </Container>
    </section>
  );
}
