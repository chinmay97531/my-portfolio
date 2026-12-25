"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import {
  motion,
  useMotionValue,
  useReducedMotion,
  useTransform,
  animate,
} from "framer-motion";
import { ArrowUpRight, Radio } from "lucide-react";
import { projects, type Project } from "@/lib/data";

const PREVIEW_WIDTH = 1280;
const PREVIEW_HEIGHT = 800;
const THROW_THRESHOLD = 0.15;

export default function Projects() {
  return (
    <div id="projects" className="scroll-mt-24">
      <ThrowableDeck />
      <ProjectIndex />
    </div>
  );
}

function ThrowableDeck() {
  const reduced = useReducedMotion() ?? false;
  const [order, setOrder] = useState(() => projects.map((_, i) => i));

  const throwCard = (direction: 1 | -1) => {
    setOrder((current) => {
      if (current.length <= 1) return current;
      const [top, ...rest] = current;
      return [...rest, top];
    });
    void direction;
  };

  if (reduced) {
    return (
      <div className="relative mx-auto aspect-square w-full max-w-[400px]">
        {order
          .slice(0, 4)
          .map((projectIndex, stackIndex) => (
            <div
              key={projects[projectIndex].title}
              className="absolute inset-0 overflow-hidden rounded-[4px] border border-line bg-surface shadow-lift"
              style={{
                y: undefined,
                transform: `translateY(${stackIndex * 8}px) rotate(${stackIndex * 2.4 - 2}deg) scale(${1 - stackIndex * 0.03})`,
                zIndex: 10 - stackIndex,
              }}
            >
              {stackIndex === 0 ? (
                <ProjectFace project={projects[projectIndex]} />
              ) : null}
            </div>
          ))
          .reverse()}
      </div>
    );
  }

  return (
    <div className="relative mx-auto aspect-square w-full max-w-[400px]">
      {order
        .slice(0, 4)
        .map((projectIndex, stackIndex) => {
          const project = projects[projectIndex];
          const isTop = stackIndex === 0;
          return (
            <DeckCard
              key={`${project.title}-${projectIndex}-${order.join("-")}`}
              project={project}
              stackIndex={stackIndex}
              interactive={isTop}
              onThrow={throwCard}
            />
          );
        })
        .reverse()}
    </div>
  );
}

function DeckCard({
  project,
  stackIndex,
  interactive,
  onThrow,
}: {
  project: Project;
  stackIndex: number;
  interactive: boolean;
  onThrow: (direction: 1 | -1) => void;
}) {
  const x = useMotionValue(0);
  const rotate = useTransform(x, [-220, 0, 220], [-18, stackIndex * 2 - 2, 18]);
  const [dragging, setDragging] = useState(false);
  const dragged = useRef(false);
  const offset = stackIndex * 8;
  const baseRotate = stackIndex * 2.4 - 2;

  const finishThrow = (direction: 1 | -1) => {
    animate(x, direction * 600, {
      duration: 0.6,
      ease: [0.23, 1, 0.32, 1],
    });
    window.setTimeout(() => onThrow(direction), 280);
  };

  return (
    <motion.article
      className={`absolute inset-0 overflow-hidden rounded-[4px] border border-line bg-surface shadow-lift ${
        interactive ? (dragging ? "cursor-grabbing" : "cursor-grab") : ""
      }`}
      style={{
        x: interactive ? x : 0,
        rotate: interactive ? rotate : baseRotate,
        y: offset,
        scale: 1 - stackIndex * 0.03,
        zIndex: 10 - stackIndex,
        touchAction: interactive ? "none" : "auto",
      }}
      drag={interactive ? "x" : false}
      dragConstraints={{ left: 0, right: 0 }}
      dragElastic={0.9}
      onDragStart={() => {
        dragged.current = true;
        setDragging(true);
      }}
      onDragEnd={(_, info) => {
        setDragging(false);
        window.setTimeout(() => {
          dragged.current = false;
        }, 0);
        const width = 400;
        if (Math.abs(info.offset.x) > width * THROW_THRESHOLD) {
          finishThrow(info.offset.x > 0 ? 1 : -1);
        } else {
          animate(x, 0, { duration: 0.6, ease: [0.23, 1, 0.32, 1] });
        }
      }}
    >
      <ProjectFace
        project={project}
        onNavigate={(event) => {
          if (dragged.current) event.preventDefault();
        }}
      />
    </motion.article>
  );
}

function ProjectFace({
  project,
  onNavigate,
}: {
  project: Project;
  onNavigate?: (event: React.MouseEvent<HTMLAnchorElement>) => void;
}) {
  const reduced = useReducedMotion() ?? false;
  const [hovered, setHovered] = useState(false);
  const [loadLive, setLoadLive] = useState(false);
  const [liveReady, setLiveReady] = useState(false);
  const [liveFailed, setLiveFailed] = useState(false);
  const [scale, setScale] = useState(0.3);
  const mediaRef = useRef<HTMLDivElement>(null);
  const liveReadyRef = useRef(false);
  const hoverTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const failTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const hasLive = Boolean(project.liveUrl) && !reduced;

  useEffect(() => {
    const el = mediaRef.current;
    if (!el) return;
    const updateScale = () => {
      const width = el.clientWidth || PREVIEW_WIDTH * 0.3;
      setScale(width / PREVIEW_WIDTH);
    };
    updateScale();
    const ro = new ResizeObserver(updateScale);
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  useEffect(() => {
    return () => {
      if (hoverTimer.current) clearTimeout(hoverTimer.current);
      if (failTimer.current) clearTimeout(failTimer.current);
    };
  }, []);

  const onEnter = () => {
    setHovered(true);
    if (!hasLive || liveFailed) return;
    hoverTimer.current = setTimeout(() => {
      setLoadLive(true);
      if (failTimer.current) clearTimeout(failTimer.current);
      failTimer.current = setTimeout(() => {
        if (!liveReadyRef.current) setLiveFailed(true);
      }, 4000);
    }, 160);
  };

  const onLeave = () => {
    setHovered(false);
    if (hoverTimer.current) clearTimeout(hoverTimer.current);
  };

  const showLive = hasLive && loadLive && liveReady && !liveFailed && hovered;

  return (
    <a
      href={project.href}
      target="_blank"
      rel="noopener noreferrer"
      onMouseEnter={onEnter}
      onMouseLeave={onLeave}
      onFocus={onEnter}
      onBlur={onLeave}
      className="relative block h-full w-full"
      draggable={false}
      onClick={onNavigate}
    >
      <div ref={mediaRef} className="absolute inset-0">
        <div
          className={`absolute inset-0 transition-opacity duration-500 ${
            showLive ? "opacity-0" : "opacity-100"
          }`}
        >
          <Image
            src={project.image}
            alt={project.title}
            fill
            sizes="400px"
            className="object-cover"
            draggable={false}
          />
        </div>

        {hasLive && loadLive && !liveFailed && (
          <div
            className={`absolute inset-0 overflow-hidden transition-opacity duration-500 ${
              showLive ? "opacity-100" : "opacity-0"
            }`}
            aria-hidden={!showLive}
          >
            <iframe
              src={project.liveUrl}
              title={`${project.title} live preview`}
              loading="lazy"
              tabIndex={-1}
              onLoad={() => {
                liveReadyRef.current = true;
                setLiveReady(true);
                if (failTimer.current) clearTimeout(failTimer.current);
              }}
              className="pointer-events-none absolute left-0 top-0 origin-top-left border-0 bg-surface"
              style={{
                width: PREVIEW_WIDTH,
                height: PREVIEW_HEIGHT,
                transform: `scale(${scale})`,
              }}
            />
          </div>
        )}

        <div className="absolute inset-0 bg-gradient-to-b from-transparent to-[rgba(16,19,23,0.9)]" />

        {hasLive && !liveFailed && (
          <span
            className={`absolute left-3 top-3 z-10 inline-flex items-center gap-1.5 rounded-full border border-line bg-ground/70 px-2 py-1 text-[10px] font-semibold uppercase tracking-wider text-ink backdrop-blur-sm transition-opacity duration-300 ${
              hovered ? "opacity-100" : "opacity-0"
            }`}
          >
            <Radio size={10} className="text-amber" />
            Live
          </span>
        )}

        <div className="absolute inset-x-0 bottom-0 z-10 p-5">
          <p className="label text-amber">{project.tags[0]}</p>
          <h3 className="mt-2 font-display text-2xl font-extrabold tracking-[-0.03em] text-ink">
            {project.title}
          </h3>
          <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-muted">
            {project.description}
          </p>
        </div>
      </div>
    </a>
  );
}

function ProjectIndex() {
  return (
    <div className="mt-10 grid gap-3 sm:grid-cols-2">
      {projects.map((project, index) => (
        <a
          key={project.title}
          href={project.href}
          target="_blank"
          rel="noopener noreferrer"
          className="group flex items-start justify-between gap-3 border-t border-line py-4 transition-colors hover:bg-white/[0.02]"
        >
          <div>
            <p className="label text-teal">
              {String(index + 1).padStart(2, "0")}
            </p>
            <h3 className="mt-1 font-display text-lg font-bold tracking-[-0.03em] text-ink">
              {project.title}
            </h3>
            <p className="mt-1 text-sm text-muted">{project.description}</p>
            <div className="mt-2 flex flex-wrap gap-1.5">
              {project.tags.map((tag) => (
                <span key={tag} className="label text-[10px] text-muted">
                  {tag}
                </span>
              ))}
            </div>
          </div>
          <span className="mt-1 grid h-8 w-8 shrink-0 place-items-center rounded-full border border-line text-ink/70 transition-colors group-hover:border-ink group-hover:bg-ink group-hover:text-ground">
            <ArrowUpRight size={14} />
          </span>
        </a>
      ))}
    </div>
  );
}
