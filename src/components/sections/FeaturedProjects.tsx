import { connection } from "next/server";
import Container from "@/components/ui/Container";
import { getProjects } from "@/data/projects";
import ProjectGrid from "./ProjectGrid";

export default async function FeaturedProjects() {
  await connection();
  const projects = await getProjects();

  return (
    <section className="py-16">
      <Container>
        <p className="text-sm font-medium text-accent">Featured Projects</p>
        <h2 className="text-2xl font-semibold md:text-3xl">
          Featured Project in Gurgaon
        </h2>
        <ProjectGrid projects={projects} />
      </Container>
    </section>
  );
}