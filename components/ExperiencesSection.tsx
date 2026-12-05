"use client";
import SectionHeading from "@/components/SectionHeading";
import { asset } from "@/lib/basePath";
import SectionMore from "@/components/SectionMore";
import { inquiryLink } from "@/lib/features";
import content from "@/content/experiences.json";
import type { Experience } from "@/content/types";

const items = content.items as Experience[];

export default function ExperiencesSection({ moreHref, moreLabel, hideHeading }: Readonly<{ moreHref?: string; moreLabel?: string; hideHeading?: boolean }>) {
  return (
    <section className="wtp-section wtp-section--surface" id="experiences">
      <div className="wtp-section-inner">
        {!hideHeading && (
          <SectionHeading
            kicker={content.kicker}
            title={content.title}
            lede={content.lede}
          />
        )}

        <div className="wtp-scroll-x mt-9">
          {items.map(exp => (
            <article key={exp.id} className="wtp-card shrink-0" style={{ width: 352, maxWidth: "86vw" }}>
              <div className="wtp-card-meta">
                <div className="wtp-card-place">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.7} aria-hidden="true">
                    <path d="M12 21s7-5.6 7-11a7 7 0 1 0-14 0c0 5.4 7 11 7 11Z" strokeLinejoin="round" />
                    <circle cx="12" cy="10" r="2.5" />
                  </svg>
                  <span>{exp.location}</span>
                </div>
                <div className="wtp-card-duration">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.7} aria-hidden="true">
                    <circle cx="12" cy="12" r="9" />
                    <path d="M12 7v5l3 2" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                  <span>{exp.duration}</span>
                </div>
              </div>

              <div className="wtp-card-photo">
                <img src={asset(exp.image)} alt={exp.title} loading="lazy" />
                <div className="wtp-card-shade" />
                <h3>{exp.title}</h3>
              </div>

              <div className="wtp-card-body">
                <div className="wtp-card-row">
                  <p className="wtp-card-caption">Group size</p>
                  <p className="wtp-card-price">{exp.group}</p>
                </div>
                <p className="wtp-card-text">{exp.text}</p>
              </div>

              <a {...inquiryLink(exp.title)} className="wtp-card-foot">
                <span>Add this to my trip</span>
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
