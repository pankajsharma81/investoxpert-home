"use client";

import { useState } from "react";
import ProjectCard from "@/components/ui/ProjectCard";
import type { Project, ProjectCategory } from "@/types/project";

const filters: { label: string; value: ProjectCategory | "all" }[] = [
  { label: "Newest", value: "all" },
  { label: "Highest ROI", value: "high-roi" },
  { label: "Luxury", value: "luxury" },
  { label: "Ready To Move", value: "ready-to-move" },
  { label: "Under Construction", value: "under-construction" },
];

export default function ProjectGrid({ projects }: { projects: Project[] }) {
  const [active, setActive] = useState<ProjectCategory | "all">("all");

  const visible =
    active === "all"
      ? projects
      : projects.filter((project) => project.categories.includes(active));

  return (
    <>
      <div className="mt-6 flex gap-3 overflow-x-auto pb-1">
        {filters.map(({ label, value }) => (
          <button
            key={value}
            type="button"
            aria-pressed={active === value}
            onClick={() => setActive(value)}
            className={`shrink-0 rounded-md border px-4 py-2 text-xs ${
              active === value ? "border-accent bg-accent text-white" : ""
            }`}
          >
            {label}
          </button>
        ))}
      </div>
      <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {visible.map((project) => (
          <ProjectCard key={project.id} project={project} />
        ))}
      </div>
    </>
  );
}