"use client";
import { useState } from "react";
import SectionHeading from "@/components/SectionHeading";
import SectionMore from "@/components/SectionMore";
import { inquiryLink } from "@/lib/features";
import { asset } from "@/lib/basePath";
import content from "@/content/stays.json";
import type { Stay } from "@/content/types";

const items = content.items as Stay[];

const REGIONS = [
  "All stays",
  "Southern Tanzania",
  "Northern Tanzania",
  "Serengeti",
  "Arusha town",
] as const;

type Region = Exclude<(typeof REGIONS)[number], "All stays">;

/** Initials for the monogram panel: "Farm of Dreams Lodge" becomes "FD". */
function monogram(name: string) {
  const skip = new Set(["of", "the", "and"]);
  return name
    .split(" ")
    .filter(word => !skip.has(word.toLowerCase()))
    .slice(0, 2)
    .map(word => word[0])
    .join("");
}

export default function AccommodationSection({
  moreHref,
  moreLabel,
  hideHeading,
}: Readonly<{ moreHref?: string; moreLabel?: string; hideHeading?: boolean }>) {
  const [region, setRegion] = useState<string>("All stays");

  const filtered = region === "All stays" ? items : items.filter(s => s.region === region);

  return (
    <section className="wtp-section" id="accommodation">
      <div className="wtp-section-inner">
        {!hideHeading && (
          <SectionHeading
            kicker={content.kicker}
            title={content.title}
            lede={content.lede}
          />
        )}

        <div className="wtp-chips">
          {REGIONS.map(r => (
            <button
              key={r}
              type="button"
              onClick={() => setRegion(r)}
              className={`wtp-chip${region === r ? " is-active" : ""}`}
            >
              {r}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6 mt-9">
          {filtered.map(stay => (
            <article key={stay.name} className="wtp-card">
              <div className="wtp-card-meta">
                <div className="wtp-card-place">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.7} aria-hidden="true">
                    <path d="M12 21s7-5.6 7-11a7 7 0 1 0-14 0c0 5.4 7 11 7 11Z" strokeLinejoin="round" />
                    <circle cx="12" cy="10" r="2.5" />
                  </svg>
                  <span>{stay.place}</span>
                </div>
                <div className="wtp-card-duration">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.7} aria-hidden="true">
                    <path d="M4 20v-9l8-5 8 5v9" strokeLinejoin="round" />
                    <path d="M9 20v-5h6v5" strokeLinejoin="round" />
                  </svg>
                  <span>{stay.kind}</span>
                </div>
              </div>

              <div className={`wtp-card-photo${stay.photo ? "" : " wtp-card-photo--monogram"}`}>
                {stay.photo ? (
                  <img
                    src={asset(stay.photo)}
                    alt={
                      stay.areaPhoto
                        ? `${stay.photoSubject}. Photograph of the area around ${stay.name}, not of the property itself.`
                        : stay.name
                    }
                    loading="lazy"
                  />
                ) : (
                  <span className="wtp-monogram" aria-hidden="true">{monogram(stay.name)}</span>
                )}
                <div className="wtp-card-shade" />
                {stay.areaPhoto && (
                  <span className="wtp-area-mark" title={`${stay.photoSubject} — a photograph of the area, not of ${stay.name}`}>
                    Area photo
                  </span>
                )}
                <h3>{stay.name}</h3>
              </div>

              <div className="wtp-card-body">
                <div className="wtp-card-row">
                  <p className="wtp-card-caption">{stay.region}</p>
                </div>
                <p className="wtp-card-text">{stay.description}</p>
              </div>

              <a {...inquiryLink(`a stay at ${stay.name}`)} className="wtp-card-foot">
                <span>Enquire about this stay</span>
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
