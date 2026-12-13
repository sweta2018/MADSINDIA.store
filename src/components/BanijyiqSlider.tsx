"use client";

import React, { useEffect, useState } from "react";

const slides = [
  {
    src: "/images/b-s1.jpeg",
    title: "Billing, Staff & Reports",
    alt: "Banijyiq — Billing, Staff and Reports for Cafes",
  },
  {
    src: "/images/b-s2.jpeg",
    title: "Bill In Seconds",
    alt: "Banijyiq — Tap items, take cash, UPI or card, print",
  },
  {
    src: "/images/b-s3.jpeg",
    title: "Your Day At A Glance",
    alt: "Banijyiq — Sales, bills and top items live dashboard",
  },
  {
    src: "/images/b-s4.jpeg",
    title: "Reports That Make Sense",
    alt: "Banijyiq — Reports by hour, item, category and payment",
  },
  {
    src: "/images/b-s5.jpeg",
    title: "Attendance Made Easy",
    alt: "Banijyiq — Staff clock in with their own PIN",
  },
  {
    src: "/images/b-s6.jpeg",
    title: "Your Whole Team",
    alt: "Banijyiq — Roles, page access, records and salaries",
  },
  {
    src: "/images/b-s7.jpeg",
    title: "Menu In Your Hands",
    alt: "Banijyiq — Items, sizes, add-ons and sold-out in one tap",
  },
  {
    src: "/images/b-s8.jpeg",
    title: "Every Shift Signs In",
    alt: "Banijyiq — Each person has their own PIN and access",
  },
  {
    src: "/images/b-s9.jpeg",
    title: "Works Without Internet",
    alt: "Banijyiq — Saved on tablet first, encrypted, uploaded later",
  },
];

export function BanijyiqSlider() {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused) return;
    const timer = setInterval(() => {
      setIndex((prev) => (prev + 1) % slides.length);
    }, 4000);
    return () => clearInterval(timer);
  }, [paused]);

  const goPrev = () =>
    setIndex((prev) => (prev - 1 + slides.length) % slides.length);
  const goNext = () => setIndex((prev) => (prev + 1) % slides.length);

  const current = slides[index];

  return (
    <div
      className="preview-frame slider-frame"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      <div className="frame-bar">
        <div className="frame-dots">
          <i />
          <i />
          <i />
        </div>
        <span>
          banijyiq · {index + 1} / {slides.length} — {current.title}
        </span>
      </div>

      <div className="slider-viewport">
        <div
          className="slider-track"
          style={{ transform: `translateX(-${index * 100}%)` }}
        >
          {slides.map((slide) => (
            <div key={slide.src} className="slider-slide">
              <img src={slide.src} alt={slide.alt} width={1280} height={720} />
            </div>
          ))}
        </div>

        <button
          type="button"
          className="slider-arrow prev"
          onClick={goPrev}
          aria-label="Previous BANIJYIQ screen"
        >
          ‹
        </button>
        <button
          type="button"
          className="slider-arrow next"
          onClick={goNext}
          aria-label="Next BANIJYIQ screen"
        >
          ›
        </button>
      </div>

      <div className="slider-footer">
        <div className="slider-dots" role="tablist" aria-label="BANIJYIQ screens">
          {slides.map((slide, i) => (
            <button
              key={slide.src}
              type="button"
              role="tab"
              aria-selected={i === index}
              aria-label={`View screen ${i + 1}: ${slide.title}`}
              className={`slider-dot ${i === index ? "active" : ""}`}
              onClick={() => setIndex(i)}
            />
          ))}
        </div>
      </div>
    </div>
  );
}
