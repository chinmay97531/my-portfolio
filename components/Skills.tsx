"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { skillCategories, type Skill } from "@/lib/skills";
import Projects from "./Projects";

export default function Skills() {
  const [active, setActive] = useState(skillCategories[0]?.label ?? "Languages");
  const current =
    skillCategories.find((category) => category.label === active) ??
    skillCategories[0];

  return (
    <section id="skills" className="scroll-mt-24 py-20 sm:py-24">
      <div className="section-shell grid items-start gap-12 lg:grid-cols-2 lg:gap-16">
        <div>
          <p className="label text-teal">Skills</p>
          <h2 className="mt-4 font-display text-[clamp(28px,4vw,52px)] font-extrabold leading-[1.08] tracking-[-0.03em] text-ink">
            Tools I work with
          </h2>
          <p className="mt-4 max-w-md text-base leading-relaxed text-muted">
            Languages, frameworks, and platforms I use to ship reliable
            software.
          </p>

          <div className="mt-8 flex flex-wrap gap-2">
            {skillCategories.map((category) => (
              <button
                key={category.label}
                type="button"
                onClick={() => setActive(category.label)}
                className={`btn-pill ${
                  active === category.label ? "btn-pill-active" : ""
                }`}
              >
                {category.label}
              </button>
            ))}
          </div>

          <motion.div
            key={current.label}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.35, ease: [0.23, 1, 0.32, 1] }}
            className="mt-8 grid grid-cols-2 gap-3 sm:grid-cols-3"
          >
            {current.skills.map((skill) => (
              <SkillChip key={skill.name} skill={skill} />
            ))}
          </motion.div>

          <div className="mt-10">
            <p className="label text-amber">Full toolkit</p>
            <div className="mt-4 flex flex-wrap gap-2">
              {skillCategories.flatMap((category) =>
                category.skills.map((skill) => (
                  <span
                    key={`${category.label}-${skill.name}`}
                    className="rounded-full border border-line px-3 py-1.5 text-xs text-muted"
                  >
                    {skill.name}
                  </span>
                )),
              )}
            </div>
          </div>
        </div>

        <div>
          <p className="label mb-4 text-amber lg:text-right">Selected work</p>
          <p className="mb-6 text-sm text-muted lg:text-right">
            Browse the selected projects below. On larger screens, drag a card
            left or right to throw it and reveal the next one.
          </p>
          <Projects />
        </div>
      </div>
    </section>
  );
}

function SkillChip({ skill }: { skill: Skill }) {
  return (
    <div className="flex items-center gap-3 rounded-xl border border-line bg-surface px-3 py-3">
      <SkillIcon skill={skill} />
      <span className="text-sm font-semibold text-ink">{skill.name}</span>
    </div>
  );
}

function SkillIcon({ skill }: { skill: Skill }) {
  if (typeof skill.icon === "string") {
    return (
      // eslint-disable-next-line @next/next/no-img-element -- TSG animated SVGs need <img> for CSS keyframes
      <img
        src={skill.icon}
        alt=""
        width={28}
        height={28}
        className="h-7 w-7 object-contain"
        loading="lazy"
        decoding="async"
        aria-hidden
      />
    );
  }

  const Icon = skill.icon;
  const color =
    skill.color && !["#14161C", "#333333"].includes(skill.color)
      ? skill.color
      : "#EDE7DC";
  return <Icon className="h-6 w-6" style={{ color }} aria-hidden />;
}

export function SectionHeading({
  eyebrow,
  title,
  subtitle,
}: {
  eyebrow: string;
  title: string;
  subtitle?: string;
}) {
  return (
    <div>
      <span className="label text-amber">{eyebrow}</span>
      <h2 className="mt-3 font-display text-3xl font-extrabold tracking-[-0.03em] text-ink sm:text-4xl">
        {title}
      </h2>
      {subtitle && (
        <p className="mt-3 max-w-xl text-base leading-relaxed text-muted">
          {subtitle}
        </p>
      )}
    </div>
  );
}
