"use client";

import { motion } from "framer-motion";
import { site } from "@/data/site";

export function SkillsSection() {
  return (
    <section className="border-t border-white/8 bg-surface">
      <div className="mx-auto max-w-6xl px-6 py-24 lg:px-8 lg:py-32">
        <p className="mb-4 text-sm uppercase tracking-[0.2em] text-accent">
          Toolkit
        </p>
        <h2 className="mb-16 font-display text-3xl tracking-tight text-foreground md:text-4xl">
          Technologies I work with day to day.
        </h2>

        <div className="grid gap-12 sm:grid-cols-2 lg:grid-cols-4">
          {site.skills.map((group, groupIndex) => (
            <motion.div
              key={group.category}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: groupIndex * 0.08 }}
            >
              <h3 className="mb-4 font-mono text-xs uppercase tracking-widest text-muted">
                {group.category}
              </h3>
              <ul className="space-y-2">
                {group.items.map((item) => (
                  <li key={item} className="text-sm text-foreground">
                    {item}
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
