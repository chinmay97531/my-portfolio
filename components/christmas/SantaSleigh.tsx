"use client";

import GiftBox from "./GiftBox";
import Reindeer from "./Reindeer";

type SantaSleighProps = {
  waving: boolean;
  flying: boolean;
  onSantaHover: (hovering: boolean) => void;
  onSantaClick: () => void;
};

const team = [
  { index: 0, pair: 2, isRudolph: false },
  { index: 1, pair: 2, isRudolph: false },
  { index: 2, pair: 1, isRudolph: false },
  { index: 3, pair: 1, isRudolph: false },
  { index: 4, pair: 0, isRudolph: true },
  { index: 5, pair: 0, isRudolph: false },
] as const;

export default function SantaSleigh({
  waving,
  flying,
  onSantaHover,
  onSantaClick,
}: SantaSleighProps) {
  return (
    <div className={`xmas-formation${flying ? " is-flying" : ""}${waving ? " is-waving" : ""}`}>
      <svg className="xmas-reins" viewBox="0 0 480 180" aria-hidden="true">
        <path className="xmas-rein xmas-rein-a" d="M292 92 C 250 78, 210 86, 168 98" />
        <path className="xmas-rein xmas-rein-b" d="M292 104 C 246 96, 198 108, 150 118" />
      </svg>

      <div className="xmas-team">
        {team.map((reindeer) => (
          <Reindeer
            key={reindeer.index}
            index={reindeer.index}
            pair={reindeer.pair}
            isRudolph={reindeer.isRudolph}
          />
        ))}
      </div>

      <div className="xmas-sleigh">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/christmas/sleigh.webp" alt="" draggable={false} className="xmas-sleigh-art" />
        <span className="xmas-sleigh-lights" aria-hidden="true" />
        <div className="xmas-sleigh-gifts">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/christmas/gifts.webp" alt="" draggable={false} />
          <GiftBox bouncing className="xmas-sleigh-gift-mini" />
        </div>
        <button
          type="button"
          className="xmas-santa"
          aria-label="Santa Claus"
          onMouseEnter={() => onSantaHover(true)}
          onMouseLeave={() => onSantaHover(false)}
          onFocus={() => onSantaHover(true)}
          onBlur={() => onSantaHover(false)}
          onClick={onSantaClick}
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/christmas/santa.webp" alt="" draggable={false} className="xmas-santa-body" />
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/christmas/santa-arm.webp" alt="" draggable={false} className="xmas-santa-arm" />
        </button>
      </div>
    </div>
  );
}
