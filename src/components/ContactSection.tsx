"use client";

import { motion } from "framer-motion";
import { site } from "@/data/site";

export function ContactSection() {
  return (
    <section id="contact" className="border-t border-white/8">
      <div className="mx-auto max-w-6xl px-6 py-24 lg:px-8 lg:py-32">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="max-w-2xl"
        >
          <p className="mb-4 text-sm uppercase tracking-[0.2em] text-accent">
            Contact
          </p>
          <h2 className="font-display text-3xl tracking-tight text-foreground md:text-5xl">
            Let&apos;s build something together.
          </h2>
          <p className="mt-6 text-lg text-muted">
            Open to frontend roles, freelance projects, and collaborations.
          </p>

          <div className="mt-10 flex flex-col gap-4 sm:flex-row sm:items-center sm:gap-8">
            <a
              href={`mailto:${site.email}`}
              className="font-display text-2xl text-foreground transition-colors hover:text-accent md:text-3xl"
            >
              {site.email}
            </a>
          </div>

          <div className="mt-10 flex flex-wrap gap-6 text-sm">
            <a
              href={site.github}
              target="_blank"
              rel="noopener noreferrer"
              className="text-muted transition-colors hover:text-accent"
            >
              GitHub
            </a>
            <a
              href={site.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="text-muted transition-colors hover:text-accent"
            >
              LinkedIn
            </a>
            <a
              href={site.website}
              target="_blank"
              rel="noopener noreferrer"
              className="text-muted transition-colors hover:text-accent"
            >
              izzywilding.com
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
