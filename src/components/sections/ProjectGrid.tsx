"use client";

import { useState } from "react";
import ProjectCard from "@/components/ui/ProjectCard";
import type { Project, ProjectCategory } from "@/types/project";

const filters: { label: string; value: ProjectCategory | "all" }[] = [
  { label: "Newest", value: "all" },
  { label: "Highest ROI", value: "high-roi" },
  { label: "Luxury", value: "luxury" },
  { label: "Ready To Move", value: "ready-to-move" },
  { label: "Under construction", value: "under-construction" },
];

type ProjectGridProps = {
  projects: Project[];
  heading: React.ReactNode;
};

export default function ProjectGrid({ projects, heading }: ProjectGridProps) {
  const [active, setActive] = useState<ProjectCategory | "all">("all");

  const visible =
    active === "all"
      ? projects
      : projects.filter((project) => project.categories.includes(active));

  return (
    <>
      <div className="flex flex-col gap-4 xl:flex-row xl:items-center xl:justify-between">
        {heading}

        <div className="flex min-w-0 gap-3 overflow-x-auto pb-1 xl:gap-5">
          {filters.map(({ label, value }) => (
            <button
              key={value}
              type="button"
              aria-pressed={active === value}
              onClick={() => setActive(value)}
              className={`shrink-0 rounded border px-3 py-2 text-[11px] ${
                active === value
                  ? "border-accent bg-accent text-white"
                  : "border-slate-200 bg-white"
              }`}
            >
              {label}
            </button>
          ))}
        </div>

        <a href="#" className="shrink-0 text-sm font-medium text-accent">
          View All Projects <span aria-hidden="true">→</span>
        </a>
      </div>

      <div className="mt-5 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {visible.map((project) => (
          <ProjectCard key={project.id} project={project} />
        ))}
      </div>

      {visible.length === 0 && (
        <p className="mt-6 text-center text-sm text-slate-500">
          No projects found for this filter.
        </p>
      )}
    </>
  );
}