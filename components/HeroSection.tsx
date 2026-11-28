"use client";
import { useState, useEffect } from "react";
import { asset } from "@/lib/basePath";
import { inquiryLink } from "@/lib/features";

const HERO_IMAGES = [
  { src: "/freepik__a-shirtless-male-hiker-standing-on-a-rocky-cliff-e__42742.png", alt: "Trekker on a ridge above the Tanzanian highlands" },
  { src: "/photos/game-drive-elephants.jpg", alt: "Guests watching an elephant family from the safari cruiser" },
  { src: "/photos/leopard-and-cub.jpg", alt: "A leopard and her cub crossing open grassland" },
];

export default function HeroSection() {
  const [active, setActive] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setActive(prev => (prev + 1) % HERO_IMAGES.length);
    }, 6500);
    return () => clearInterval(timer);
  }, []);

  return (
    <section className="wtp-hero" id="home">
      {HERO_IMAGES.map((img, i) => (
        <img
          key={img.src}
          src={asset(img.src)}
          alt={i === active ? img.alt : ""}
          className={`wtp-hero-image${i === active ? " is-active" : ""}`}
          loading={i === 0 ? "eager" : "lazy"}
          aria-hidden={i !== active}
        />
      ))}

      <div className="wtp-hero-veil" />
      <div className="wtp-hero-pattern" />

      <div className="wtp-hero-content">
        <div className="wtp-hero-copy">
          <p className="wtp-hero-eyebrow animate-fade-in-up">Arusha, Tanzania</p>

          <h1 className="wtp-hero-title animate-fade-in-up-delay-1">
            From open plains to
            <br />
            unforgettable summits.
          </h1>

          <p className="wtp-hero-description animate-fade-in-up-delay-2">
            Private safaris, Kilimanjaro climbs and Zanzibar escapes, planned day by day
            by a local team who know every trail and sunrise.
          </p>

          <a {...inquiryLink()} className="wtp-hero-cta animate-fade-in-up-delay-3">
            Plan your journey
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} aria-hidden="true">
              <path d="M5 12h14M13 6l6 6-6 6" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </a>
        </div>
      </div>

      <div className="wtp-hero-dots">
        {HERO_IMAGES.map((img, i) => (
          <button
            key={img.src}
            type="button"
            onClick={() => setActive(i)}
            aria-label={`Show slide ${i + 1}`}
            className={`wtp-hero-dot${i === active ? " is-active" : ""}`}
          />
        ))}
      </div>
    </section>
  );
}
