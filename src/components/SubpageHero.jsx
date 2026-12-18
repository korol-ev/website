import Link from 'next/link';

/**
 * Reusable atmospheric hero banner for non-home subpages.
 */
export function SubpageHero({ crumb, eyebrow, title, subtitle, actionHref, actionLabel }) {
  return (
    <section className="subpage-hero" aria-label={crumb}>
      <div className="subpage-hero__bg" aria-hidden="true" />
      <div className="container subpage-hero__inner">
        <nav className="subpage-hero__crumb" aria-label="Breadcrumb">
          <Link href="/">Home</Link>
          <span aria-hidden="true">/</span>
          <span>{crumb}</span>
        </nav>

        {eyebrow && (
          <div className="subpage-hero__badge">
            <span className="subpage-hero__dot" aria-hidden="true" />
            <span>{eyebrow}</span>
          </div>
        )}

        <h1>{title}</h1>
        {subtitle && <p className="subpage-hero__sub">{subtitle}</p>}

        {actionHref && actionLabel && (
          <div className="subpage-hero__actions">
            <Link className="btn btn--lg" href={actionHref}>
              {actionLabel}
            </Link>
          </div>
        )}
      </div>
    </section>
  );
}
