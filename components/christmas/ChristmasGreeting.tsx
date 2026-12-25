"use client";

type ChristmasGreetingProps = {
  hoverMessage: string | null;
  popupOpen: boolean;
  onClosePopup: () => void;
};

export default function ChristmasGreeting({
  hoverMessage,
  popupOpen,
  onClosePopup,
}: ChristmasGreetingProps) {
  return (
    <>
      {hoverMessage ? (
        <div className="xmas-hover-note" role="status">
          {hoverMessage}
        </div>
      ) : null}

      {popupOpen ? (
        <div className="xmas-popup" role="dialog" aria-modal="true" aria-labelledby="xmas-popup-title">
          <p id="xmas-popup-title">Merry Christmas!</p>
          <p>A little festive greeting from Santa&apos;s sleigh. Wishing you a warm and bright holiday.</p>
          <button type="button" onClick={onClosePopup}>
            Close
          </button>
        </div>
      ) : null}
    </>
  );
}
