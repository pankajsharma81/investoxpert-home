import { Suspense } from "react";
import Header from "@/components/layout/Header";
import DeveloperLogos from "@/components/sections/DeveloperLogos";
import FeaturedProjects from "@/components/sections/FeaturedProjects";
import Hero from "@/components/sections/Hero";
import CityMarkets from "@/components/sections/CityMarkets";
import Insights from "@/components/sections/Insights";
import Awards from "@/components/sections/Awards";
import ConsultationBanner from "@/components/sections/ConsultationBanner";
import WhyUs from "@/components/sections/WhyUs";
import Offices from "@/components/sections/Offices";
import Testimonials from "@/components/sections/Testimonials";
import Events from "@/components/sections/Events";
import Journey from "@/components/sections/Journey";
import Footer from "@/components/layout/Footer";
import DreamHome from "@/components/sections/DreamHome";
import Faq from "@/components/sections/Faq";
import Values from "@/components/sections/Values";

export default function Home() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <DeveloperLogos />
        <Suspense
          fallback={<p className="py-16 text-center">Loading projects…</p>}
        >
          <FeaturedProjects />
        </Suspense>
        <CityMarkets />
        <Insights />
        <Awards />
        <ConsultationBanner />
        <WhyUs />
        <Offices />
        <Testimonials />
        <Events />
        <Journey />
        <Values />
        <DreamHome />
        <Faq />
      </main>
       <Footer />
    </>
  );
}
