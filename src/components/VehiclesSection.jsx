import Link from 'next/link';

function VehicleIcon({ index }) {
  const variant = index % 6;
  if (variant === 0) {
    return (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
        <path d="M3 14l1.5-5h11l3 3.5 2.5.8v2.7h-2" />
        <path d="M7 16h9" />
        <circle cx="6.5" cy="16.5" r="2.2" />
        <circle cx="17.5" cy="16.5" r="2.2" />
        <path d="M9 9v3M13 9v3" />
      </svg>
    );
  }
  if (variant === 1) {
    return (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
        <path d="M3 15l2-4.5h9l3.5 2.5L21 14v2h-2" />
        <path d="M8 16h8" />
        <circle cx="6.5" cy="16.5" r="2" />
        <circle cx="17.5" cy="16.5" r="2" />
      </svg>
    );
  }
  if (variant === 2) {
    return (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
        <path d="M13 3L7 13h5l-1 8 6-10h-5l1-8z" />
      </svg>
    );
  }
  if (variant === 3) {
    return (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
        <path d="M3 7h11v9H3z" />
        <path d="M14 10h4l3 3v3h-7" />
        <circle cx="7" cy="17" r="2" />
        <circle cx="17.5" cy="17" r="2" />
      </svg>
    );
  }
  if (variant === 4) {
    return (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
        <path d="M4 15h16" />
        <path d="M6 15l2-5h8l2 5" />
        <circle cx="7" cy="17" r="2" />
        <circle cx="17" cy="17" r="2" />
        <path d="M12 4v2M4.5 6.5l1.5 1.5M19.5 6.5L18 8" />
      </svg>
    );
  }
  return (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="5.5" cy="17.5" r="3" />
      <circle cx="18.5" cy="17.5" r="3" />
      <path d="M15 6h3l2 5h-7l-2 6H5.5" />
      <path d="M9 17.5l2.5-6.5H15" />
    </svg>
  );
}

export function VehiclesSection({ vehicles, buttonLabel }) {
  return (
    <section className="section section--band" id="vehicles">
      <div className="container">
        <div className="section-head reveal">
          <div>
            <span className="eyebrow">{vehicles.eyebrow}</span>
            <h2>{vehicles.title}</h2>
            <p className="sub">{vehicles.subtitle}</p>
          </div>
          <Link className="btn btn--outline" href="/contact">
            {buttonLabel}
          </Link>
        </div>

        <div className="roster">
          {vehicles.items.map((v, idx) => (
            <article className="roster__row reveal" key={v.name}>
              <div className="roster__left">
                <span className="roster__num">0{idx + 1}</span>
                <span className="roster__icon" aria-hidden="true">
                  <VehicleIcon index={idx} />
                </span>
                <h3>{v.name}</h3>
              </div>
              <p className="roster__desc">{v.desc}</p>
              <div className="roster__right">
                {v.tag && <span className="tag">{v.tag}</span>}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
