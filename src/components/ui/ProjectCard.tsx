import Image from "next/image";
import type { Project } from "@/types/project";

export default function ProjectCard({ project }: { project: Project }) {
  const filledScore = project.tag === "New Launch";

  return (
    <article className="group flex flex-col overflow-hidden rounded-lg bg-white shadow-[0_4px_12px_rgba(0,0,0,0.18)]">
      <div className="relative aspect-[256/126] w-full">
        <Image
          src={project.image}
          alt={project.name}
          fill
          sizes="(min-width: 1024px) 256px, (min-width: 640px) 50vw, 100vw"
          className="object-cover"
        />
        <span className="absolute left-4 top-2 rounded bg-white px-3 py-1 text-[10px] leading-4 text-text">
          {project.tag}
        </span>
        <span className="absolute bottom-0 left-4 h-6 w-12 rounded-t-sm bg-white">
          <Image src={project.logo} alt="" fill sizes="48px" className="object-contain p-1" />
        </span>
      </div>

      <div className="flex flex-1 flex-col p-4 pt-3 text-[11px] text-[#9d9d9d]">
        <h3 className="text-base font-medium leading-6 text-[#222]">{project.name}</h3>
        <p className="mt-1 text-[13px]">{project.location}</p>
        <p className="mt-1 text-[13px]">
          <span className="text-base font-medium text-[#222]">{project.price}</span> Onwards
        </p>
        <p className="mt-1">{project.config}</p>

        <div className="mt-1 flex flex-wrap items-center justify-between gap-1">
          <span>Procession: {project.possession}</span>
          <span
            className={`rounded-full border px-2 text-[7px] font-medium leading-[14px] text-green-700 ${
              filledScore ? "border-transparent bg-[#f3f5dc]" : "border-green-600"
            }`}
          >
            Increment Score : {project.score}/10
          </span>
        </div>

        <button
          type="button"
          className="mt-2 flex h-8 w-full items-center justify-between rounded-[3px] bg-[#9d9d9d] px-3.5 text-[11px] font-medium text-white transition-colors group-hover:bg-accent focus-visible:bg-accent"
        >
          View Details
          <span aria-hidden="true" className="text-base">→</span>
        </button>
      </div>
    </article>
  );
}