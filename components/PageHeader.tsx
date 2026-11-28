import Link from "next/link";

/**
 * The banner that opens every inner page: a deep-brown band carrying the
 * section kicker, the page title and a breadcrumb back to the home page.
 */
export default function PageHeader({
  kicker,
  title,
  lede,
  image,
}: Readonly<{ kicker: string; title: string; lede?: string; image?: string }>) {
  return (
    <section className="wtp-page-header">
      {image && (
        <>
          <img src={image} alt="" className="wtp-page-header-image" loading="eager" />
          <span className="wtp-page-header-veil" />
        </>
      )}
      <div className="wtp-page-header-inner">
        <p className="wtp-kicker" style={{ color: "var(--wtp-secondary)" }}>{kicker}</p>
        <h1 className="wtp-page-title">{title}</h1>
        {lede && <p className="wtp-page-lede">{lede}</p>}
        <nav className="wtp-breadcrumb" aria-label="Breadcrumb">
          <Link href="/">Home</Link>
          <span aria-hidden="true">/</span>
          <span>{title}</span>
        </nav>
      </div>
    </section>
  );
}
