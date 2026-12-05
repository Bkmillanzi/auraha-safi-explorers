"use client";
import Link from "next/link";
import { asset } from "@/lib/basePath";
import { ROUTES } from "@/lib/features";
import content from "@/content/tanzania.json";
import type { Highlight } from "@/content/types";

const HIGHLIGHTS = content.highlights as Highlight[];

export default function TanzaniaAwaitsSection() {
  return (
    <section className="wtp-section wtp-section--surface" id="about-tanzania">
      <div className="wtp-section-inner">
        <div className="wtp-split">
          {/* Overlapping image pair, as on the reference about block */}
          <div className="relative">
            <div
              className="overflow-hidden"
              style={{ borderRadius: 8, border: "1px solid var(--wtp-line)" }}
            >
              <img
                src={asset(content.mainImage)}
                alt={content.mainImageAlt}
                className="w-full object-cover"
                style={{ height: 480 }}
                loading="lazy"
              />
            </div>
            <div
              className="absolute hidden sm:block overflow-hidden"
              style={{
                right: -18,
                bottom: -34,
                width: 232,
                height: 232,
                borderRadius: 8,
                border: "6px solid var(--wtp-surface)",
                boxShadow: "0 14px 28px rgba(84,32,6,.16)",
              }}
            >
              <img
                src={asset(content.insetImage)}
                alt={content.insetImageAlt}
                className="w-full h-full object-cover"
                loading="lazy"
              />
            </div>
            <span
              className="absolute"
              style={{
                left: 0,
                bottom: -18,
                padding: "9px 16px",
                background: "var(--wtp-secondary)",
                color: "var(--wtp-primary)",
                fontFamily: "var(--font-heading)",
                fontSize: 9,
                fontWeight: 800,
                letterSpacing: "1.8px",
                textTransform: "uppercase",
              }}
            >
              {content.regionBadge}
            </span>
          </div>

          {/* Copy */}
          <div className="wtp-split-copy">
            <p className="wtp-kicker">{content.kicker}</p>
            <h2 className="wtp-heading">{content.title}</h2>
            <div className="wtp-rule" />

            {content.paragraphs.map(para => (
              <p className="wtp-prose" key={para.slice(0, 32)}>
                {para}
              </p>
            ))}

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-6 mt-8">
              {HIGHLIGHTS.map(item => (
                <div key={item.title} className="flex gap-3">
                  <span
                    className="shrink-0"
                    style={{ width: 2, background: "var(--wtp-secondary)", marginTop: 3, marginBottom: 3 }}
                  />
                  <div>
                    <h3
                      style={{
                        margin: 0,
                        color: "var(--wtp-primary)",
                        fontFamily: "var(--font-heading)",
                        fontSize: 11.5,
                        fontWeight: 800,
                        letterSpacing: "1.2px",
                        textTransform: "uppercase",
                      }}
                    >
                      {item.title}
                    </h3>
                    <p
                      style={{
                        margin: "7px 0 0",
                        color: "var(--wtp-text)",
                        fontFamily: "var(--font-heading)",
                        fontSize: 11.5,
                        lineHeight: 1.75,
                      }}
                    >
                      {item.text}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-9">
              <Link href={ROUTES.packages} className="wtp-btn wtp-btn--lg">
                {content.ctaLabel}
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.7} aria-hidden="true">
                  <path d="M5 12h14M13 6l6 6-6 6" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
