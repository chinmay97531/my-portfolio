"use client";

import { useRef } from "react";
import Image from "next/image";
import {
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
} from "framer-motion";
import { profileImage, projects } from "@/lib/data";

const featuredTitles = [
  "RAG Bot",
  "TaskFlow",
  "Brainly App",
  "Netflix Clone",
  "Code Catch Game",
  "Learning Management System",
];

const featuredProjects = featuredTitles
  .map((title) => projects.find((project) => project.title === title))
  .filter((project): project is (typeof projects)[number] => Boolean(project));

export default function Statement() {
  const reduced = useReducedMotion() ?? false;
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });
  const driftY = useTransform(scrollYProgress, [0, 1], [28, -28]);
  const driftRotate = useTransform(scrollYProgress, [0, 1], [-6, 8]);

  return (
    <section
      ref={ref}
      className="relative flex min-h-[70vh] items-center py-20 sm:py-24"
    >
      <div className="section-shell grid w-full items-center gap-12 lg:grid-cols-12">
        <div className="lg:col-span-7">
          <p className="label text-teal">Statement</p>
          <h2 className="mt-5 max-w-3xl font-display text-[clamp(24px,3.6vw,52px)] font-extrabold leading-[1.12] tracking-[-0.03em] text-ink">
            I build{" "}
            <em className="italic text-amber">scalable digital products</em> that
            turn complex problems into simple, elegant, and{" "}
            <em className="italic text-amber">impactful</em> user experiences.
          </h2>
          <p className="mt-6 max-w-2xl text-base leading-relaxed text-muted">
            Software engineer and full-stack developer, currently studying B.E.
            Computer Engineering at Thapar Institute. I care about clean
            architecture, fast interfaces, and software people actually want to
            use.
          </p>
        </div>

        <div className="relative flex min-h-[340px] items-center justify-center lg:col-span-5">
          <span
            aria-hidden
            className="pointer-events-none absolute left-0 top-0 font-display text-[8rem] font-extrabold leading-none tracking-[-0.06em] text-transparent sm:text-[10rem]"
            style={{ WebkitTextStroke: "1px rgba(237, 231, 220, 0.22)" }}
          >
            01
          </span>

          <motion.div
            className="relative z-10 h-[360px] w-[360px] [--orbit-radius:128px] sm:h-[400px] sm:w-[400px] sm:[--orbit-radius:148px]"
            style={
              reduced ? undefined : { y: driftY, rotate: driftRotate }
            }
          >
            <div
              className={`absolute inset-0 ${reduced ? "" : "animate-orbit"}`}
            >
              {featuredProjects.map((project, index) => {
                const angle =
                  (index / featuredProjects.length) * Math.PI * 2 - Math.PI / 2;
                return (
                  <a
                    key={project.title}
                    href={project.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={project.title}
                    className="group absolute h-16 w-16 sm:h-[4.5rem] sm:w-[4.5rem]"
                    style={{
                      left: `calc(50% + cos(${angle}rad) * var(--orbit-radius))`,
                      top: `calc(50% + sin(${angle}rad) * var(--orbit-radius))`,
                      transform: "translate(-50%, -50%)",
                    }}
                  >
                    <span
                      className={`relative block h-full w-full overflow-hidden rounded-full border border-ink/25 bg-surface shadow-soft ring-2 ring-ground ${
                        reduced ? "" : "animate-orbit-reverse"
                      }`}
                    >
                      <Image
                        src={project.image}
                        alt={project.title}
                        fill
                        sizes="72px"
                        className="object-cover brightness-110 transition-transform duration-300 group-hover:scale-110"
                      />
                    </span>
                    <span className="pointer-events-none absolute left-1/2 top-[calc(100%+6px)] z-20 hidden w-28 -translate-x-1/2 text-center text-[9px] font-semibold uppercase tracking-[0.12em] text-ink group-hover:block group-focus-visible:block">
                      {project.title}
                    </span>
                  </a>
                );
              })}
            </div>

            <div className="absolute left-1/2 top-1/2 h-28 w-28 -translate-x-1/2 -translate-y-1/2 sm:h-32 sm:w-32">
              <div
                aria-hidden
                className={`absolute -inset-2 rounded-full border border-amber/40 ${
                  reduced ? "" : "animate-profile-ring"
                }`}
              />
              <div className="profile-glow relative h-full w-full overflow-hidden rounded-full">
                <Image
                  src={profileImage}
                  alt="Chinmay Mittal"
                  fill
                  sizes="128px"
                  className="object-cover object-center"
                />
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
