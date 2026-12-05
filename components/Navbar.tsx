"use client";
import { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { asset } from "@/lib/basePath";
import { usePathname } from "next/navigation";
import { SHOW_DESTINATIONS, inquiryLink, WHATSAPP_URL, ROUTES } from "@/lib/features";
import site from "@/content/site.json";

const NAV_LINKS = [
  { name: "Home", href: ROUTES.home },
  { name: "Tanzania", href: ROUTES.tanzania },
  { name: "Safari packages", href: ROUTES.packages },
  { name: "Destinations", href: ROUTES.destinations },
  { name: "Safari styles", href: ROUTES.styles },
  { name: "Day trips", href: ROUTES.experiences },
  { name: "Where you stay", href: ROUTES.stays },
  { name: "Why us", href: ROUTES.whyUs },
  { name: "FAQs", href: ROUTES.faqs },
].filter(link => SHOW_DESTINATIONS || link.href !== ROUTES.destinations);

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    onScroll();
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      <header className={`wtp-header${scrolled ? " is-scrolled" : ""}`}>
        <div className="wtp-header-inner">
          {/* Brand */}
          <Link href="/" className="wtp-header-logo">
            <Image
              src={asset("/logo.png")}
              alt={site.brand}
              width={0}
              height={0}
              sizes="100vw"
              style={{ height: "62px", width: "auto" }}
              priority
            />
            <span className="wtp-header-wordmark">
              <b>{site.wordmarkTop}</b>
              <span>{site.wordmarkBottom}</span>
            </span>
          </Link>

          {/* Primary navigation */}
          <nav className="wtp-nav" aria-label="Primary">
            {NAV_LINKS.map(item => (
              <Link
                key={item.name}
                href={item.href}
                aria-current={pathname === item.href ? "page" : undefined}
                className={`wtp-nav-link${pathname === item.href ? " is-active" : ""}`}
              >
                {item.name}
              </Link>
            ))}
          </nav>

          {/* Actions */}
          <div className="wtp-header-actions">
            <a
              href={WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="wtp-header-phone"
            >
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} style={{ width: 14, height: 14 }}>
                <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6A19.79 19.79 0 0 1 2.12 4.18 2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.13.96.36 1.9.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.9.34 1.85.57 2.81.7A2 2 0 0 1 22 16.92Z" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
              {site.phone}
            </a>

            <a {...inquiryLink()} className="wtp-btn wtp-header-cta">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} style={{ width: 14, height: 14 }}>
                <path d="M4 5h16v14H4z" strokeLinecap="round" strokeLinejoin="round" />
                <path d="m4 7 8 6 8-6" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
              {site.headerCtaLabel}
            </a>

            <button
              type="button"
              className="lg:hidden grid place-items-center w-10 h-10 text-[#542006] cursor-pointer"
              onClick={() => setMenuOpen(!menuOpen)}
              aria-label="Toggle navigation"
              aria-expanded={menuOpen}
            >
              <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                {menuOpen ? (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M6 18L18 6M6 6l12 12" />
                ) : (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M4 7h16M4 12h16M4 17h16" />
                )}
              </svg>
            </button>
          </div>
        </div>

        {/* Mobile drawer */}
        {menuOpen && (
          <div
            className="wtp-mobile-nav lg:hidden bg-[#FAF7EF] px-6 py-4"
            style={{ borderTop: "3px solid #CC9138", boxShadow: "0 12px 28px rgba(48,40,32,.16)" }}
          >
            {NAV_LINKS.map(item => (
              <Link
                key={item.name}
                href={item.href}
                aria-current={pathname === item.href ? "page" : undefined}
                className={`wtp-nav-link${pathname === item.href ? " is-active" : ""}`}
                onClick={() => setMenuOpen(false)}
              >
                {item.name}
              </Link>
            ))}
            <div className="pt-3 flex flex-col gap-2.5" style={{ borderTop: "1px solid var(--wtp-line)" }}>
              <a
                href={WHATSAPP_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="wtp-btn wtp-btn--ghost"
                onClick={() => setMenuOpen(false)}
              >
                WhatsApp {site.phone}
              </a>
              <a
                {...inquiryLink()}
                onClick={() => {
                  inquiryLink().onClick?.();
                  setMenuOpen(false);
                }}
                className="wtp-btn"
              >
                {site.headerCtaLabel}
              </a>
            </div>
          </div>
        )}
      </header>
      <div style={{ height: "var(--header-height)" }} aria-hidden="true" />
    </>
  );
}
