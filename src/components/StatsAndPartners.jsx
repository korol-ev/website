export function StatsAndPartners({ stats, partners, features, interlude }) {
  const baseItems = partners?.items || [];
  let seq = [...baseItems];
  while (seq.length > 0 && seq.length < 6) {
    seq = seq.concat(baseItems);
  }
  const marqueeLoop = seq.concat(seq);

  return (
    <>
      <section className="stats-bar" aria-label="Network Highlights">
        <div className="container stats-bar__grid">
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
              <div style={{ textAlign: 'center', margin: '0 auto' }}>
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

      {interlude}

      <section className="section section--band" id="why-korol">
        <div className="container editorial-split">
          <div className="section-head reveal" style={{ marginBottom: 0 }}>
            <div>
              <span className="eyebrow">{features.eyebrow}</span>
              <h2>{features.title}</h2>
              <p className="sub">{features.subtitle}</p>
            </div>
          </div>

          <div className="editorial-list">
            {features.items.map((f, idx) => (
              <article className="editorial-row reveal" key={f.title}>
                <span className="editorial-row__num">0{idx + 1}</span>
                <div className="editorial-row__body">
                  <h3>{f.title}</h3>
                  <p>{f.text}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
