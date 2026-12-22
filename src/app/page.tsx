import { Suspense } from "react";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import Hero from "@/components/sections/Hero";
import DeveloperLogos from "@/components/sections/DeveloperLogos";
import FeaturedProjects from "@/components/sections/FeaturedProjects";
import CityMarkets from "@/components/sections/CityMarkets";
import Insights from "@/components/sections/Insights";
import Journey from "@/components/sections/Journey";
import Values from "@/components/sections/Values";
import DreamHome from "@/components/sections/DreamHome";
import Faq from "@/components/sections/Faq";

export default function Home() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <DeveloperLogos />
        <Suspense fallback={<p className="py-16 text-center">Loading projects…</p>}>
          <FeaturedProjects />
        </Suspense>
        <CityMarkets />
        <Insights />
        <Journey />
        <Values />
        <DreamHome />
        <Faq />
      </main>
      <Footer />
    </>
  );
}