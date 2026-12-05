"use client";
import SectionHeading from "@/components/SectionHeading";
import { asset } from "@/lib/basePath";
import SectionMore from "@/components/SectionMore";
import content from "@/content/testimonials.json";
import type { Testimonial } from "@/content/types";

const items = content.items as Testimonial[];

export default function TestimonialsSection({ moreHref, moreLabel, hideHeading }: Readonly<{ moreHref?: string; moreLabel?: string; hideHeading?: boolean }>) {
  return (
    <section className="wtp-section" id="stories">
      <div className="wtp-section-inner">
        {!hideHeading && (
          <SectionHeading
            kicker={content.kicker}
            title={content.title}
            lede={content.lede}
          />
        )}

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-9">
          {items.map(t => (
            <article key={t.id} className="wtp-card">
              <div className="wtp-card-photo" style={{ height: 210 }}>
                <img src={asset(t.image)} alt="" loading="lazy" />
                <div className="wtp-card-shade" />
                <h3>{t.destination}</h3>
              </div>

              <div className="wtp-card-body">
                <div className="wtp-card-row">
                  <p className="wtp-card-caption">Traveller story</p>
                  <p className="wtp-card-price" aria-label="Rated five out of five">
                    ★★★★★
                  </p>
                </div>

                <blockquote
                  style={{
                    margin: "13px 0 0",
                    color: "var(--wtp-text)",
                    fontFamily: "var(--font-heading)",
                    fontSize: 12,
                    lineHeight: 1.9,
                  }}
                >
                  {t.quote}
                </blockquote>

                <div
                  className="flex items-center gap-3 mt-auto"
                  style={{ paddingTop: 20 }}
                >
                  <span
                    aria-hidden="true"
                    className="grid place-items-center shrink-0"
                    style={{
                      width: 40,
                      height: 40,
                      borderRadius: "50%",
                      border: "1px solid var(--wtp-secondary)",
                      color: "var(--wtp-primary)",
                      fontFamily: "var(--font-heading)",
                      fontSize: 12,
                      fontWeight: 800,
                      letterSpacing: "0.5px",
                    }}
                  >
                    {t.name.split(" ").map(part => part[0]).join("")}
                  </span>
                  <div>
                    <p
                      style={{
                        margin: 0,
                        color: "var(--wtp-primary)",
                        fontFamily: "var(--font-heading)",
                        fontSize: 11,
                        fontWeight: 800,
                        letterSpacing: "1px",
                        textTransform: "uppercase",
                      }}
                    >
                      {t.name}
                    </p>
                    <p
                      style={{
                        margin: "3px 0 0",
                        color: "var(--wtp-earth)",
                        fontFamily: "var(--font-heading)",
                        fontSize: 10,
                        letterSpacing: "0.6px",
                      }}
                    >
                      {t.role}
                    </p>
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>
        <SectionMore href={moreHref} label={moreLabel} />

      </div>
    </section>
  );
}
