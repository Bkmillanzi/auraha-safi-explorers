/**
 * The pillar icons, keyed by name.
 *
 * They live here rather than in content/why-us.json because JSON cannot hold
 * SVG paths safely, and because the client picks from a set rather than
 * drawing one. The editor at /admin offers exactly these keys.
 */

const ICONS: Record<string, React.ReactNode> = {
  shield: (
    <>
      <path d="M12 3 4 6v5.5c0 4.6 3.3 8.3 8 9.5 4.7-1.2 8-4.9 8-9.5V6l-8-3Z" strokeLinejoin="round" />
      <path d="m9 12 2 2 4-4" strokeLinecap="round" strokeLinejoin="round" />
    </>
  ),
  vehicle: (
    <>
      <path d="M3 16h18M5 16l1.6-5.2A2 2 0 0 1 8.5 9.4h7a2 2 0 0 1 1.9 1.4L19 16" strokeLinecap="round" strokeLinejoin="round" />
      <circle cx="7.5" cy="18" r="1.6" />
      <circle cx="16.5" cy="18" r="1.6" />
    </>
  ),
  guide: (
    <>
      <circle cx="12" cy="8" r="3.4" />
      <path d="M4.5 20a7.5 7.5 0 0 1 15 0" strokeLinecap="round" />
    </>
  ),
  receipt: (
    <>
      <path d="M6 3h12v18l-3-2-3 2-3-2-3 2V3Z" strokeLinejoin="round" />
      <path d="m9.5 13 5-5" strokeLinecap="round" />
    </>
  ),
  heart: <path d="M12 20s-7-4.3-7-9a4 4 0 0 1 7-2.6A4 4 0 0 1 19 11c0 4.7-7 9-7 9Z" strokeLinejoin="round" />,
  clock: (
    <>
      <circle cx="12" cy="12" r="9" />
      <path d="M12 7v5l3 2" strokeLinecap="round" strokeLinejoin="round" />
    </>
  ),
  compass: (
    <>
      <circle cx="12" cy="12" r="9" />
      <path d="m15.5 8.5-2 5-5 2 2-5 5-2Z" strokeLinejoin="round" />
    </>
  ),
  mountain: <path d="M3 19 10 7l4 6 2-3 5 9H3Z" strokeLinejoin="round" />,
  leaf: (
    <>
      <path d="M20 4c0 8-5 12-11 12H5c0-8 5-12 11-12h4Z" strokeLinejoin="round" />
      <path d="M5 20c3-6 7-9 12-11" strokeLinecap="round" />
    </>
  ),
};

/** The keys the editor offers, in the order it shows them. */
export const ICON_KEYS = Object.keys(ICONS);

export default function PillarIcon({ name }: Readonly<{ name: string }>) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.6} aria-hidden="true">
      {ICONS[name] ?? ICONS.compass}
    </svg>
  );
}
