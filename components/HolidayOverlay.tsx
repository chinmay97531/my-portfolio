"use client";

import { useEffect, useMemo, useState, type CSSProperties } from "react";

type Flake = {
  id: number;
  left: number;
  size: number;
  delay: number;
  duration: number;
  drift: number;
  opacity: number;
  restTop: number;
};

function isChristmasWindow(date: Date) {
  return date.getMonth() === 11 && date.getDate() >= 24 && date.getDate() <= 26;
}

function createFlakes(count: number): Flake[] {
  return Array.from({ length: count }, (_, id) => ({
    id,
    left: Math.random() * 100,
    size: 4 + Math.random() * 7,
    delay: Math.random() * -18,
    duration: 9 + Math.random() * 11,
    drift: -28 + Math.random() * 56,
    opacity: 0.38 + Math.random() * 0.5,
    restTop: 8 + ((id * 17) % 84),
  }));
}

function SantaSleigh() {
  return (
    <svg
      className="holiday-santa-art"
      viewBox="0 0 220 110"
      width="168"
      height="84"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <ellipse cx="118" cy="98" rx="78" ry="6" fill="rgba(15,23,42,0.18)" />

      {/* Reindeer */}
      <g>
        <ellipse cx="38" cy="62" rx="18" ry="11" fill="#8B5A2B" />
        <ellipse cx="22" cy="54" rx="8" ry="7" fill="#A56B38" />
        <circle cx="18" cy="52" r="1.4" fill="#1F2937" />
        <path d="M16 48c-4-8-1-12 2-10" stroke="#6B4423" strokeWidth="2" strokeLinecap="round" />
        <path d="M22 47c-1-9 4-12 6-8" stroke="#6B4423" strokeWidth="2" strokeLinecap="round" />
        <circle cx="14" cy="56" r="2.2" fill="#EF4444" />
        <path d="M28 70v12" stroke="#6B4423" strokeWidth="3" strokeLinecap="round" />
        <path d="M42 70v12" stroke="#6B4423" strokeWidth="3" strokeLinecap="round" />
        <path d="M52 58c10 2 18 6 24 12" stroke="#D4A017" strokeWidth="2.4" strokeLinecap="round" />
      </g>

      {/* Sleigh */}
      <path
        d="M62 70c8 18 92 20 118 4 4-3 8-10 6-16H70c-6 0-10 6-8 12Z"
        fill="#B91C1C"
      />
      <path d="M70 58h112c2 6-1 12-6 14H74c-5-2-7-8-4-14Z" fill="#DC2626" />
      <path d="M78 72h96" stroke="#FBBF24" strokeWidth="3" strokeLinecap="round" />
      <path
        d="M64 86c18 10 92 10 118 0"
        stroke="#92400E"
        strokeWidth="4"
        strokeLinecap="round"
      />
      <path d="M78 88v8M168 86v10" stroke="#78350F" strokeWidth="3" strokeLinecap="round" />

      {/* Gift sack */}
      <ellipse cx="168" cy="52" rx="14" ry="12" fill="#166534" />
      <path d="M160 44c4-8 14-8 18 0" stroke="#FBBF24" strokeWidth="2" />

      {/* Santa */}
      <g>
        <ellipse cx="128" cy="58" rx="16" ry="18" fill="#DC2626" />
        <circle cx="128" cy="36" r="11" fill="#F8D7B0" />
        <path d="M118 34c2 10 18 10 20 0" fill="#F3F4F6" />
        <circle cx="124" cy="35" r="1.3" fill="#1F2937" />
        <circle cx="132" cy="35" r="1.3" fill="#1F2937" />
        <path d="M125 40c2 2 5 2 7 0" stroke="#B45309" strokeWidth="1.2" strokeLinecap="round" />
        <path d="M117 28c4-10 18-10 22 0 1 4-4 6-11 6s-12-2-11-6Z" fill="#DC2626" />
        <circle cx="140" cy="22" r="4" fill="#F8FAFC" />
        <path d="M114 30h28" stroke="#F8FAFC" strokeWidth="4" strokeLinecap="round" />
        <rect x="116" y="50" width="24" height="5" rx="2" fill="#111827" />
        <circle cx="128" cy="52.5" r="2.2" fill="#FBBF24" />
        <path d="M112 62c-8 2-12 8-10 12" stroke="#DC2626" strokeWidth="6" strokeLinecap="round" />
        <path d="M144 60c8 0 12 6 10 12" stroke="#DC2626" strokeWidth="6" strokeLinecap="round" />
      </g>
    </svg>
  );
}

export default function HolidayOverlay() {
  const [active, setActive] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);
  const [mobile, setMobile] = useState(false);

  useEffect(() => {
    const motionMq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const mobileMq = window.matchMedia("(max-width: 768px)");

    const sync = () => {
      setActive(isChristmasWindow(new Date()));
      setReducedMotion(motionMq.matches);
      setMobile(mobileMq.matches);
    };

    sync();
    motionMq.addEventListener("change", sync);
    mobileMq.addEventListener("change", sync);
    const intervalId = window.setInterval(sync, 60_000);

    return () => {
      motionMq.removeEventListener("change", sync);
      mobileMq.removeEventListener("change", sync);
      window.clearInterval(intervalId);
    };
  }, []);

  const flakes = useMemo(
    () => (active ? createFlakes(mobile ? 24 : 40) : []),
    [active, mobile],
  );

  if (!active) return null;

  return (
    <div
      aria-hidden="true"
      className="holiday-overlay pointer-events-none fixed inset-0 z-40 overflow-hidden"
    >
      {flakes.map((flake) => (
        <span
          key={flake.id}
          className={`holiday-flake${reducedMotion ? " holiday-flake-static" : ""}`}
          style={
            {
              left: `${flake.left}%`,
              width: flake.size,
              height: flake.size,
              opacity: flake.opacity,
              animationDelay: `${flake.delay}s`,
              animationDuration: `${flake.duration}s`,
              top: reducedMotion ? `${flake.restTop}%` : undefined,
              "--flake-drift": `${flake.drift}px`,
            } as CSSProperties
          }
        />
      ))}

      <div
        className={`holiday-santa${reducedMotion ? " holiday-santa-static" : ""}`}
      >
        <div className="holiday-santa-bob">
          <SantaSleigh />
        </div>
      </div>
    </div>
  );
}
