"use client";
import { useState } from "react";
import SectionHeading from "@/components/SectionHeading";
import SectionMore from "@/components/SectionMore";
import { inquiryLink } from "@/lib/features";
import content from "@/content/faqs.json";
import type { Faq } from "@/content/types";

const items = content.items as Faq[];
import { asset } from "@/lib/basePath";

export default function FaqSection({ moreHref, moreLabel, hideHeading }: Readonly<{ moreHref?: string; moreLabel?: string; hideHeading?: boolean }>) {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section className="wtp-section wtp-section--surface" id="faqs">
      <div className="wtp-section-inner">
        {!hideHeading && (
          <SectionHeading
            kicker={content.kicker}
            title={content.title}
            lede={content.lede}
          />
        )}

        <div className="grid grid-cols-1 lg:grid-cols-[340px_1fr] gap-7 mt-10">
          {/* Side card, as on the reference FAQ block */}
          <aside className="wtp-aside">
            <div className="wtp-tile-icon">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.6}>
                <circle cx="12" cy="12" r="9" />
                <path d="m15.5 8.5-2 5-5 2 2-5 5-2Z" strokeLinejoin="round" />
              </svg>
            </div>
            <p className="wtp-kicker" style={{ fontSize: 10, marginTop: 20 }}>Here to help</p>
            <h3
              style={{
                margin: "10px 0 0",
                color: "var(--wtp-primary)",
                fontFamily: "var(--font-heading)",
                fontSize: 16,
                fontWeight: 800,
                lineHeight: 1.4,
              }}
            >
              Start with a conversation
            </h3>
            <p className="wtp-prose" style={{ fontSize: 12 }}>
              Every journey begins with a few questions. Share your dates, your group and the
              places that have caught your imagination, and our team in Arusha will bring the
              next steps into focus.
            </p>
            <div className="mt-6">
              <a {...inquiryLink()} className="wtp-btn">
                Contact our team
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.7} aria-hidden="true">
                  <path d="M5 12h14M13 6l6 6-6 6" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </a>
            </div>
          </aside>

          {/* Numbered accordion */}
          <div>
            {items.map((faq, idx) => {
              const open = openIndex === idx;
              return (
                <div key={faq.q} className={`wtp-accordion-item${open ? " is-open" : ""}`}>
                  <button
                    type="button"
                    className="wtp-accordion-trigger"
                    onClick={() => setOpenIndex(open ? null : idx)}
                    aria-expanded={open}
                  >
                    <span className="wtp-accordion-index">{String(idx + 1).padStart(2, "0")}</span>
                    <span className="wtp-accordion-question">{faq.q}</span>
                    <span className="wtp-accordion-sign" aria-hidden="true">
                      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2}>
                        <path d="M12 5v14M5 12h14" strokeLinecap="round" />
                      </svg>
                    </span>
                  </button>
                  {open && <div className="wtp-accordion-panel">{faq.a}</div>}
                </div>
              );
            })}
          </div>
        </div>
        <SectionMore href={moreHref} label={moreLabel} />

      </div>
    </section>
  );
}
