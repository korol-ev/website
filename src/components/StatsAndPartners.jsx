export function StatsAndPartners({ stats, partners, features }) {
  const baseItems = partners?.items || [];
  let seq = [...baseItems];
  while (seq.length > 0 && seq.length < 6) {
    seq = seq.concat(baseItems);
  }
  const marqueeLoop = seq.concat(seq);

  return (
    <>
      <section className="stats-bar" aria-label="Network Highlights">
        <div className="stats-bar__grid">
          {stats.map((s) => (
            <div className="stat" key={s.value}>
              <strong>{s.value}</strong>
              <span>{s.label}</span>
            </div>
          ))}
        </div>
      </section>

      {marqueeLoop.length > 0 && (
        <section className="partners-strip" aria-label="Trusted Partners">
          <div className="container">
            <div className="section-head">
              <div style={{ textAlign: 'center' }}>
                <span className="eyebrow">{partners.eyebrow}</span>
                <h2>{partners.title}</h2>
              </div>
            </div>
          </div>
          <div className="partners-marquee">
            <div className="partners-marquee__track">
              {marqueeLoop.map((p, idx) => (
                <span className="partner-logo__name" key={`${p.name}-${idx}`}>
                  {p.name}
                </span>
              ))}
            </div>
          </div>
        </section>
      )}

      <section className="section" id="why-korol">
        <div className="container">
          <div className="section-head reveal">
            <div>
              <span className="eyebrow">{features.eyebrow}</span>
              <h2>{features.title}</h2>
              <p className="sub">{features.subtitle}</p>
            </div>
          </div>
          <div className="features-grid">
            {features.items.map((f, idx) => (
              <article className="feat-card reveal" key={f.title}>
                <div className="feat-card__num">0{idx + 1}</div>
                <h3>{f.title}</h3>
                <p>{f.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
