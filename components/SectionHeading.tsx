/**
 * The intro block that sits at the top of every section in the reference
 * design: a letter-spaced olive kicker, an uppercase brown heading, a small
 * gold compass ornament and an optional lede paragraph.
 */
export default function SectionHeading({
  kicker,
  title,
  lede,
  id,
}: Readonly<{ kicker: string; title: string; lede?: string; id?: string }>) {
  return (
    <div className="wtp-intro">
      <p className="wtp-kicker">{kicker}</p>
      <h2 className="wtp-heading" id={id}>{title}</h2>
      <div className="wtp-ornament" aria-hidden="true">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.6}>
          <circle cx="12" cy="12" r="9" />
          <path d="m15.5 8.5-2 5-5 2 2-5 5-2Z" strokeLinejoin="round" />
        </svg>
      </div>
      {lede && <p className="wtp-lede">{lede}</p>}
    </div>
  );
}
