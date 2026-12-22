import { Suspense } from "react";
import Header from "@/components/layout/Header";
import DeveloperLogos from "@/components/sections/DeveloperLogos";
import FeaturedProjects from "@/components/sections/FeaturedProjects";
import Hero from "@/components/sections/Hero";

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
      </main>
    </>
  );
}