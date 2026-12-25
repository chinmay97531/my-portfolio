"use client";

import { useRef } from "react";
import Image from "next/image";
import {
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
} from "framer-motion";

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
        <div className="lg:col-span-8">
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

        <div className="relative flex min-h-[280px] items-center justify-center lg:col-span-4">
          <span
            aria-hidden
            className="pointer-events-none absolute -left-4 top-0 font-display text-[10rem] font-extrabold leading-none tracking-[-0.06em] text-transparent sm:text-[12rem]"
            style={{ WebkitTextStroke: "1px rgba(237, 231, 220, 0.28)" }}
          >
            01
          </span>
          <motion.div
            className="relative z-10 h-44 w-44 overflow-hidden rounded-full border border-line sm:h-52 sm:w-52"
            style={
              reduced
                ? undefined
                : { y: driftY, rotate: driftRotate }
            }
          >
            <Image
              src="/images/mine.webp"
              alt="Chinmay Mittal"
              fill
              sizes="208px"
              className="object-cover object-top"
            />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
