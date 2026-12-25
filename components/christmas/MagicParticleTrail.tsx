"use client";

import { forwardRef, useEffect, useImperativeHandle, useRef } from "react";

export type MagicParticleTrailHandle = {
  setEmitter: (x: number, y: number, active: boolean) => void;
  burst: (x: number, y: number) => void;
  spellGreeting: () => void;
};

type Particle = {
  x: number;
  y: number;
  vx: number;
  vy: number;
  life: number;
  maxLife: number;
  size: number;
  hue: number;
  kind: "gold" | "snow" | "spark" | "letter";
};

type MagicParticleTrailProps = {
  density: number;
  reducedMotion: boolean;
};

const MagicParticleTrail = forwardRef<MagicParticleTrailHandle, MagicParticleTrailProps>(
  function MagicParticleTrail({ density, reducedMotion }, ref) {
    const canvasRef = useRef<HTMLCanvasElement>(null);
    const particlesRef = useRef<Particle[]>([]);
    const emitterRef = useRef({ x: 0, y: 0, active: false });
    const rafRef = useRef<number>(0);

    useImperativeHandle(ref, () => ({
      setEmitter(x, y, active) {
        emitterRef.current = { x, y, active };
      },
      burst(x, y) {
        const count = Math.round(28 * density);
        for (let i = 0; i < count; i += 1) {
          const angle = (Math.PI * 2 * i) / count + Math.random() * 0.3;
          const speed = 1.4 + Math.random() * 3.2;
          particlesRef.current.push({
            x,
            y,
            vx: Math.cos(angle) * speed,
            vy: Math.sin(angle) * speed - 0.6,
            life: 1,
            maxLife: 0.7 + Math.random() * 0.5,
            size: 1.6 + Math.random() * 2.8,
            hue: 38 + Math.random() * 18,
            kind: i % 3 === 0 ? "spark" : "gold",
          });
        }
      },
      spellGreeting() {
        const canvas = canvasRef.current;
        if (!canvas) return;
        const ctx = canvas.getContext("2d");
        if (!ctx) return;

        const offscreen = document.createElement("canvas");
        offscreen.width = canvas.width;
        offscreen.height = canvas.height;
        const off = offscreen.getContext("2d");
        if (!off) return;

        const fontSize = Math.max(28, Math.round(canvas.width * 0.045));
        off.fillStyle = "#fff";
        off.font = `700 ${fontSize}px Sora, sans-serif`;
        off.textAlign = "center";
        off.textBaseline = "middle";
        off.fillText("Merry Christmas!", canvas.width / 2, canvas.height * 0.28);

        const pixels = off.getImageData(0, 0, offscreen.width, offscreen.height).data;
        const step = density < 0.7 ? 8 : 5;
        for (let y = 0; y < offscreen.height; y += step) {
          for (let x = 0; x < offscreen.width; x += step) {
            const alpha = pixels[(y * offscreen.width + x) * 4 + 3];
            if (alpha < 140) continue;
            particlesRef.current.push({
              x: x + (Math.random() - 0.5) * 8,
              y: y + (Math.random() - 0.5) * 8,
              vx: (Math.random() - 0.5) * 0.4,
              vy: (Math.random() - 0.5) * 0.4,
              life: 1,
              maxLife: 1.8 + Math.random() * 0.6,
              size: 1.4 + Math.random() * 1.6,
              hue: 42,
              kind: "letter",
            });
          }
        }
      },
    }));

    useEffect(() => {
      const canvas = canvasRef.current;
      if (!canvas || reducedMotion) return;

      const ctx = canvas.getContext("2d");
      if (!ctx) return;

      const resize = () => {
        const dpr = Math.min(window.devicePixelRatio || 1, 2);
        canvas.width = Math.floor(window.innerWidth * dpr);
        canvas.height = Math.floor(window.innerHeight * dpr);
        canvas.style.width = `${window.innerWidth}px`;
        canvas.style.height = `${window.innerHeight}px`;
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      };

      resize();
      window.addEventListener("resize", resize);

      const spawnTrail = () => {
        const emitter = emitterRef.current;
        if (!emitter.active) return;
        const count = Math.max(1, Math.round(3 * density));
        for (let i = 0; i < count; i += 1) {
          const kindRoll = Math.random();
          particlesRef.current.push({
            x: emitter.x + (Math.random() - 0.5) * 18,
            y: emitter.y + (Math.random() - 0.5) * 16,
            vx: -1.2 - Math.random() * 1.8,
            vy: (Math.random() - 0.5) * 0.8,
            life: 1,
            maxLife: 0.8 + Math.random() * 0.9,
            size: kindRoll > 0.72 ? 2.4 : 1.3 + Math.random() * 1.8,
            hue: 40 + Math.random() * 16,
            kind: kindRoll > 0.82 ? "snow" : kindRoll > 0.55 ? "spark" : "gold",
          });
        }
      };

      let last = performance.now();
      const tick = (now: number) => {
        const dt = Math.min(0.033, (now - last) / 1000);
        last = now;
        spawnTrail();

        ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);
        const next: Particle[] = [];

        for (const particle of particlesRef.current) {
          particle.life -= dt / particle.maxLife;
          if (particle.life <= 0) continue;
          particle.x += particle.vx;
          particle.y += particle.vy;
          if (particle.kind === "snow") particle.vy += 0.18;
          if (particle.kind === "letter") {
            particle.vx *= 0.98;
            particle.vy *= 0.98;
          }

          const alpha = Math.max(0, particle.life);
          ctx.beginPath();
          ctx.fillStyle =
            particle.kind === "snow"
              ? `rgba(255,255,255,${0.55 * alpha})`
              : `hsla(${particle.hue}, 90%, 68%, ${0.85 * alpha})`;
          ctx.arc(particle.x, particle.y, particle.size, 0, Math.PI * 2);
          ctx.fill();
          next.push(particle);
        }

        particlesRef.current = next.slice(-420);
        rafRef.current = window.requestAnimationFrame(tick);
      };

      rafRef.current = window.requestAnimationFrame(tick);

      return () => {
        window.removeEventListener("resize", resize);
        window.cancelAnimationFrame(rafRef.current);
        particlesRef.current = [];
      };
    }, [density, reducedMotion]);

    return <canvas ref={canvasRef} className="xmas-particle-canvas" aria-hidden="true" />;
  },
);

export default MagicParticleTrail;
