import Image from "next/image";
import { asset } from "@/lib/basePath";
import Link from "next/link";
import { destinationsHref, inquiryLinkPlain, WHATSAPP_URL, INQUIRY_EMAIL, ROUTES } from "@/lib/features";

export default function Footer() {
  return (
    <footer className="wtp-footer">
      <div className="wtp-footer-inner">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Brand card */}
          <div className="wtp-footer-card">
            <Image
              src={asset("/logo.png")}
              alt="Auraha Safi Explorers"
              width={0}
              height={0}
              sizes="100vw"
              style={{ height: "64px", width: "auto" }}
            />
            <p>
              Safaris and mountain journeys across northern Tanzania, from Kilimanjaro and
              Mount Meru to the Serengeti, Ngorongoro and the Zanzibar coast — planned in
              Arusha, run by people who live here.
            </p>
            <div className="wtp-footer-social">
              <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer" aria-label="WhatsApp">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8}>
                  <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6A19.79 19.79 0 0 1 2.12 4.18 2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.13.96.36 1.9.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.9.34 1.85.57 2.81.7A2 2 0 0 1 22 16.92Z" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </a>
              <a href={`mailto:${INQUIRY_EMAIL}`} aria-label="Email us">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8}>
                  <path d="M4 5h16v14H4z" strokeLinejoin="round" />
                  <path d="m4 7 8 6 8-6" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </a>
            </div>
          </div>

          <div>
            <h4>Destinations</h4>
            <ul className="space-y-2.5">
              <li><Link href={destinationsHref}>Serengeti National Park</Link></li>
              <li><Link href={destinationsHref}>Ngorongoro Crater</Link></li>
              <li><Link href={destinationsHref}>Tarangire baobabs</Link></li>
              <li><Link href={destinationsHref}>Mount Kilimanjaro</Link></li>
              <li><Link href={destinationsHref}>Zanzibar spice coast</Link></li>
              <li><Link href={destinationsHref}>Nyerere / Selous</Link></li>
            </ul>
          </div>

          <div>
            <h4>Safari packages</h4>
            <ul className="space-y-2.5">
              <li><Link href={ROUTES.packages}>7-day Serengeti migration</Link></li>
              <li><Link href={ROUTES.packages}>10-day bush to beach</Link></li>
              <li><Link href={ROUTES.packages}>8-day Kilimanjaro Lemosho</Link></li>
              <li><Link href={ROUTES.packages}>5-day northern highlights</Link></li>
              <li><Link href={ROUTES.packages}>4-day Selous river safari</Link></li>
              <li><a {...inquiryLinkPlain} style={{ color: "var(--wtp-secondary)" }}>Custom itinerary request</a></li>
            </ul>
          </div>

          <div>
            <h4>Plan your trip</h4>
            <ul className="space-y-2.5">
              <li><Link href={ROUTES.whyUs}>The 4x4 fleet standard</Link></li>
              <li><Link href={ROUTES.styles}>Safari styles &amp; camps</Link></li>
              <li><Link href={ROUTES.stays}>Where you will stay</Link></li>
              <li><Link href={ROUTES.faqs}>Migration timing guide</Link></li>
              <li><Link href={ROUTES.faqs}>Luggage &amp; flight rules</Link></li>
              <li><Link href={ROUTES.faqs}>Health &amp; visa advice</Link></li>
              <li><Link href={ROUTES.faqs}>Tipping guidelines</Link></li>
            </ul>
          </div>
        </div>

        {/* Contact strip */}
        <div className="wtp-footer-contact">
          <div>
            <h5>Write to us</h5>
            <a href={`mailto:${INQUIRY_EMAIL}`}>{INQUIRY_EMAIL}</a>
          </div>
          <div>
            <h5>Let&apos;s talk safari</h5>
            <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer">+255 658 402 886</a>
          </div>
          <div>
            <h5>Your journey, your way</h5>
            <p style={{ margin: "0 0 12px", fontSize: 11.5, color: "rgba(255,255,255,.78)" }}>Arusha, Tanzania</p>
            <a {...inquiryLinkPlain} className="wtp-btn wtp-btn--light">
              Send an enquiry
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.7} aria-hidden="true">
                <path d="M5 12h14M13 6l6 6-6 6" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </a>
          </div>
        </div>

        {/* Accreditations */}
        <div className="flex flex-wrap gap-2 pt-6">
          {["TATO member", "TANAPA licensed", "KPAP aligned", "AMREF evacuation partner"].map(badge => (
            <span
              key={badge}
              style={{
                padding: "6px 11px",
                border: "1px solid rgba(255,255,255,.18)",
                color: "rgba(255,255,255,.7)",
                fontFamily: "var(--font-heading)",
                fontSize: 9,
                fontWeight: 800,
                letterSpacing: "1.4px",
                textTransform: "uppercase",
              }}
            >
              {badge}
            </span>
          ))}
        </div>

        <div className="wtp-footer-bottom">
          <p>© {new Date().getFullYear()} Auraha Safi Explorers Ltd. Registered in Arusha, Tanzania.</p>
          <div className="flex gap-6">
            <Link href={ROUTES.faqs}>Terms &amp; booking conditions</Link>
            <Link href={ROUTES.faqs}>Privacy policy</Link>
            <Link href={ROUTES.whyUs}>Safety standards</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
