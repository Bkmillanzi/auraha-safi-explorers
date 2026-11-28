"use client";
import { useEffect, useRef, useState } from "react";
import { asset } from "@/lib/basePath";

function Counter({ target, suffix = "" }: Readonly<{ target: number; suffix?: string }>) {
  const [count, setCount] = useState(0);
  const ref = useRef<HTMLSpanElement>(null);
  const started = useRef(false);

  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting && !started.current) {
        started.current = true;
        const duration = 2000;
        const step = target / (duration / 16);
        let current = 0;
        const timer = setInterval(() => {
          current = Math.min(current + step, target);
          setCount(Math.floor(current));
          if (current >= target) clearInterval(timer);
        }, 16);
      }
    }, { threshold: 0.3 });
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, [target]);

  return <span ref={ref}>{count.toLocaleString()}{suffix}</span>;
}

const STATS = [
  { label: "Guests guided", value: 48000, suffix: "+" },
  { label: "Routes & itineraries", value: 120, suffix: "+" },
  { label: "Guides & mountain crew", value: 340, suffix: "+" },
  { label: "Years on the ground", value: 15, suffix: "" },
];

export default function StatsSection() {
  return (
    <section className="wtp-band">
      <div
        className="absolute inset-0"
        aria-hidden="true"
        style={{ opacity: 0.18 }}
      >
        <img
          src={asset("/photos/giraffe-pair.jpg")}
          alt=""
          className="w-full h-full object-cover"
          loading="lazy"
        />
      </div>

      <div className="relative" style={{ padding: "60px clamp(20px, 4vw, 40px) 66px" }}>
        <div className="wtp-section-inner">
          <div className="wtp-intro">
            <p className="wtp-kicker" style={{ color: "var(--wtp-secondary)" }}>Our impact</p>
            <h2 className="wtp-heading" style={{ color: "#fff" }}>Trusted by thousands of explorers</h2>
            <div className="wtp-ornament" aria-hidden="true">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.6}>
                <circle cx="12" cy="12" r="9" />
                <path d="m15.5 8.5-2 5-5 2 2-5 5-2Z" strokeLinejoin="round" />
              </svg>
            </div>
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-px mt-10" style={{ background: "rgba(255,255,255,.14)" }}>
            {STATS.map(stat => (
              <div key={stat.label} className="text-center" style={{ background: "var(--wtp-primary)", padding: "34px 18px" }}>
                <div
                  style={{
                    color: "var(--wtp-secondary)",
                    fontFamily: "var(--font-heading)",
                    fontSize: "clamp(28px, 3.4vw, 42px)",
                    fontWeight: 800,
                    letterSpacing: "-1px",
                    lineHeight: 1.1,
                  }}
                >
                  <Counter target={stat.value} suffix={stat.suffix} />
                </div>
                <p
                  style={{
                    margin: "10px 0 0",
                    color: "rgba(255,255,255,.76)",
                    fontFamily: "var(--font-heading)",
                    fontSize: 10,
                    fontWeight: 800,
                    letterSpacing: "1.8px",
                    textTransform: "uppercase",
                  }}
                >
                  {stat.label}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
