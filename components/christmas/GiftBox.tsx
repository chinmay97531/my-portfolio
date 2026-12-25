"use client";

type GiftBoxProps = {
  className?: string;
  bouncing?: boolean;
  interactive?: boolean;
  label?: string;
  onClick?: () => void;
};

export default function GiftBox({
  className = "",
  bouncing = false,
  interactive = false,
  label = "Open Christmas gift",
  onClick,
}: GiftBoxProps) {
  const image = (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src="/christmas/gift.webp"
      alt=""
      draggable={false}
      className={`xmas-gift-art${bouncing ? " xmas-gift-bounce" : ""}`}
    />
  );

  if (!interactive) {
    return <div className={`xmas-gift ${className}`}>{image}</div>;
  }

  return (
    <button
      type="button"
      className={`xmas-gift xmas-gift-interactive ${className}`}
      aria-label={label}
      onClick={onClick}
    >
      {image}
    </button>
  );
}
