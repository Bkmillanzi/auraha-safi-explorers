import Link from "next/link";

/**
 * The "Explore all …" button the reference design puts at the foot of each
 * home-page section, sending the visitor to that section's own page. Sections
 * render it only when a href is passed, so the dedicated pages don't repeat it.
 */
export default function SectionMore({
  href,
  label,
}: Readonly<{ href?: string; label?: string }>) {
  if (!href) return null;
  return (
    <div className="wtp-action">
      <Link href={href} className="wtp-btn wtp-btn--lg">
        {label ?? "Explore all"}
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.7} aria-hidden="true">
          <path d="M5 12h14M13 6l6 6-6 6" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </Link>
    </div>
  );
}
