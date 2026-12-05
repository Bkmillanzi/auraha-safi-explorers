"use client";
import SectionHeading from "@/components/SectionHeading";
import { asset } from "@/lib/basePath";
import SectionMore from "@/components/SectionMore";
import { inquiryLink } from "@/lib/features";
import content from "@/content/styles.json";
import type { Style } from "@/content/types";

const items = content.items as Style[];

export default function SafariStylesSection({ moreHref, moreLabel, hideHeading }: Readonly<{ moreHref?: string; moreLabel?: string; hideHeading?: boolean }>) {
  return (
    <section className="wtp-section" id="safari-styles">
      <div className="wtp-section-inner">
        {!hideHeading && (
          <SectionHeading
            kicker={content.kicker}
            title={content.title}
            lede={content.lede}
          />
        )}

        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6 mt-9">
          {items.map(style => (
            <article key={style.title} className="wtp-card">
              <div className="wtp-card-meta">
                <div className="wtp-card-place">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.7} aria-hidden="true">
                    <path d="M12 21s7-5.6 7-11a7 7 0 1 0-14 0c0 5.4 7 11 7 11Z" strokeLinejoin="round" />
                    <circle cx="12" cy="10" r="2.5" />
                  </svg>
                  <span>{style.place}</span>
                </div>
                <div className="wtp-card-duration">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.7} aria-hidden="true">
                    <circle cx="12" cy="12" r="9" />
                    <path d="M12 7v5l3 2" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                  <span>{style.tag}</span>
                </div>
              </div>

              <div className="wtp-card-photo">
                <img src={asset(style.image)} alt={style.title} loading="lazy" />
                <div className="wtp-card-shade" />
                <h3>{style.title}</h3>
              </div>

              <div className="wtp-card-body">
                <div className="wtp-card-row">
                  <p className="wtp-card-caption">What it feels like</p>
                </div>
                <p className="wtp-card-text">{style.description}</p>

                <div className="wtp-card-route">
                  <p className="wtp-card-caption">{style.subtitle}</p>
                  <p className="wtp-card-route-list">
                    {style.features.map((feat, i) => (
                      <span key={feat}>
                        {i > 0 && <span style={{ margin: "0 .35rem", color: "var(--wtp-earth)" }}>·</span>}
                        {feat}
                      </span>
                    ))}
                  </p>
                </div>
              </div>

              <a {...inquiryLink(style.title)} className="wtp-card-foot">
                <span>Enquire about this style</span>
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.7} aria-hidden="true">
                  <path d="M5 19 19 5M5 5h14v14" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </a>
            </article>
          ))}
        </div>
        <SectionMore href={moreHref} label={moreLabel} />

      </div>
    </section>
  );
}
