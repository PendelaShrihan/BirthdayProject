import { useEffect, useState } from "react";
import InfiniteMenu from "./InfiniteMenu";
import { PHOTOS } from "../data/photos";

export default function MemoriesScreen({ active, onOpenPhoto, onContinue, onBack }) {
  const [isMobile, setIsMobile] = useState(() =>
    typeof window !== "undefined" ? window.matchMedia("(max-width: 767px)").matches : false
  );
  const [hintHidden, setHintHidden] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(max-width: 767px)");
    const update = () => setIsMobile(mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);

  useEffect(() => {
    if (active) setHintHidden(false);
  }, [active]);

  return (
    <section
      id="screen-memories"
      className={`screen memories-sphere-screen${active ? " is-active" : ""}`}
      aria-label="Birthday photo memories sphere"
      hidden={!active}
    >
      <div className="memories-corner-bar">
        <button
          id="memories-back-btn"
          type="button"
          className="pixel-btn pixel-btn-sm memories-corner-back"
          onClick={onBack}
        >
          ← BACK
        </button>

        <button
          id="memories-continue-btn"
          type="button"
          className="pixel-btn pixel-btn-sm memories-corner-continue"
          onClick={onContinue}
        >
          Continue ✨
        </button>
      </div>

      <p className={`memories-sphere-hint${hintHidden ? " is-hidden" : ""}`} aria-hidden="true">
        ✨ drag to spin · tap center photo ✨
      </p>

      <div
        className="memories-sphere-stage"
        onPointerDown={() => setHintHidden(true)}
        onTouchStart={() => setHintHidden(true)}
      >
        {active && (
          <InfiniteMenu
            key={isMobile ? "sphere-mobile" : "sphere-desktop"}
            items={PHOTOS}
            count={isMobile ? 60 : 120}
            tileSize={isMobile ? 0.56 : 0.63}
            roundness={0.2}
            zoom={isMobile ? 1.48 : 1.65}
            pullBack={1}
            autoplay={3}
            grayscale={false}
            dim={0.25}
            intro={true}
            showInfo={true}
            theme="light"
            accentColor="#c9346e"
            backgroundColor="transparent"
            onItemClick={onOpenPhoto}
          />
        )}
      </div>
    </section>
  );
}
