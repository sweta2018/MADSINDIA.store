"use client";

import React, { useEffect, useState } from "react";

const viperScreens = [
  {
    src: "/images/screen2.jpeg",
    tag: "Retro Console",
    title: "Snake, Remixed",
    desc: "Classic handheld D-pad controls on modern screens.",
  },
  {
    src: "/images/screen3.jpeg",
    tag: "High Scores",
    title: "Eat. Grow. Win!",
    desc: "Unlock medals and chase your longest run.",
  },
  {
    src: "/images/screen4.jpeg",
    tag: "8 Modes",
    title: "8 Ways to Play",
    desc: "Classic, Stage, Time, Maze, Portal, Poison, Darkness & Bomb Miner.",
  },
  {
    src: "/images/screen5.jpeg",
    tag: "Themes",
    title: "Seasonal Packs",
    desc: "Festive visual skins for special occasions.",
  },
  {
    src: "/images/screen6.jpeg",
    tag: "Stealth Unlock",
    title: "Your Secret Key",
    desc: "A custom 4-arrow D-pad combo opens your private chat.",
  },
  {
    src: "/images/screen7.jpeg",
    tag: "Instants",
    title: "Snap & Share",
    desc: "Quick photo instants and reactions for buddies.",
  },
  {
    src: "/images/screen8.jpeg",
    tag: "Encrypted",
    title: "Chat in Secret",
    desc: "End-to-end encrypted messaging with the Signal Protocol.",
  },
  {
    src: "/images/screen9.jpeg",
    tag: "Vault Lock",
    title: "Locked Tight",
    desc: "Fingerprint, PIN, idle lock, and Panic Shake protection.",
  },
];

function getVerticalCardStyle(offset: number): React.CSSProperties {
  if (offset === 0) {
    return {
      transform: "translateX(0%) scale(1) rotate(0deg)",
      opacity: 1,
      zIndex: 10,
    };
  }
  if (offset === 1) {
    return {
      transform: "translateX(30%) scale(0.91) rotate(4deg)",
      opacity: 0.78,
      zIndex: 9,
    };
  }
  if (offset === 2) {
    return {
      transform: "translateX(60%) scale(0.82) rotate(8deg)",
      opacity: 0.44,
      zIndex: 8,
    };
  }
  if (offset === 3) {
    return {
      transform: "translateX(90%) scale(0.73) rotate(12deg)",
      opacity: 0.16,
      zIndex: 7,
    };
  }
  return {
    transform: "translateX(-18%) scale(0.86) rotate(-4deg)",
    opacity: 0,
    zIndex: 1,
    pointerEvents: "none",
  };
}

export function ViperByteWildDeck() {
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused) return;
    const timer = setInterval(() => {
      setActive((prev) => (prev + 1) % viperScreens.length);
    }, 4200);
    return () => clearInterval(timer);
  }, [paused]);

  const prev = () =>
    setActive((i) => (i - 1 + viperScreens.length) % viperScreens.length);
  const next = () => setActive((i) => (i + 1) % viperScreens.length);

  const current = viperScreens[active];

  return (
    <section
      id="screens"
      className="wild-section"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      <div className="wild-glow cyan" aria-hidden="true" />
      <div className="container">
        <div className="wild-grid alt">
          <div className="wild-deck-col">
            <div className="wild-deck vertical">
              {viperScreens.map((screen, i) => {
                const offset =
                  (i - active + viperScreens.length) % viperScreens.length;
                const isFront = offset === 0;
                return (
                  <button
                    key={screen.src}
                    type="button"
                    onClick={() => (isFront ? next() : setActive(i))}
                    className={`wild-card vertical ${isFront ? "is-front" : ""}`}
                    style={getVerticalCardStyle(offset)}
                    aria-label={`${screen.title} (${i + 1} of ${viperScreens.length})`}
                  >
                    <img
                      src={screen.src}
                      alt={`${screen.title} — ${screen.desc}`}
                      width={450}
                      height={800}
                    />
                    <div className="wild-card-overlay">
                      <span className="wild-card-chip">{screen.tag}</span>
                      <strong>{screen.title}</strong>
                      <p>{screen.desc}</p>
                    </div>
                  </button>
                );
              })}
            </div>

            <div className="wild-controls" aria-label="Viper Byte screen slider controls">
              <button
                type="button"
                className="wild-nav-btn"
                onClick={prev}
                aria-label="Previous Viper Byte screen"
              >
                ‹
              </button>

              <div className="wild-dots" role="tablist">
                {viperScreens.map((screen, i) => (
                  <button
                    key={screen.src}
                    type="button"
                    role="tab"
                    aria-selected={i === active}
                    aria-label={`Go to ${screen.title}`}
                    className={`wild-dot ${i === active ? "active" : ""}`}
                    onClick={() => setActive(i)}
                  />
                ))}
              </div>

              <button
                type="button"
                className="wild-nav-btn"
                onClick={next}
                aria-label="Next Viper Byte screen"
              >
                ›
              </button>
            </div>
          </div>

          <div className="wild-copy">
            <div className="wild-pill">
              <img
                src="/images/viper-byte-icon.jpeg"
                alt=""
                width={18}
                height={18}
              />
              <span>8 Arcade Modes · Signal E2EE · Panic Shake</span>
            </div>

            <h2>
              Inside <em>Viper Byte.</em>
            </h2>

            <p className="wild-subtitle">
              Every mode, seasonal pack, secret D-pad key, and encrypted chat
              screen designed for speed and privacy.
            </p>

            <div className="wild-stat">
              <div className="wild-stat-num">
                <span className="wild-stat-dot" aria-hidden="true" />
                <span>
                  0{active + 1} / 0{viperScreens.length}
                </span>
              </div>
              <div className="wild-stat-title">
                {current.tag} — {current.title}
              </div>
              <div className="wild-stat-desc">{current.desc}</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
