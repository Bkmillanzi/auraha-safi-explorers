"use client";
import { useState } from "react";
import { asset } from "@/lib/basePath";
import { inquiryLink } from "@/lib/features";
import SectionHeading from "@/components/SectionHeading";
import content from "@/content/destinations.json";
import type { Destination } from "@/content/types";

const items = content.items as Destination[];

const CATEGORIES = ["All", "Northern Circuit", "Southern Circuit", "Islands & Coast", "Mountains"];

export default function DestinationsSection({ hideHeading }: Readonly<{ hideHeading?: boolean }>) {
  const [category, setCategory] = useState("All");

  const filtered = category === "All"
    ? items
    : items.filter(d => d.circuit === category);

  return (
    <section className="wtp-section" id="destinations">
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
              onClick={() => setCategory(cat)}
              className={`wtp-chip${category === cat ? " is-active" : ""}`}
            >
              {cat}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6 mt-9">
          {filtered.map(dest => (
            <article key={dest.id} className="wtp-card">
              <div className="wtp-card-meta">
                <div className="wtp-card-place">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.7} aria-hidden="true">
                    <path d="M12 21s7-5.6 7-11a7 7 0 1 0-14 0c0 5.4 7 11 7 11Z" strokeLinejoin="round" />
                    <circle cx="12" cy="10" r="2.5" />
                  </svg>
                  <span>{dest.region}</span>
                </div>
                <div className="wtp-card-duration">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.7} aria-hidden="true">
                    <path d="m12 3 2.6 5.6 6 .8-4.4 4.2 1.1 6-5.3-2.9-5.3 2.9 1.1-6L3.4 9.4l6-.8L12 3Z" strokeLinejoin="round" />
                  </svg>
                  <span>{dest.rating.toFixed(2)}</span>
                </div>
              </div>

              <div className="wtp-card-photo">
                <img src={asset(dest.image)} alt={dest.name} loading="lazy" />
                <div className="wtp-card-shade" />
                <span className="wtp-card-badge">{dest.tag}</span>
                <h3>{dest.name}</h3>
              </div>

              <div className="wtp-card-body">
                <div className="wtp-card-row">
                  <p className="wtp-card-caption">Journeys from</p>
                  <p className="wtp-card-price">
                    USD {dest.price.toLocaleString()} <small>per person</small>
                  </p>
                </div>

                <p className="wtp-card-text">{dest.desc}</p>

                <div className="wtp-card-route">
                  <p className="wtp-card-caption">Best season</p>
                  <p className="wtp-card-route-list" style={{ minHeight: 0 }}>{dest.bestSeason}</p>
                </div>

                <div className="wtp-card-route" style={{ marginTop: 14 }}>
                  <p className="wtp-card-caption">What you may see</p>
                  <p className="wtp-card-route-list">{dest.wildlife}</p>
                </div>
              </div>

              <a {...inquiryLink(dest.name)} className="wtp-card-foot">
                <span>Plan a trip here</span>
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.7} aria-hidden="true">
                  <path d="M5 19 19 5M5 5h14v14" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </a>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
