export function StatsAndPartners({ stats, partners, features, interlude }) {
  const baseItems = partners?.items || [];
  const totalSlots = Math.max(12, baseItems.length);
  const wheelItems = Array.from({ length: totalSlots }, (_, idx) => {
    if (idx < baseItems.length) {
      return baseItems[idx];
    }
    return { name: 'Your logo', logoUrl: '', isPlaceholder: true };
  });

  return (
    <>
      <section className="stats-partners" aria-label="Network Highlights and Trusted Partners">
        <div className="container stats-partners__grid">
          <div className="stats-bar__grid" aria-label="Network Highlights">
            {stats.map((s, idx) => (
              <div className="stat" key={s.value}>
                <div className="stat__top">
                  <span className="stat__idx">0{idx + 1}</span>
                  <span className="stat__dot" aria-hidden="true" />
                </div>
                <strong>{s.value}</strong>
                <span className="stat__label">{s.label}</span>
              </div>
            ))}
          </div>

          {wheelItems.length > 0 && (
            <div className="partners-wheel-wrap" aria-label="Trusted Partners">
              <div className="partners-wheel">
                <div className="partners-wheel__glow" aria-hidden="true" />
                <div className="partners-wheel__heading">
                  {partners.eyebrow && <span className="eyebrow">{partners.eyebrow}</span>}
                  <h2>
                    {partners.title}{' '}
                    <span className="partners-wheel__heart" aria-hidden="true">♥</span>
                  </h2>
                </div>

                <div className="partners-wheel__ring">
                  {wheelItems.map((p, idx) => {
                    const angle = (360 / wheelItems.length) * idx;
                    return (
                      <div
                        className={`partners-wheel__card${p.isPlaceholder ? ' is-placeholder' : ''}`}
                        key={`${p.name}-${idx}`}
                        style={{ '--orbit-angle': `${angle}deg` }}
                      >
                        {p.logoUrl ? (
                          <div className="partners-wheel__brand">
                            <img src={p.logoUrl} alt={p.name} width={24} height={24} />
                            <span>{p.name}</span>
                          </div>
                        ) : (
                          <span className="partners-wheel__placeholder">{p.name}</span>
                        )}
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          )}
        </div>
      </section>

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
