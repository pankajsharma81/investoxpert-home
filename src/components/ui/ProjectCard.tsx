import type { Project } from "@/types/project";

export default function ProjectCard({ project }: { project: Project }) {
  return (
    <article className="overflow-hidden rounded-xl border bg-white shadow-sm">
      <div
        className="relative h-36 bg-slate-300 bg-cover bg-center"
        style={{ backgroundImage: `url('${project.image}')` }}
      >
        <span className="absolute left-3 top-3 rounded-full bg-white px-3 py-1 text-xs font-medium">
          {project.tag}
        </span>
      </div>
      <div className="p-4">
        <h3 className="font-semibold">{project.name}</h3>
        <p className="mt-1 text-sm text-slate-500">{project.location}</p>
        <p className="mt-2 font-semibold">
          {project.price} <span className="text-xs font-normal">Onwards</span>
        </p>
        <button type="button" className="mt-4 w-full rounded-md bg-accent py-2 text-sm text-white">
          View details
        </button>
      </div>
    </article>
  );
}