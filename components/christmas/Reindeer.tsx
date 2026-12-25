"use client";

type ReindeerProps = {
  index: number;
  isRudolph?: boolean;
  pair: number;
};

export default function Reindeer({ index, isRudolph = false, pair }: ReindeerProps) {
  const frameA = isRudolph ? "/christmas/rudolph-a.webp" : "/christmas/reindeer-a.webp";
  const frameB = isRudolph ? "/christmas/rudolph-b.webp" : "/christmas/reindeer-b.webp";

  return (
    <div
      className={`xmas-reindeer${isRudolph ? " xmas-reindeer-rudolph" : ""}`}
      style={{
        ["--reindeer-index" as string]: index,
        ["--reindeer-pair" as string]: pair,
      }}
      aria-hidden="true"
    >
      <div className="xmas-reindeer-tail">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={frameA} alt="" draggable={false} />
      </div>
      <div className="xmas-reindeer-gallop">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img className="xmas-reindeer-frame-a" src={frameA} alt="" draggable={false} />
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img className="xmas-reindeer-frame-b" src={frameB} alt="" draggable={false} />
      </div>
      <div className="xmas-reindeer-head">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={frameA} alt="" draggable={false} />
      </div>
      {isRudolph ? <span className="xmas-rudolph-bloom" /> : null}
    </div>
  );
}
