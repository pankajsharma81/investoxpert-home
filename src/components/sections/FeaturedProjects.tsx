import { connection } from "next/server";
import Container from "@/components/ui/Container";
import { getProjects } from "@/data/projects";
import ProjectGrid from "./ProjectGrid";

export default async function FeaturedProjects() {
  await connection();
  const projects = await getProjects();

  return (
    <section className="py-12 lg:py-24">
      <Container>
        <ProjectGrid
          projects={projects}
          heading={
            <div className="shrink-0">
              <p className="font-medium text-accent">Feature Projects</p>
              <h2 className="text-xl font-medium sm:text-2xl">
                Featured Project in Gurgaon{" "}
                <span aria-hidden="true" className="text-accent">▾</span>
              </h2>
              <p className="text-xs text-slate-400">
                Curated opportunities matching your search.
              </p>
            </div>
          }
        />
      </Container>
    </section>
  );
}