"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import type { Project } from "@/data/projects";

type ProjectRowProps = {
  project: Project;
  index: number;
};

export function ProjectRow({ project, index }: ProjectRowProps) {
  return (
    <motion.article
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.5, delay: index * 0.08, ease: [0.22, 1, 0.36, 1] }}
      className="group border-t border-white/8"
    >
      <div className="grid gap-6 py-10 transition-colors hover:bg-white/[0.02] md:grid-cols-[1fr_2fr_auto] md:items-center md:gap-10 lg:py-14">
        <div className="flex items-baseline gap-4 md:flex-col md:items-start md:gap-2">
          <span className="font-mono text-xs text-muted">{project.year}</span>
          <h3 className="font-display text-2xl tracking-tight text-foreground md:text-3xl">
            {project.title}
          </h3>
        </div>

        <div className="space-y-4">
          <p className="max-w-lg text-sm leading-relaxed text-muted md:text-base">
            {project.description}
          </p>
          <ul className="flex flex-wrap gap-2" aria-label="Technologies">
            {project.tags.map((tag) => (
              <li
                key={tag}
                className="rounded-full border border-white/8 px-3 py-1 text-xs text-muted"
              >
                {tag}
              </li>
            ))}
          </ul>
        </div>

        <div className="flex items-center gap-4 md:flex-col md:items-end md:gap-3">
          {project.image && (
            <div className="relative mb-2 hidden aspect-[16/10] w-full overflow-hidden rounded-lg border border-white/8 lg:block lg:w-48">
              <Image
                src={project.image}
                alt={`Screenshot of ${project.title}`}
                fill
                className="object-cover object-top transition-transform duration-500 group-hover:scale-105"
                sizes="192px"
              />
            </div>
          )}
          <div className="flex gap-4 text-sm">
            {project.github && (
              <a
                href={project.github}
                target="_blank"
                rel="noopener noreferrer"
                className="text-muted transition-colors hover:text-accent"
              >
                Code
              </a>
            )}
            {project.live && (
              <a
                href={project.live}
                target="_blank"
                rel="noopener noreferrer"
                className="text-muted transition-colors hover:text-accent"
              >
                Live →
              </a>
            )}
          </div>
        </div>
      </div>
    </motion.article>
  );
}
