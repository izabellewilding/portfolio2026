"use client";

import { motion } from "framer-motion";
import { education, experience } from "@/data/experience";

export function ExperienceSection() {
  return (
    <section id="experience" className="border-t border-white/8">
      <div className="mx-auto max-w-6xl px-6 py-24 lg:px-8 lg:py-32">
        <div className="mb-16 max-w-2xl">
          <p className="mb-4 text-sm uppercase tracking-[0.2em] text-accent">
            Experience
          </p>
          <h2 className="font-display text-3xl tracking-tight text-foreground md:text-4xl">
            A career built on shipping thoughtful frontend work.
          </h2>
        </div>

        <div className="space-y-0">
          {experience.map((item, index) => (
            <motion.article
              key={`${item.company}-${item.period}`}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{
                duration: 0.5,
                delay: index * 0.06,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="border-t border-white/8 py-10 first:border-t-0 first:pt-0"
            >
              <div className="grid gap-6 md:grid-cols-[minmax(0,1fr)_2fr] md:gap-16">
                <div>
                  <p className="font-mono text-xs text-muted">{item.period}</p>
                  <h3 className="mt-2 font-display text-xl tracking-tight text-foreground md:text-2xl">
                    {item.role}
                  </h3>
                  <p className="mt-1 text-sm text-muted">
                    {item.company} · {item.location}
                  </p>
                </div>

                <ul className="space-y-3">
                  {item.highlights.map((highlight) => (
                    <li
                      key={highlight}
                      className="flex items-start gap-3 text-sm leading-relaxed text-muted md:text-base"
                    >
                      <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-accent" />
                      {highlight}
                    </li>
                  ))}
                </ul>
              </div>
            </motion.article>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="mt-16 border-t border-white/8 pt-10"
        >
          <p className="font-mono text-xs uppercase tracking-widest text-muted">
            Education
          </p>
          <div className="mt-4 flex flex-col gap-1 md:flex-row md:items-baseline md:gap-6">
            <h3 className="font-display text-xl text-foreground">
              {education.qualification}
            </h3>
            <p className="text-sm text-muted">
              {education.institution} · {education.period}
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
