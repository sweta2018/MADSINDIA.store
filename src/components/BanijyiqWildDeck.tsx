"use client";

import React, { useEffect, useState } from "react";

const screens = [
  {
    src: "/images/b-s2.jpeg",
    title: "Bill In Seconds",
    desc: "Tap items, take cash, UPI or card, and print receipts fast.",
  },
  {
    src: "/images/b-s3.jpeg",
    title: "Your Day At A Glance",
    desc: "Live net sales, average bill, hourly volume, and top items.",
  },
  {
    src: "/images/b-s4.jpeg",
    title: "Reports That Make Sense",
    desc: "Breakdowns by hour, item, category, payment method, and GST.",
  },
  {
    src: "/images/b-s5.jpeg",
    title: "Attendance Made Easy",
    desc: "Staff clock in and out securely using their personal PIN.",
  },
  {
    src: "/images/b-s6.jpeg",
    title: "Your Whole Team",
    desc: "Manage employee roles, page access, records, and salaries.",
  },
  {
    src: "/images/b-s7.jpeg",
    title: "Menu In Your Hands",
    desc: "Items, sizes, add-ons, and one-tap sold-out toggles.",
  },
  {
    src: "/images/b-s8.jpeg",
    title: "Every Shift Signs In",
    desc: "Each team member signs in with their own PIN and permissions.",
  },
  {
    src: "/images/b-s9.jpeg",
    title: "Works Without Internet",
    desc: "Saved on the tablet first, encrypted, and synced automatically later.",
  },
];

function getCardStyle(offset: number): React.CSSProperties {
  if (offset === 0) {
    return {
      transform: "translateX(0%) scale(1) rotate(0deg)",
      opacity: 1,
      zIndex: 10,
    };
  }
  if (offset === 1) {
    return {
      transform: "translateX(22%) scale(0.91) rotate(3.5deg)",
      opacity: 0.78,
      zIndex: 9,
    };
  }
  if (offset === 2) {
    return {
      transform: "translateX(44%) scale(0.82) rotate(7deg)",
      opacity: 0.44,
      zIndex: 8,
    };
  }
  if (offset === 3) {
    return {
      transform: "translateX(66%) scale(0.73) rotate(10.5deg)",
      opacity: 0.16,
      zIndex: 7,
    };
  }
  return {
    transform: "translateX(-14%) scale(0.86) rotate(-4deg)",
    opacity: 0,
    zIndex: 1,
    pointerEvents: "none",
  };
}

export function BanijyiqWildDeck() {
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused) return;
    const timer = setInterval(() => {
      setActive((prev) => (prev + 1) % screens.length);
    }, 4200);
    return () => clearInterval(timer);
  }, [paused]);

  const prev = () =>
    setActive((i) => (i - 1 + screens.length) % screens.length);
  const next = () => setActive((i) => (i + 1) % screens.length);

  const current = screens[active];

  return (
    <section
      id="banijyiq-screens"
      className="wild-section"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      <div className="wild-glow" aria-hidden="true" />
      <div className="container">
        <div className="wild-grid">
          <div className="wild-copy">
            <div className="wild-pill">
              <img
                src="/images/banijiq-logo.jpeg"
                alt=""
                width={18}
                height={18}
              />
              <span>POS · Staff · Reports · Offline Sync</span>
            </div>

            <h2>
              See Banijyiq <em>in action.</em>
            </h2>

            <p className="wild-subtitle">
              Swipe through all 8 screens — from 3-second billing and live
              hourly analytics to staff PIN attendance and offline-first sync.
            </p>

            <div className="wild-stat">
              <div className="wild-stat-num">
                <span className="wild-stat-dot" aria-hidden="true" />
                <span>
                  0{active + 1} / 0{screens.length}
                </span>
              </div>
              <div className="wild-stat-title">{current.title}</div>
              <div className="wild-stat-desc">{current.desc}</div>
            </div>
          </div>

          <div className="wild-deck-col">
            <div className="wild-deck">
              {screens.map((screen, i) => {
                const offset =
                  (i - active + screens.length) % screens.length;
                const isFront = offset === 0;
                return (
                  <button
                    key={screen.src}
                    type="button"
                    onClick={() => (isFront ? next() : setActive(i))}
                    className={`wild-card ${isFront ? "is-front" : ""}`}
                    style={getCardStyle(offset)}
                    aria-label={`${screen.title} (${i + 1} of ${screens.length})`}
                  >
                    <img
                      src={screen.src}
                      alt={`${screen.title} — ${screen.desc}`}
                      width={1280}
                      height={720}
                    />
                    <div className="wild-card-overlay">
                      <span className="wild-card-chip">
                        Screen 0{i + 1} · Banijyiq
                      </span>
                      <strong>{screen.title}</strong>
                      <p>{screen.desc}</p>
                    </div>
                  </button>
                );
              })}
            </div>

            <div className="wild-controls" aria-label="Banijyiq screen slider controls">
              <button
                type="button"
                className="wild-nav-btn"
                onClick={prev}
                aria-label="Previous Banijyiq screen"
              >
                ‹
              </button>

              <div className="wild-dots" role="tablist">
                {screens.map((screen, i) => (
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
                aria-label="Next Banijyiq screen"
              >
                ›
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
