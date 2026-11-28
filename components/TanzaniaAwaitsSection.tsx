"use client";
import Link from "next/link";
import { asset } from "@/lib/basePath";
import { ROUTES } from "@/lib/features";

const HIGHLIGHTS = [
  {
    title: "Wildlife wonderland",
    text: "Home to 20% of Africa's large mammals across 22 national parks and 38 protected game reserves.",
  },
  {
    title: "Perfect climate",
    text: "Warm weather year round, with distinct dry and green seasons for wildlife tracking and beach days.",
  },
  {
    title: "Cultural richness",
    text: "Over 120 ethnic groups with living traditions, including the Maasai and the Hadzabe of Lake Eyasi.",
  },
  {
    title: "UNESCO sites",
    text: "Seven World Heritage Sites, among them the Serengeti, Ngorongoro Crater and Mount Kilimanjaro.",
  },
];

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
                src={asset("/photos/giraffe-lakeside.jpg")}
                alt="A giraffe beside a flooded lake in northern Tanzania"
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
                src={asset("/photos/leopard-and-cub.jpg")}
                alt="A leopard and her cub on the move"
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
              Northern Tanzania
            </span>
          </div>

          {/* Copy */}
          <div className="wtp-split-copy">
            <p className="wtp-kicker">Get to know the country</p>
            <h2 className="wtp-heading">Tanzania, from the plains to the peaks</h2>
            <div className="wtp-rule" />

            <p className="wtp-prose">
              Tanzania is Africa&apos;s visual masterpiece: a country of extraordinary natural
              beauty and wildlife diversity. From the endless golden plains of the Serengeti
              to the snow-capped crown of Kilimanjaro and the turquoise spice beaches of
              Zanzibar, few places offer so much in a single journey.
            </p>
            <p className="wtp-prose">
              Based in Arusha, we plan private wildlife safaris in the Serengeti, Ngorongoro
              Crater, Tarangire and Arusha National Park, alongside climbs on Kilimanjaro and
              Mount Meru — or a journey that brings both together around your dates.
            </p>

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
                Explore our journeys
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
