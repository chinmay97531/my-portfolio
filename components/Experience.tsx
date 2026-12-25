"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { experiences } from "@/lib/data";

type RosterItem = {
  phase: string;
  accent: "amber" | "teal";
  title: string;
  meta: string;
  summary: string;
  points?: string[];
  stack?: string[];
  logo?: string;
  logoWidth?: number;
  logoHeight?: number;
};

const roster: RosterItem[] = [
  {
    phase: "Education",
    accent: "teal",
    title: "Thapar Institute",
    meta: "B.E. Computer Engineering · Patiala, Punjab",
    summary:
      "Starting my engineering journey on campus, building the foundation for full-stack product work.",
    logo: "/logo/thapar.webp",
    logoWidth: 111,
    logoHeight: 56,
  },
  {
    phase: "Internship",
    accent: "amber",
    title: experiences[1].role,
    meta: `${experiences[1].company} · ${experiences[1].period} · ${experiences[1].location}`,
    summary: experiences[1].summary ?? "",
    points: experiences[1].points,
    stack: experiences[1].stack,
    logo: experiences[1].logo,
    logoWidth: experiences[1].logoWidth,
    logoHeight: experiences[1].logoHeight,
  },
  {
    phase: "Experience",
    accent: "teal",
    title: experiences[0].role,
    meta: `${experiences[0].company} · ${experiences[0].period} · ${experiences[0].location}`,
    summary: experiences[0].summary ?? "",
    points: experiences[0].points,
    stack: experiences[0].stack,
    logo: experiences[0].logo,
    logoWidth: experiences[0].logoWidth,
    logoHeight: experiences[0].logoHeight,
  },
  {
    phase: "Now",
    accent: "amber",
    title: "Open to opportunities",
    meta: "Software Engineer · Available for roles and collaborations",
    summary:
      "Have a role, project, or idea in mind? I’d love to hear from you — I usually reply within a day.",
  },
];

export default function Experience() {
  return (
    <section id="experience" className="scroll-mt-24 py-20 sm:py-24">
      <div className="section-shell">
        <p className="label text-teal">Experience</p>
        <h2 className="mt-4 font-display text-[clamp(28px,4vw,52px)] font-extrabold tracking-[-0.03em] text-ink">
          Where I&apos;ve worked
        </h2>
        <p className="mt-4 max-w-2xl text-base leading-relaxed text-muted">
          Building products that matter — from enterprise platforms to
          research-driven systems.
        </p>

        <div className="mt-12">
          {roster.map((item, index) => (
            <motion.article
              key={item.title}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{
                duration: 0.45,
                delay: index * 0.05,
                ease: [0.23, 1, 0.32, 1],
              }}
              className="group border-t border-line px-0 py-8 transition-colors duration-300 hover:bg-white/[0.02] sm:px-8"
            >
              <div className="flex flex-wrap items-start justify-between gap-4">
                <div className="max-w-3xl">
                  <p
                    className={`label ${
                      item.accent === "amber" ? "text-amber" : "text-teal"
                    }`}
                  >
                    {item.phase}
                  </p>
                  <h3 className="mt-3 font-display text-4xl font-extrabold tracking-[-0.03em] text-ink">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm text-muted">{item.meta}</p>
                </div>
                <span className="font-display text-4xl font-extrabold tracking-[-0.04em] text-ink/20">
                  {String(index + 1).padStart(2, "0")}
                </span>
              </div>

              {item.logo && item.logoWidth && item.logoHeight && (
                <div className="mt-5">
                  <Image
                    src={item.logo}
                    alt=""
                    width={item.logoWidth}
                    height={item.logoHeight}
                    className="h-9 w-auto rounded-md bg-ink/90 object-contain object-left px-2 py-1"
                  />
                </div>
              )}

              <p className="mt-4 max-w-3xl text-sm leading-relaxed text-muted sm:text-[0.95rem]">
                {item.summary}
              </p>

              {item.points && (
                <ul className="mt-4 max-w-3xl space-y-2">
                  {item.points.map((point) => (
                    <li
                      key={point}
                      className="flex gap-3 text-sm leading-relaxed text-muted"
                    >
                      <span
                        aria-hidden
                        className="mt-[0.45rem] h-1.5 w-1.5 shrink-0 rounded-full bg-amber"
                      />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              )}

              {item.stack && (
                <div className="mt-5 flex flex-wrap gap-2">
                  {item.stack.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-full border border-line px-3 py-1 text-xs text-muted"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              )}
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
