"use client";
import SectionHeading from "@/components/SectionHeading";
import { asset } from "@/lib/basePath";
import SectionMore from "@/components/SectionMore";

const TESTIMONIALS = [
  {
    id: 1,
    name: "Sarah Chen",
    role: "Wildlife photographer",
    destination: "Serengeti",
    image: asset("/photos/leopard-and-cub.jpg"),
    quote: "Auraha Safi turned a lifelong plan into the most magical two weeks of my life. Watching the migration up close, with a guide narrating every moment — I have travelled to more than forty countries and this was something else.",
  },
  {
    id: 2,
    name: "Marcus Rodriguez",
    role: "Adventure traveller",
    destination: "Mount Kilimanjaro",
    image: asset("/freepik__a-shirtless-male-hiker-standing-on-a-rocky-cliff-e__42742.png"),
    quote: "Summiting Kilimanjaro with this team was everything I hoped for. Their safety protocols, their acclimatisation knowledge and their relentless encouragement got me to Uhuru Peak in one piece.",
  },
  {
    id: 3,
    name: "Amelia Park",
    role: "Luxury travel writer",
    destination: "Zanzibar",
    // No coast photography of our own yet — this one is still stock.
    image: "https://images.unsplash.com/photo-1590523277543-a94d2e4eb00b?w=900&q=80",
    quote: "I write about luxury travel for a living and this genuinely raised the bar. The Zanzibar extension — a private dhow at sunset, a Swahili dinner, a spice farm at dawn — felt real rather than staged.",
  },
];

export default function TestimonialsSection({ moreHref, moreLabel, hideHeading }: Readonly<{ moreHref?: string; moreLabel?: string; hideHeading?: boolean }>) {
  return (
    <section className="wtp-section" id="stories">
      <div className="wtp-section-inner">
        {!hideHeading && (
          <SectionHeading
            kicker="Stories from the wild"
            title="Little moments. Lasting stories."
            lede="Honest impressions from travellers who crossed Tanzania with our local team, in their own words."
          />
        )}

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-9">
          {TESTIMONIALS.map(t => (
            <article key={t.id} className="wtp-card">
              <div className="wtp-card-photo" style={{ height: 210 }}>
                <img src={t.image} alt="" loading="lazy" />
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
