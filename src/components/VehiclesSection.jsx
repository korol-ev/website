function VehicleIcon({ index }) {
  const variant = index % 3;
  if (variant === 0) {
    return (
      <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="5.5" cy="17.5" r="3.5" />
        <circle cx="18.5" cy="17.5" r="3.5" />
        <path d="M15 6h3l2 5h-7l-2 6H5.5" />
        <path d="M9 17.5l2.5-6.5H15" />
      </svg>
    );
  }
  if (variant === 1) {
    return (
      <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="6" cy="17" r="3" />
        <circle cx="18" cy="17" r="3" />
        <path d="M6 17h9l2-7h-4" />
        <path d="M15 7h3l2 3" />
      </svg>
    );
  }
  return (
    <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="5" cy="17" r="2.5" />
      <circle cx="12" cy="17" r="2.5" />
      <circle cx="19" cy="17" r="2.5" />
      <path d="M5 14.5l4-5.5h6l4 5.5" />
    </svg>
  );
}

export function VehiclesSection({ vehicles, buttonLabel }) {
  return (
    <section className="section section--alt" id="vehicles">
      <div className="container">
        <div className="section-head reveal">
          <div>
            <span className="eyebrow">{vehicles.eyebrow}</span>
            <h2>{vehicles.title}</h2>
            <p className="sub">{vehicles.subtitle}</p>
          </div>
          <a className="btn btn--outline" href="#contact">
            {buttonLabel}
          </a>
        </div>
        <div className="vehicles-grid">
          {vehicles.items.map((v, idx) => (
            <article className="vehicle reveal" key={v.name}>
              <div className="vehicle__art">
                <span className="vehicle__code">0{idx + 1}</span>
                <div className="vehicle__icon-wrap" aria-hidden="true">
                  <VehicleIcon index={idx} />
                </div>
              </div>
              <div className="vehicle__body">
                <div>
                  <h3>{v.name}</h3>
                  <p>{v.desc}</p>
                </div>
                {v.tag && <span className="tag">{v.tag}</span>}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
