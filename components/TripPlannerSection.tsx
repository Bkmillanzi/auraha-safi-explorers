"use client";
import { useState, useEffect, useCallback } from "react";
import { WHATSAPP_URL, INQUIRY_EMAIL, readInterest } from "@/lib/features";
import SectionHeading from "@/components/SectionHeading";

/* ---------------------------------------------------------------------------
   Choices. Each has a short label for the chip and a longer `full` used in the
   message we hand to WhatsApp, so the chips stay thumb-sized while the enquiry
   the office receives is still unambiguous.
--------------------------------------------------------------------------- */

const WHERE = [
  { label: "Serengeti & Ngorongoro", full: "Northern Circuit (Serengeti, Ngorongoro, Tarangire)" },
  { label: "Safari + Zanzibar", full: "Bush & Beach combo (Serengeti + Zanzibar)" },
  { label: "Climb Kilimanjaro", full: "Mount Kilimanjaro summit trek" },
  { label: "Southern parks", full: "Southern Circuit (Nyerere / Selous & Mikumi)" },
  { label: "Not sure yet", full: "Not sure yet — happy to be advised" },
];

const STYLE = [
  { label: "Comfortable", full: "Mid-range comfort lodges" },
  { label: "Luxury", full: "Luxury tented camps & lodges" },
  { label: "Honeymoon", full: "Honeymoon / romantic escape" },
  { label: "Camping", full: "Adventure camping safari" },
];

const LENGTH = [
  { label: "3–5 days", full: "3–5 days" },
  { label: "6–8 days", full: "6–8 days" },
  { label: "9–12 days", full: "9–12 days" },
  { label: "13+ days", full: "13+ days" },
];

const WHO = [
  { label: "Just me", full: "1 solo traveller" },
  { label: "Two of us", full: "2 guests (couple)" },
  { label: "Family", full: "Family (3–5 guests)" },
  { label: "Group", full: "Group (6+ guests)" },
];

/* --------------------------------------------------------------------------- */

function Chips({
  legend,
  options,
  value,
  onChange,
}: {
  legend: string;
  options: { label: string; full: string }[];
  value: string;
  onChange: (full: string) => void;
}) {
  return (
    <fieldset>
      <legend className="wtp-card-caption" style={{ marginBottom: 12 }}>{legend}</legend>
      <div className="flex flex-wrap gap-2.5">
        {options.map(opt => {
          const selected = value === opt.full;
          return (
            <button
              key={opt.full}
              type="button"
              aria-pressed={selected}
              onClick={() => onChange(opt.full)}
              className={`wtp-chip${selected ? " is-active" : ""}`}
            >
              {opt.label}
            </button>
          );
        })}
      </div>
    </fieldset>
  );
}

export default function TripPlannerSection() {
  const [where, setWhere] = useState(WHERE[0].full);
  const [style, setStyle] = useState(STYLE[0].full);
  const [length, setLength] = useState(LENGTH[1].full);
  const [who, setWho] = useState(WHO[1].full);

  const [name, setName] = useState("");
  const [reply, setReply] = useState("");
  const [notes, setNotes] = useState("");

  const [interest, setInterest] = useState<string | null>(null);
  const [handedOff, setHandedOff] = useState(false);
  const [copied, setCopied] = useState(false);
  const [showErrors, setShowErrors] = useState(false);

  // A visitor who clicked "Book / Inquire" on a package or destination arrives
  // with that interest remembered, so the enquiry carries it without them
  // having to re-type it.
  useEffect(() => {
    const pick = () => setInterest(readInterest());
    pick();
    window.addEventListener("hashchange", pick);
    return () => window.removeEventListener("hashchange", pick);
  }, []);

  const message = [
    "Hello Auraha Safi Explorers, I would like to plan a safari.",
    "",
    interest ? `Interested in: ${interest}` : null,
    `Where: ${where}`,
    `Style: ${style}`,
    `Length: ${length}`,
    `Who is going: ${who}`,
    name ? `Name: ${name}` : null,
    reply ? `Reach me on: ${reply}` : null,
    notes ? `Notes: ${notes}` : null,
  ]
    .filter(line => line !== null)
    .join("\n");

  const nameMissing = name.trim() === "";
  const ready = !nameMissing;

  const handleSend = useCallback(
    (channel: "whatsapp" | "email") => {
      if (!ready) {
        setShowErrors(true);
        return;
      }
      const url =
        channel === "whatsapp"
          ? `${WHATSAPP_URL}?text=${encodeURIComponent(message)}`
          : `mailto:${INQUIRY_EMAIL}?subject=${encodeURIComponent(
              "Safari enquiry from aurahasafi.com",
            )}&body=${encodeURIComponent(message)}`;
      window.open(url, "_blank", "noopener,noreferrer");
      setHandedOff(true);
    },
    [ready, message],
  );

  const copyMessage = async () => {
    try {
      await navigator.clipboard.writeText(message);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      setCopied(false);
    }
  };

  return (
    <section className="wtp-section" id="planner">
      <div className="wtp-section-inner">
        <SectionHeading
          kicker="Start here"
          title="Plan my safari"
          lede="Four taps and your name. We read it in Arusha and reply within 12–24 hours with a real itinerary and an honest price — no obligation."
        />

        <div
          className="max-w-3xl mx-auto overflow-hidden mt-9"
          style={{ background: "var(--wtp-surface)", border: "1px solid var(--wtp-line)", borderRadius: 8, boxShadow: "0 6px 16px rgba(84,32,6,.07)" }}
        >
          {handedOff ? (
            <div className="p-8 sm:p-12 text-center">
              <div className="wtp-tile-icon mx-auto mb-5" style={{ width: 54, height: 54 }}>
                ✓
              </div>
              <h3 className="wtp-heading" style={{ marginTop: 0, marginBottom: 12 }}>
                Almost there, {name.trim().split(" ")[0]}
              </h3>
              <p className="wtp-prose max-w-md mx-auto" style={{ marginTop: 0 }}>
                Your request opened in a new tab with everything filled in.
                <strong style={{ color: "var(--wtp-primary)", fontWeight: 800 }}> Press send there</strong> and it reaches
                the Arusha team.
              </p>
              <p className="wtp-prose max-w-md mx-auto" style={{ marginBottom: 26 }}>
                If that tab did not open, copy your request below and send it to us any way
                you like.
              </p>

              <pre className="text-left whitespace-pre-wrap mb-5" style={{ background: "var(--wtp-bg)", border: "1px solid var(--wtp-line)", borderRadius: 6, padding: 20, color: "var(--wtp-text)", fontFamily: "var(--font-heading)", fontSize: 11.5, lineHeight: 1.85 }}>
                {message}
              </pre>

              <div className="flex flex-col sm:flex-row gap-3 justify-center">
                <button
                  type="button"
                  onClick={copyMessage}
                  className="wtp-btn wtp-btn--ghost"
                >
                  {copied ? "Copied ✓" : "Copy my request"}
                </button>
                <a
                  href={`${WHATSAPP_URL}?text=${encodeURIComponent(message)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="wtp-btn"
                >
                  Open WhatsApp again
                </a>
                <button
                  type="button"
                  onClick={() => setHandedOff(false)}
                  className="wtp-btn wtp-btn--ghost"
                >
                  Change my answers
                </button>
              </div>
            </div>
          ) : (
            <form
              onSubmit={e => {
                e.preventDefault();
                handleSend("whatsapp");
              }}
              className="p-6 sm:p-10 space-y-7"
            >
              {interest && (
                <div className="flex items-start gap-3 px-4 py-3" style={{ background: "rgba(204,145,56,.12)", border: "1px solid rgba(204,145,56,.4)", borderRadius: 6 }}>
                  <span style={{ color: "var(--wtp-secondary)", fontSize: 13, marginTop: 2 }}>★</span>
                  <p style={{ margin: 0, color: "var(--wtp-text)", fontFamily: "var(--font-heading)", fontSize: 12, lineHeight: 1.8 }}>
                    We will include your interest in{" "}
                    <strong style={{ color: "var(--wtp-primary)", fontWeight: 800 }}>{interest}</strong>.{" "}
                    <button
                      type="button"
                      onClick={() => setInterest(null)}
                      style={{ textDecoration: "underline", textUnderlineOffset: 2, color: "var(--wtp-earth)" }}
                    >
                      Remove
                    </button>
                  </p>
                </div>
              )}

              <Chips legend="Where would you like to go?" options={WHERE} value={where} onChange={setWhere} />
              <Chips legend="What kind of stay?" options={STYLE} value={style} onChange={setStyle} />
              <Chips legend="How long do you have?" options={LENGTH} value={length} onChange={setLength} />
              <Chips legend="Who is going?" options={WHO} value={who} onChange={setWho} />

              <div className="pt-5 space-y-5" style={{ borderTop: "1px solid var(--wtp-line)" }}>
                <div>
                  <label htmlFor="planner-name" className="wtp-card-caption" style={{ display: "block", marginBottom: 9 }}>
                    Your name
                  </label>
                  <input
                    id="planner-name"
                    value={name}
                    onChange={e => setName(e.target.value)}
                    placeholder="So we know who we are talking to"
                    aria-invalid={showErrors && nameMissing}
                    style={{ width: "100%", padding: "12px 14px", border: `1px solid ${showErrors && nameMissing ? "#B3261E" : "var(--wtp-line)"}`, borderRadius: 4, background: "var(--wtp-bg)", color: "var(--wtp-text)", fontFamily: "var(--font-heading)", fontSize: 13, outline: "none" }}
                  />
                  {showErrors && nameMissing && (
                    <p style={{ margin: "8px 0 0", color: "#B3261E", fontFamily: "var(--font-heading)", fontSize: 11 }}>Just your first name is plenty.</p>
                  )}
                </div>

                <div>
                  <label htmlFor="planner-reply" className="wtp-card-caption" style={{ display: "block", marginBottom: 9 }}>
                    Email or phone{" "}
                    <span style={{ fontWeight: 400, textTransform: "none", letterSpacing: 0 }}>
                      — optional, we can simply reply on WhatsApp
                    </span>
                  </label>
                  <input
                    id="planner-reply"
                    value={reply}
                    onChange={e => setReply(e.target.value)}
                    placeholder="you@example.com"
                    style={{ width: "100%", padding: "12px 14px", border: "1px solid var(--wtp-line)", borderRadius: 4, background: "var(--wtp-bg)", color: "var(--wtp-text)", fontFamily: "var(--font-heading)", fontSize: 13, outline: "none" }}
                  />
                </div>

                <div>
                  <label htmlFor="planner-notes" className="wtp-card-caption" style={{ display: "block", marginBottom: 9 }}>
                    Anything else?{" "}
                    <span style={{ fontWeight: 400, textTransform: "none", letterSpacing: 0 }}>— optional</span>
                  </label>
                  <textarea
                    id="planner-notes"
                    rows={3}
                    value={notes}
                    onChange={e => setNotes(e.target.value)}
                    placeholder="Your dates, the Great Migration, a birthday, dietary needs…"
                    style={{ width: "100%", padding: "12px 14px", border: "1px solid var(--wtp-line)", borderRadius: 4, background: "var(--wtp-bg)", color: "var(--wtp-text)", fontFamily: "var(--font-heading)", fontSize: 13, outline: "none" }}
                  />
                </div>
              </div>

              <div className="space-y-3 pt-1">
                <button
                  type="submit"
                  className="wtp-btn wtp-btn--lg" style={{ width: "100%" }}
                >
                  <svg viewBox="0 0 24 24" fill="currentColor" style={{ width: 16, height: 16, flex: "0 0 16px" }} aria-hidden="true">
                    <path d="M12.04 2c-5.46 0-9.91 4.45-9.91 9.91 0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38c1.45.79 3.08 1.21 4.74 1.21 5.46 0 9.91-4.45 9.91-9.91S17.5 2 12.04 2zm0 18.15c-1.48 0-2.93-.4-4.2-1.15l-.3-.18-3.12.82.83-3.04-.2-.31a8.26 8.26 0 01-1.26-4.38c0-4.54 3.7-8.24 8.25-8.24 4.54 0 8.24 3.7 8.24 8.24 0 4.55-3.7 8.24-8.24 8.24zm4.52-6.16c-.25-.12-1.47-.72-1.69-.81-.23-.08-.39-.12-.56.12-.17.25-.64.81-.79.97-.14.17-.29.19-.54.06-.25-.12-1.06-.39-2.02-1.25-.75-.66-1.25-1.48-1.4-1.73-.14-.25-.01-.38.11-.5.13-.14.25-.29.37-.46.12-.16.16-.28.25-.46.08-.17.04-.33-.02-.46-.06-.12-.56-1.34-.76-1.84-.2-.48-.41-.41-.56-.42h-.48c-.17 0-.44.06-.67.31-.23.25-.88.86-.88 2.1 0 1.24.9 2.43 1.02 2.6.12.16 1.75 2.67 4.23 3.74.59.26 1.05.41 1.41.52.6.19 1.14.17 1.57.1.48-.07 1.47-.6 1.68-1.19.21-.58.21-1.08.14-1.19-.06-.11-.22-.17-.47-.29z" />
                  </svg>
                  Send on WhatsApp
                </button>

                <button
                  type="button"
                  onClick={() => handleSend("email")}
                  className="wtp-btn wtp-btn--ghost wtp-btn--lg" style={{ width: "100%" }}
                >
                  Send by email instead
                </button>

                <p className="text-center" style={{ margin: "6px 0 0", color: "var(--wtp-earth)", fontFamily: "var(--font-heading)", fontSize: 11, lineHeight: 1.8 }}>
                  Nothing is sent until you press send in WhatsApp or your mail app.
                  You will see the message first.
                </p>
              </div>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
