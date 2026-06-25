import { projects } from "@/data/projects";
import { ProjectRow } from "./ProjectRow";

export function ProjectsSection() {
  return (
    <section id="work" className="border-t border-white/8 bg-surface">
      <div className="mx-auto max-w-6xl px-6 py-24 lg:px-8 lg:py-32">
        <div className="mb-16 max-w-2xl">
          <p className="mb-4 text-sm uppercase tracking-[0.2em] text-accent">
            Selected work
          </p>
          <h2 className="font-display text-3xl tracking-tight text-foreground md:text-4xl">
            Five projects that best represent my range — from fintech marketing to data and commerce.
          </h2>
        </div>

        <div>
          {projects.map((project, index) => (
            <ProjectRow key={project.slug} project={project} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}
