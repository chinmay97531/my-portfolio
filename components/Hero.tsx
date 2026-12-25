"use client";

import { useEffect, useId, useRef } from "react";
import Image from "next/image";
import {
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
} from "framer-motion";
import { ArrowRight, Github, Linkedin, FileUser, GraduationCap } from "lucide-react";
import { SiLeetcode } from "react-icons/si";
import {
  role,
  githubUrl,
  githubCardUrl,
  githubChartUrl,
  linkedinUrl,
  linkedinCardUrl,
  resumeUrl,
  leetcodeUrl,
  leetcodeCardUrl,
  profileImage,
} from "@/lib/data";

const chartImageUrls = [
  githubCardUrl,
  githubChartUrl,
  leetcodeCardUrl,
  linkedinCardUrl,
];

export default function Hero() {
  const reduced = useReducedMotion() ?? false;
  const sectionRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end end"],
  });

  const panelShift = useTransform(scrollYProgress, [0, 0.62], ["0%", "108%"]);
  const panelShiftNeg = useTransform(scrollYProgress, [0, 0.62], ["0%", "-108%"]);
  const imageScale = useTransform(scrollYProgress, [0, 0.62], [1.15, 1]);
  const wordLeft = useTransform(scrollYProgress, [0, 0.62], ["0%", "-8%"]);
  const wordRight = useTransform(scrollYProgress, [0, 0.62], ["0%", "8%"]);
  const identityOpacity = useTransform(scrollYProgress, [0.22, 0.55], [0, 1]);
  const identityY = useTransform(scrollYProgress, [0.22, 0.55], [28, 0]);
  const tealDot = useTransform(scrollYProgress, [0, 0.7], [0, -42]);
  const amberDot = useTransform(scrollYProgress, [0, 0.7], [0, 42]);

  useEffect(() => {
    chartImageUrls.forEach((src) => {
      const img = new window.Image();
      img.src = src;
    });
  }, []);

  return (
    <section
      id="home"
      ref={sectionRef}
      className={`relative ${reduced ? "min-h-[100svh]" : "h-[160vh]"}`}
    >
      <div className="sticky top-0 h-[100svh] overflow-hidden">
        <div className="absolute inset-0 bg-ground">
          <div className="bg-wash absolute inset-0" />
        </div>

        <motion.div
          className="absolute inset-0 z-[12] flex items-start justify-center pt-[11vh] sm:items-center sm:justify-end sm:pr-[8vw] sm:pt-0"
          style={reduced ? { scale: 1 } : { scale: imageScale }}
        >
          <div
            className={`relative h-[min(52vw,240px)] w-[min(52vw,240px)] sm:h-[min(38vw,380px)] sm:w-[min(38vw,380px)] ${
              reduced ? "" : "animate-profile-float"
            }`}
          >
            <div
              aria-hidden
              className={`absolute -inset-3 rounded-full border border-amber/40 ${
                reduced ? "" : "animate-profile-ring"
              }`}
            />
            <div
              aria-hidden
              className={`absolute -inset-6 rounded-full border border-teal/35 ${
                reduced ? "" : "animate-profile-ring"
              }`}
              style={reduced ? undefined : { animationDirection: "reverse" }}
            />
            <div className="profile-glow relative h-full w-full overflow-hidden rounded-full">
              <Image
                src={profileImage}
                alt="Chinmay Mittal"
                fill
                priority
                sizes="(max-width: 640px) 280px, 420px"
                className="object-cover object-center"
              />
            </div>
          </div>
        </motion.div>

        <div className="pointer-events-none absolute inset-0 z-10 flex items-end justify-center pb-[42vh] sm:items-center sm:pb-0">
          <div className="flex w-full max-w-6xl items-center justify-between px-6 sm:px-10">
            <motion.span
              className="font-display text-[clamp(2.2rem,8vw,7rem)] font-extrabold leading-none tracking-[-0.04em] text-ink/80"
              style={reduced ? undefined : { x: wordLeft }}
            >
              CHINMAY
            </motion.span>
            <motion.span
              className="font-display text-[clamp(2.2rem,8vw,7rem)] font-extrabold leading-none tracking-[-0.04em] text-ink/80"
              style={reduced ? undefined : { x: wordRight }}
            >
              MITTAL
            </motion.span>
          </div>
        </div>

        <motion.span
          aria-hidden
          className="absolute left-[18%] top-[22%] z-10 h-2.5 w-2.5 rounded-full bg-teal"
          style={reduced ? undefined : { y: tealDot, x: tealDot }}
        />
        <motion.span
          aria-hidden
          className="absolute right-[16%] top-[28%] z-10 h-2 w-2 rounded-full bg-amber"
          style={reduced ? undefined : { y: amberDot, x: amberDot }}
        />
        <motion.span
          aria-hidden
          className="absolute bottom-[24%] left-[22%] z-10 h-1.5 w-1.5 rounded-full bg-amber"
          style={reduced ? undefined : { y: amberDot }}
        />
        <motion.span
          aria-hidden
          className="absolute bottom-[20%] right-[20%] z-10 h-2 w-2 rounded-full bg-teal"
          style={reduced ? undefined : { y: tealDot }}
        />

        {!reduced && (
          <>
            <motion.div
              className="absolute inset-y-0 left-0 z-20 flex w-1/2 items-end justify-center bg-ground pb-16"
              style={{ x: panelShiftNeg }}
            >
              <p className="label text-muted">Scroll to open</p>
            </motion.div>
            <motion.div
              className="absolute inset-y-0 right-0 z-20 w-1/2 bg-ground"
              style={{ x: panelShift }}
            />
          </>
        )}

        <motion.div
          className="absolute inset-x-0 bottom-0 z-[15] px-6 pb-10 pt-24 sm:px-10"
          style={
            reduced
              ? { opacity: 1, y: 0 }
              : { opacity: identityOpacity, y: identityY }
          }
        >
          <div className="section-shell !px-0">
            <div className="max-w-2xl rounded-2xl border border-line bg-ground/85 p-5 backdrop-blur-md sm:p-6">
              <p className="label text-amber">Open to opportunities</p>
              <h1 className="mt-3 font-display text-3xl font-extrabold tracking-[-0.03em] text-ink sm:text-4xl">
                Chinmay Mittal
              </h1>
              <p className="mt-2 font-display text-xl font-bold text-amber">
                {role}
              </p>
              <p className="mt-2 inline-flex items-center gap-2 text-sm text-muted">
                <GraduationCap size={16} className="text-teal" aria-hidden />
                B.E. Computer Engineering · Thapar Institute
              </p>
              <p className="mt-4 max-w-xl text-sm leading-relaxed text-muted sm:text-base">
                I build scalable digital products that turn complex problems into
                simple, elegant, and impactful user experiences.
              </p>

              <div className="mt-6 flex flex-wrap items-center gap-3">
                <a href="#projects" className="btn-pill">
                  View my work
                  <ArrowRight size={14} />
                </a>
                <a href="#contact" className="btn-pill">
                  Contact me
                </a>
              </div>

              <div className="mt-5 flex flex-wrap items-center gap-2">
                <ChartHoverLink
                  href={githubUrl}
                  label="GitHub"
                  images={[
                    {
                      src: githubCardUrl,
                      alt: "GitHub streak stats for chinmay97531",
                    },
                    {
                      src: githubChartUrl,
                      alt: "GitHub contribution chart for chinmay97531",
                    },
                  ]}
                >
                  <Github size={16} />
                </ChartHoverLink>
                <ChartHoverLink
                  href={linkedinUrl}
                  label="LinkedIn"
                  images={[
                    {
                      src: linkedinCardUrl,
                      alt: "LinkedIn profile preview for Chinmay Mittal",
                    },
                  ]}
                >
                  <Linkedin size={16} />
                </ChartHoverLink>
                <ChartHoverLink
                  href={leetcodeUrl}
                  label="LeetCode"
                  images={[
                    {
                      src: leetcodeCardUrl,
                      alt: "LeetCode stats and heatmap for Chinmay9753",
                    },
                  ]}
                >
                  <SiLeetcode size={15} />
                </ChartHoverLink>
                <a
                  href={resumeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-pill !px-4"
                >
                  <FileUser size={14} strokeWidth={2} aria-hidden />
                  Resume
                </a>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

function ChartHoverLink({
  href,
  label,
  images,
  children,
}: {
  href: string;
  label: string;
  images: { src: string; alt: string }[];
  children: React.ReactNode;
}) {
  const tooltipId = useId();

  return (
    <div className="group/chart relative">
      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={label}
        aria-describedby={tooltipId}
        className="grid h-10 w-10 place-items-center rounded-full border border-line text-ink/80 transition-colors duration-300 hover:border-ink hover:bg-ink hover:text-ground focus-visible:border-ink focus-visible:outline-none"
      >
        {children}
      </a>

      <div
        id={tooltipId}
        role="tooltip"
        className="pointer-events-none absolute bottom-full left-1/2 z-50 mb-3 w-[min(92vw,340px)] -translate-x-1/2 opacity-0 transition-all duration-200 ease-editorial group-hover/chart:pointer-events-auto group-hover/chart:opacity-100 group-focus-within/chart:pointer-events-auto group-focus-within/chart:opacity-100"
      >
        <div className="overflow-hidden rounded-xl border border-line bg-surface p-1.5 shadow-lift">
          <div className="flex flex-col gap-2">
            {images.map((image) => (
              // eslint-disable-next-line @next/next/no-img-element -- preview assets / external cards
              <img
                key={image.src}
                src={image.src}
                alt={image.alt}
                width={500}
                height={200}
                loading="eager"
                decoding="async"
                className="h-auto w-full rounded-lg bg-ground"
              />
            ))}
          </div>
        </div>
        <div className="mx-auto h-2.5 w-2.5 -translate-y-1/2 rotate-45 border-b border-r border-line bg-surface" />
      </div>
    </div>
  );
}
