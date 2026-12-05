"use client";
import { useState, useEffect, useRef, useCallback } from "react";
import { asset } from "@/lib/basePath";
import SectionHeading from "@/components/SectionHeading";
import SectionMore from "@/components/SectionMore";
import { inquiryLink } from "@/lib/features";
import content from "@/content/packages.json";
import type { Package } from "@/content/types";

const items = content.items as Package[];

/** One-paragraph card summaries, in the clipped three-line style of the design. */
const SUMMARIES: Record<number, string> = {
  1: "Track the migration herds across the Seronera plains, then descend 600 m onto the Ngorongoro crater floor in search of black rhino.",
  2: "Five days of Big Five game drives on the northern circuit, followed by a bush flight to Zanzibar for Stone Town, spice farms and the reef.",
  3: "The scenic Lemosho approach, with a gradual acclimatisation profile, the Barranco Wall scramble and a sunrise arrival on Uhuru Peak.",
  4: "A compact northern loop through Tarangire's baobab country, the groundwater forests of Lake Manyara and a full day in the crater.",
  5: "Boat safaris on the Rufiji, a ranger-led walk on foot and wild dog country in Africa's largest protected wilderness, far from the crowds.",
  6: "A short wilderness escape built for tight schedules: two premier parks, two nights and dense wildlife from the first morning onward.",
};

const CATEGORIES = ["All packages", "Northern Circuit", "Bush & Beach", "Mountain Treks", "Southern Circuit"] as const;

const ArrowOut = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.7} aria-hidden="true">
    <path d="M5 19 19 5M5 5h14v14" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

export default function PackagesSection({ moreHref, moreLabel, hideHeading }: Readonly<{ moreHref?: string; moreLabel?: string; hideHeading?: boolean }>) {
  const [selectedCategory, setSelectedCategory] = useState<string>("All packages");
  const [activePackage, setActivePackage] = useState<Package | null>(null);
  const [page, setPage] = useState(0);
  const viewportRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!activePackage) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setActivePackage(null);
    };

    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = originalOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [activePackage]);

  const filtered = selectedCategory === "All packages"
    ? items
    : items.filter(p => p.category === selectedCategory);

  // The carousel scrolls one card at a time, like the reference slider.
  const scrollToCard = useCallback((index: number) => {
    const viewport = viewportRef.current;
    if (!viewport) return;
    const card = viewport.querySelectorAll<HTMLElement>("[data-card]")[index];
    if (card) {
      viewport.scrollTo({ left: card.offsetLeft - viewport.offsetLeft, behavior: "smooth" });
    }
    setPage(index);
  }, []);

  // Switching filter rewinds the carousel. Done here rather than in an effect
  // so it is one render, not a render followed by a correcting one.
  const chooseCategory = (cat: string) => {
    setSelectedCategory(cat);
    setPage(0);
    viewportRef.current?.scrollTo({ left: 0 });
  };

  return (
    <section className="wtp-section" id="packages">
      <div className="wtp-section-inner">
        {!hideHeading && (
          <SectionHeading
            kicker={content.kicker}
            title={content.title}
            lede={content.lede}
          />
        )}

        <div className="wtp-chips">
          {CATEGORIES.map(cat => (
            <button
              key={cat}
              type="button"
              onClick={() => chooseCategory(cat)}
              className={`wtp-chip${selectedCategory === cat ? " is-active" : ""}`}
            >
              {cat}
            </button>
          ))}
        </div>

        <div className="wtp-carousel">
          <button
            type="button"
            className="wtp-arrow wtp-arrow--prev"
            onClick={() => scrollToCard(Math.max(0, page - 1))}
            disabled={page === 0}
            aria-label="Previous package"
          >
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.7}>
              <path d="M15 5l-7 7 7 7" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </button>

          <div className="wtp-carousel-viewport" ref={viewportRef}>
            <div className="wtp-carousel-track" data-total={filtered.length}>
              {filtered.map(pkg => (
                <article key={pkg.id} className="wtp-card" data-card>
                  <div className="wtp-card-meta">
                    <div className="wtp-card-place">
                      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.7} aria-hidden="true">
                        <path d="M12 21s7-5.6 7-11a7 7 0 1 0-14 0c0 5.4 7 11 7 11Z" strokeLinejoin="round" />
                        <circle cx="12" cy="10" r="2.5" />
                      </svg>
                      <span>{pkg.category}</span>
                    </div>
                    <div className="wtp-card-duration">
                      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.7} aria-hidden="true">
                        <circle cx="12" cy="12" r="9" />
                        <path d="M12 7v5l3 2" strokeLinecap="round" strokeLinejoin="round" />
                      </svg>
                      <span>{pkg.duration}</span>
                    </div>
                  </div>

                  <div className="wtp-card-photo">
                    <img src={asset(pkg.image)} alt={pkg.name} loading="lazy" />
                    <div className="wtp-card-shade" />
                    <span className="wtp-card-badge">{pkg.badge}</span>
                    <h3>{pkg.name}</h3>
                  </div>

                  <div className="wtp-card-body">
                    <div className="wtp-card-row">
                      <p className="wtp-card-caption">Starting from</p>
                      <p className="wtp-card-price">
                        From USD {pkg.price.toLocaleString()} <small>per person</small>
                      </p>
                    </div>

                    <p className="wtp-card-text">{SUMMARIES[pkg.id]}</p>

                    <div className="wtp-card-route">
                      <p className="wtp-card-caption">Journey highlights</p>
                      <p className="wtp-card-route-list">
                        {pkg.route.split("→").map((leg, i) => (
                          <span key={leg}>
                            {i > 0 && <span style={{ margin: "0 .35rem", color: "var(--wtp-earth)" }}>·</span>}
                            {leg.trim()}
                          </span>
                        ))}
                      </p>
                    </div>
                  </div>

                  <button type="button" className="wtp-card-foot" onClick={() => setActivePackage(pkg)}>
                    <span>View full itinerary</span>
                    <ArrowOut />
                  </button>
                </article>
              ))}
            </div>
          </div>

          <button
            type="button"
            className="wtp-arrow wtp-arrow--next"
            onClick={() => scrollToCard(Math.min(filtered.length - 1, page + 1))}
            disabled={page >= filtered.length - 1}
            aria-label="Next package"
          >
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.7}>
              <path d="m9 5 7 7-7 7" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </button>

          <div className="wtp-dots">
            {filtered.map((pkg, i) => (
              <button
                key={pkg.id}
                type="button"
                className={`wtp-dot${page === i ? " is-active" : ""}`}
                onClick={() => scrollToCard(i)}
                aria-label={`Show package ${i + 1}`}
              />
            ))}
          </div>
        </div>

        <div className="wtp-action">
          <a {...inquiryLink("a tailor-made itinerary")} className="wtp-btn wtp-btn--lg">
            Plan a tailor-made journey
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.7} aria-hidden="true">
              <path d="M5 12h14M13 6l6 6-6 6" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </a>
        </div>

        <SectionMore href={moreHref} label={moreLabel} />

        {/* Day-by-day itinerary dialog */}
        {activePackage && (
          <div
            className="fixed inset-0 z-[100] flex items-center justify-center p-3 sm:p-6"
            style={{ background: "rgba(48, 40, 32, 0.55)", backdropFilter: "blur(4px)" }}
            onClick={() => setActivePackage(null)}
            role="dialog"
            aria-modal="true"
            aria-labelledby="itinerary-modal-title"
          >
            <div
              onClick={e => e.stopPropagation()}
              className="w-full max-w-2xl max-h-[90vh] flex flex-col overflow-hidden"
              style={{
                background: "var(--wtp-surface)",
                border: "1px solid var(--wtp-line)",
                borderRadius: 8,
                boxShadow: "0 24px 60px rgba(84,32,6,.28)",
              }}
            >
              <div
                className="flex items-start justify-between gap-4 shrink-0"
                style={{ padding: "22px 24px", borderBottom: "1px solid var(--wtp-line)", background: "var(--wtp-bg)" }}
              >
                <div>
                  <p className="wtp-card-caption">
                    {activePackage.category} · {activePackage.duration}
                  </p>
                  <h3
                    id="itinerary-modal-title"
                    style={{
                      margin: "9px 0 0",
                      color: "var(--wtp-primary)",
                      fontFamily: "var(--font-heading)",
                      fontSize: 16,
                      fontWeight: 800,
                      lineHeight: 1.4,
                      letterSpacing: "0.8px",
                      textTransform: "uppercase",
                    }}
                  >
                    {activePackage.name}
                  </h3>
                  <p className="wtp-card-route-list" style={{ minHeight: 0 }}>{activePackage.route}</p>
                </div>
                <button
                  type="button"
                  onClick={() => setActivePackage(null)}
                  aria-label="Close itinerary"
                  className="grid place-items-center shrink-0 cursor-pointer"
                  style={{
                    width: 36,
                    height: 36,
                    border: "1px solid var(--wtp-line)",
                    borderRadius: "50%",
                    background: "#fff",
                    color: "var(--wtp-primary)",
                  }}
                >
                  <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                  </svg>
                </button>
              </div>

              <div className="overflow-y-auto flex-1" style={{ padding: "24px" }}>
                <p className="wtp-card-caption">What is included</p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-2.5 mt-3 mb-8">
                  {activePackage.includes.map(inc => (
                    <div key={inc} className="flex items-start gap-2.5">
                      <svg
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth={2}
                        style={{ width: 14, height: 14, flex: "0 0 14px", marginTop: 4, color: "var(--wtp-secondary)" }}
                      >
                        <path d="m5 13 4 4L19 7" strokeLinecap="round" strokeLinejoin="round" />
                      </svg>
                      <span
                        style={{
                          color: "var(--wtp-text)",
                          fontFamily: "var(--font-heading)",
                          fontSize: 11.5,
                          lineHeight: 1.7,
                        }}
                      >
                        {inc}
                      </span>
                    </div>
                  ))}
                </div>

                <p className="wtp-card-caption">Day by day</p>
                <div className="mt-4">
                  {activePackage.itinerary.map((day, idx) => {
                    const isLast = idx === activePackage.itinerary.length - 1;
                    return (
                      <div key={day.day} className="flex gap-4">
                        <div className="flex flex-col items-center">
                          <span
                            className="grid place-items-center shrink-0"
                            style={{
                              width: 30,
                              height: 30,
                              background: "var(--wtp-primary)",
                              color: "#fff",
                              fontFamily: "var(--font-heading)",
                              fontSize: 10,
                              fontWeight: 800,
                            }}
                          >
                            {String(day.day).padStart(2, "0")}
                          </span>
                          {!isLast && <span style={{ width: 1, flex: 1, background: "var(--wtp-line-strong)", margin: "6px 0" }} />}
                        </div>
                        <div style={{ paddingBottom: isLast ? 0 : 22 }}>
                          <h5
                            style={{
                              margin: 0,
                              color: "var(--wtp-primary)",
                              fontFamily: "var(--font-heading)",
                              fontSize: 12,
                              fontWeight: 800,
                              letterSpacing: "0.6px",
                              textTransform: "uppercase",
                              lineHeight: 1.5,
                            }}
                          >
                            {day.title}
                          </h5>
                          <p
                            style={{
                              margin: "7px 0 0",
                              color: "var(--wtp-text)",
                              fontFamily: "var(--font-heading)",
                              fontSize: 11.5,
                              lineHeight: 1.85,
                            }}
                          >
                            {day.desc}
                          </p>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>

              <div
                className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3 shrink-0"
                style={{ padding: "18px 24px", borderTop: "1px solid var(--wtp-line)", background: "var(--wtp-bg)" }}
              >
                <div>
                  <p className="wtp-card-caption">Starting from</p>
                  <p className="wtp-card-price">
                    From USD {activePackage.price.toLocaleString()} <small>per person</small>
                  </p>
                </div>
                <div className="flex gap-2.5">
                  <button type="button" onClick={() => setActivePackage(null)} className="wtp-btn wtp-btn--ghost">
                    Close
                  </button>
                  <a
                    {...inquiryLink(`the ${activePackage.name} package`)}
                    onClick={() => {
                      inquiryLink(`the ${activePackage.name} package`).onClick?.();
                      setActivePackage(null);
                    }}
                    className="wtp-btn"
                  >
                    Enquire about this trip
                  </a>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
