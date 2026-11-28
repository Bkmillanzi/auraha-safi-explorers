"use client";
import { useState } from "react";
import { asset } from "@/lib/basePath";
import { inquiryLink } from "@/lib/features";

export default function NewsletterSection() {
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);

  return (
    <section className="wtp-band">
      <div style={{ padding: "0 0 0" }}>
        <div className="wtp-band-grid">
          {/* Overlapping image pair */}
          <div className="relative hidden lg:block" style={{ minHeight: 440 }}>
            <img
              src={asset("/photos/elephant-herd.jpg")}
              alt="An elephant family in the woodland"
              className="absolute object-cover"
              style={{ left: "6%", top: 40, width: "46%", height: 360, border: "6px solid var(--wtp-secondary)" }}
              loading="lazy"
            />
            <img
              src={asset("/photos/caracal.jpg")}
              alt="A caracal resting in long grass"
              className="absolute object-cover"
              style={{ left: "40%", top: 96, width: "48%", height: 330, boxShadow: "0 18px 40px rgba(0,0,0,.35)" }}
              loading="lazy"
            />
          </div>

          {/* Copy + signup */}
          <div style={{ padding: "60px clamp(20px, 6vw, 72px) 66px" }}>
            <p className="wtp-kicker" style={{ color: "var(--wtp-secondary)" }}>Travel notes</p>
            <h2 className="wtp-heading" style={{ color: "#fff", textAlign: "left" }}>
              Combine trekking &amp; safari
            </h2>
            <div className="wtp-rule" />

            <p
              className="wtp-dropcap"
              style={{
                margin: "20px 0 0",
                color: "rgba(255,255,255,.88)",
                fontFamily: "var(--font-heading)",
                fontSize: 13,
                lineHeight: 1.9,
              }}
            >
              Add the Serengeti, Ngorongoro, Tarangire or Zanzibar to your climb. Tell us how
              many days you have, what you want to see and how you like to travel, and we
              will build the route around you.
            </p>

            <p
              style={{
                margin: "18px 0 0",
                color: "rgba(255,255,255,.7)",
                fontFamily: "var(--font-heading)",
                fontSize: 12,
                lineHeight: 1.85,
              }}
            >
              Or join the mailing list for seasonal migration timing, quieter routes and
              early-release itineraries — roughly once a month, never more.
            </p>

            {submitted ? (
              <div
                className="mt-8 flex items-center gap-3"
                style={{ padding: "16px 20px", border: "1px solid rgba(255,255,255,.2)", background: "rgba(255,255,255,.06)" }}
              >
                <svg viewBox="0 0 24 24" fill="none" stroke="var(--wtp-secondary)" strokeWidth={2} style={{ width: 20, height: 20, flex: "0 0 20px" }}>
                  <path d="m5 13 4 4L19 7" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
                <p style={{ margin: 0, color: "#fff", fontFamily: "var(--font-heading)", fontSize: 12, letterSpacing: ".6px" }}>
                  You are on the list. Karibu — welcome aboard.
                </p>
              </div>
            ) : (
              <form
                className="mt-8 flex flex-col sm:flex-row gap-3"
                onSubmit={e => {
                  e.preventDefault();
                  if (email) setSubmitted(true);
                }}
              >
                <input
                  value={email}
                  onChange={e => setEmail(e.target.value)}
                  type="email"
                  required
                  placeholder="Your email address"
                  aria-label="Your email address"
                  style={{
                    flex: 1,
                    minWidth: 0,
                    padding: "13px 16px",
                    border: "1px solid rgba(255,255,255,.28)",
                    background: "rgba(255,255,255,.06)",
                    color: "#fff",
                    fontFamily: "var(--font-heading)",
                    fontSize: 12,
                    outline: "none",
                  }}
                />
                <button type="submit" className="wtp-btn wtp-btn--light wtp-btn--lg">
                  Subscribe
                </button>
              </form>
            )}

            <div className="mt-6">
              <a {...inquiryLink("a combined trek and safari")} className="wtp-hero-cta" style={{ marginTop: 0 }}>
                Plan a combined journey
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} aria-hidden="true">
                  <path d="M5 12h14M13 6l6 6-6 6" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
