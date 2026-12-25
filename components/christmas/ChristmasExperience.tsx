"use client";

import {
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
  type CSSProperties,
} from "react";
import {
  christmasAnimationConfig,
  isChristmasExperienceActive,
} from "@/lib/christmasAnimationConfig";
import ChristmasGreeting from "./ChristmasGreeting";
import GiftBox from "./GiftBox";
import MagicParticleTrail, {
  type MagicParticleTrailHandle,
} from "./MagicParticleTrail";
import SantaSleigh from "./SantaSleigh";

type Flyby = {
  reverse: boolean;
  top: number;
  showGreeting: boolean;
  dropGift: boolean;
};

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

function formationWidth() {
  if (window.innerWidth < 640) return 210;
  if (window.innerWidth < 1024) return 320;
  return 460;
}

function playBell() {
  const AudioContextCtor =
    window.AudioContext ||
    (window as typeof window & { webkitAudioContext?: typeof AudioContext })
      .webkitAudioContext;
  if (!AudioContextCtor) return;
  const ctx = new AudioContextCtor();
  const now = ctx.currentTime;
  [880, 1174, 988].forEach((freq, index) => {
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = "triangle";
    osc.frequency.value = freq;
    gain.gain.setValueAtTime(0.0001, now + index * 0.12);
    gain.gain.exponentialRampToValueAtTime(0.05, now + index * 0.12 + 0.02);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + index * 0.12 + 0.28);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now + index * 0.12);
    osc.stop(now + index * 0.12 + 0.3);
  });
  window.setTimeout(() => void ctx.close(), 900);
}

export default function ChristmasExperience() {
  const config = christmasAnimationConfig;
  const trailRef = useRef<MagicParticleTrailHandle>(null);
  const formationRef = useRef<HTMLDivElement>(null);
  const rafRef = useRef(0);
  const timerRef = useRef<number>(0);
  const flyingRef = useRef(false);
  const hiddenRef = useRef(false);
  const soundOnRef = useRef(false);

  const [mounted, setMounted] = useState(false);
  const [active, setActive] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);
  const [mobile, setMobile] = useState(false);
  const [lowPower, setLowPower] = useState(false);
  const [flyby, setFlyby] = useState<Flyby | null>(null);
  const [waving, setWaving] = useState(false);
  const [hoverMessage, setHoverMessage] = useState<string | null>(null);
  const [popupOpen, setPopupOpen] = useState(false);
  const [droppedGift, setDroppedGift] = useState<{ x: number; y: number } | null>(null);
  const [soundOn, setSoundOn] = useState(config.soundEnabled);

  const density = useMemo(() => {
    const base = mobile || lowPower ? config.particleDensity.mobile : config.particleDensity.desktop;
    return base;
  }, [config.particleDensity.desktop, config.particleDensity.mobile, lowPower, mobile]);

  const flakes = useMemo(() => {
    if (!active) return [];
    if (reducedMotion) return createFlakes(mobile ? 10 : 16);
    return createFlakes(mobile ? 24 : 42);
  }, [active, mobile, reducedMotion]);

  const clearTimer = () => {
    if (timerRef.current) {
      window.clearTimeout(timerRef.current);
      timerRef.current = 0;
    }
  };

  const schedule = useCallback((delay: number) => {
    clearTimer();
    timerRef.current = window.setTimeout(() => {
      if (hiddenRef.current || flyingRef.current) {
        schedule(1000);
        return;
      }
      const reverse = Math.random() < config.reverseChance;
      const top = 16 + Math.random() * 18;
      setFlyby({
        reverse,
        top,
        showGreeting: Math.random() < config.greetingChance,
        dropGift: Math.random() < config.dropGiftChance,
      });
    }, delay);
  }, [config.dropGiftChance, config.greetingChance, config.reverseChance]);

  useEffect(() => {
    setMounted(true);
    const motionMq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const mobileMq = window.matchMedia("(max-width: 768px)");
    const sync = () => {
      setReducedMotion(motionMq.matches);
      setMobile(mobileMq.matches);
      setLowPower((navigator.hardwareConcurrency || 8) <= 4);
      setActive(isChristmasExperienceActive(new Date(), config));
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
  }, [config]);

  useEffect(() => {
    const onVisibility = () => {
      hiddenRef.current = document.hidden;
    };
    document.addEventListener("visibilitychange", onVisibility);
    return () => document.removeEventListener("visibilitychange", onVisibility);
  }, []);

  useEffect(() => {
    if (!mounted || !active || reducedMotion) return;
    schedule(config.initialDelayMs);
    return () => {
      clearTimer();
      window.cancelAnimationFrame(rafRef.current);
    };
  }, [active, config.initialDelayMs, mounted, reducedMotion, schedule]);

  useEffect(() => {
    if (!flyby || reducedMotion) return;

    const node = formationRef.current;
    if (!node) return;

    flyingRef.current = true;
    const width = formationWidth();
    const startX = flyby.reverse ? window.innerWidth + 24 : -width - 24;
    const endX = flyby.reverse ? -width - 24 : window.innerWidth + 24;
    const start = performance.now();
    let pausedAt = 0;
    let pausedFor = 0;
    let dropSpawned = false;

    if (soundOnRef.current) playBell();

    const tick = (now: number) => {
      if (document.hidden) {
        if (!pausedAt) pausedAt = now;
        rafRef.current = window.requestAnimationFrame(tick);
        return;
      }
      if (pausedAt) {
        pausedFor += now - pausedAt;
        pausedAt = 0;
      }

      const t = Math.min(1, (now - start - pausedFor) / config.flightDurationMs);
      const eased = t < 0.5 ? 2 * t * t : 1 - ((-2 * t + 2) ** 2) / 2;
      const x = startX + (endX - startX) * eased;
      const curve = Math.sin(t * Math.PI) * 28;
      const y = curve;
      node.style.transform = `translate3d(${x}px, ${y}px, 0)`;

      const rect = node.getBoundingClientRect();
      const emitterX = flyby.reverse ? rect.right - 18 : rect.left + 18;
      trailRef.current?.setEmitter(emitterX, rect.top + rect.height * 0.55, t < 1);

      if (flyby.dropGift && !dropSpawned && t > 0.48) {
        dropSpawned = true;
        setDroppedGift({
          x: Math.min(window.innerWidth - 72, Math.max(24, rect.left + rect.width * 0.35)),
          y: rect.top + rect.height * 0.7,
        });
      }

      if (t < 1) {
        rafRef.current = window.requestAnimationFrame(tick);
        return;
      }

      trailRef.current?.setEmitter(0, 0, false);
      if (flyby.showGreeting) trailRef.current?.spellGreeting();
      flyingRef.current = false;
      setFlyby(null);
      setWaving(false);
      setHoverMessage(null);
      schedule(config.repeatIntervalMs);
    };

    rafRef.current = window.requestAnimationFrame(tick);
    const trail = trailRef.current;
    return () => {
      window.cancelAnimationFrame(rafRef.current);
      flyingRef.current = false;
      trail?.setEmitter(0, 0, false);
    };
  }, [config.flightDurationMs, config.repeatIntervalMs, flyby, reducedMotion, schedule]);

  useEffect(() => {
    soundOnRef.current = soundOn;
  }, [soundOn]);

  if (!mounted || !active) return null;

  return (
    <div className="xmas-overlay">
      {flakes.map((flake) => (
        <span
          key={flake.id}
          className={`xmas-flake${reducedMotion ? " xmas-flake-static" : ""}`}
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

      {!reducedMotion ? (
        <MagicParticleTrail ref={trailRef} density={density} reducedMotion={reducedMotion} />
      ) : null}

      {!reducedMotion && flyby ? (
        <div
          ref={formationRef}
          className={`xmas-flight${flyby.reverse ? " is-reverse" : ""}`}
          style={{ top: `${flyby.top}vh`, width: formationWidth() }}
        >
          <SantaSleigh
            waving={waving}
            flying
            onSantaHover={(hovering) => {
              setWaving(hovering);
              setHoverMessage(hovering ? "Ho Ho Ho! Merry Christmas!" : null);
            }}
            onSantaClick={() => {
              const rect = formationRef.current?.getBoundingClientRect();
              if (rect) {
                trailRef.current?.burst(rect.left + rect.width * 0.72, rect.top + rect.height * 0.4);
              }
              setWaving(true);
              if (soundOnRef.current) playBell();
            }}
          />
          <ChristmasGreeting
            hoverMessage={hoverMessage}
            popupOpen={false}
            onClosePopup={() => undefined}
          />
        </div>
      ) : null}

      {!reducedMotion && droppedGift ? (
        <div className="xmas-dropped-gift" style={{ left: droppedGift.x, top: droppedGift.y }}>
          <GiftBox
            interactive
            bouncing
            onClick={() => {
              setPopupOpen(true);
              setDroppedGift(null);
            }}
          />
        </div>
      ) : null}

      {!reducedMotion ? (
        <ChristmasGreeting
          hoverMessage={null}
          popupOpen={popupOpen}
          onClosePopup={() => setPopupOpen(false)}
        />
      ) : null}

      {!reducedMotion ? (
        <button
          type="button"
          className="xmas-sound-toggle"
          onClick={() => setSoundOn((value) => !value)}
        >
          {soundOn ? "Sleigh bells on" : "Enable sleigh bells"}
        </button>
      ) : null}
    </div>
  );
}
