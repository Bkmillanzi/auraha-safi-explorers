"use client";
import { useState } from "react";
import SectionHeading from "@/components/SectionHeading";
import SectionMore from "@/components/SectionMore";
import { inquiryLink } from "@/lib/features";

const FAQS = [
  {
    q: "When is the best time to see the Great Migration?",
    a: "The migration is a year-round movement rather than a single event. From July to October the herds cross the Mara River in the northern Serengeti. From January to March they gather on the short-grass plains of the southern Serengeti around Ndutu for calving, when thousands of calves are born each day and predator activity is at its peak.",
  },
  {
    q: "Are park fees and crater permits included in your quotes?",
    a: "Yes, in full. Every proposal includes TANAPA park entrance fees, the Ngorongoro Crater descent vehicle fee, concession and camping or lodge fees, transit permits and 18% Tanzanian VAT. You will not be asked for anything extra at a gate.",
  },
  {
    q: "What luggage limits apply on internal safari flights?",
    a: "Domestic bush flights between the Serengeti, Arusha and Zanzibar are flown on Cessna Caravans with a strict limit of 15 kg (33 lb) per passenger in soft-sided duffel bags, with no rigid frames or hard wheels. Anything over that can be stored free of charge at our Arusha office.",
  },
  {
    q: "What health precautions and vaccinations do I need?",
    a: "A yellow fever certificate is required if you arrive from, or transit for more than twelve hours through, a country with risk of transmission. We strongly recommend speaking to a travel clinic about anti-malarial medication, tetanus and hepatitis cover before you fly.",
  },
  {
    q: "What is normal tipping etiquette in Tanzania?",
    a: "Tipping is customary and appreciated. For a private safari driver-guide the norm is USD 15–25 per vehicle per day from the group. On Kilimanjaro, budget USD 20–25 per day for the lead guide, USD 12–15 for assistant guides and USD 8–10 per porter. Most lodges keep a communal staff box, around USD 5–10 per room per night.",
  },
  {
    q: "Can you handle dietary or accessibility requests?",
    a: "Yes. Our partner lodges and mobile bush chefs cater for vegetarian, vegan, lactose-free, coeliac, kosher-style and halal diets, and we can plan around limited mobility. Tell us at enquiry stage so the kitchen and the route can be prepared in advance.",
  },
];

export default function FaqSection({ moreHref, moreLabel, hideHeading }: Readonly<{ moreHref?: string; moreLabel?: string; hideHeading?: boolean }>) {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section className="wtp-section wtp-section--surface" id="faqs">
      <div className="wtp-section-inner">
        {!hideHeading && (
          <SectionHeading
            kicker="Your questions, answered"
            title="Plan with clarity. Travel with ease."
            lede="A few helpful answers before you begin, checked by the guides who run these journeys every week."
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
            {FAQS.map((faq, idx) => {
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
