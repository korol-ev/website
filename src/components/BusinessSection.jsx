export function BusinessSection({ business, testimonials }) {
  return (
    <section className="section section--alt" id="business">
      <div className="container">
        <div className="section-head reveal">
          <div>
            <span className="eyebrow">{business.eyebrow}</span>
            <h2>{business.title}</h2>
            <p className="sub">{business.subtitle}</p>
          </div>
          <a className="btn" href="#contact">
            Discuss Your Site →
          </a>
        </div>

        <div className="app-benefits" style={{ marginTop: 0 }}>
          {business.benefits.map((b) => (
            <div className="benefit reveal" key={b.title}>
              <span className="benefit__check" aria-hidden="true">✓</span>
              <p>
                <strong>{b.title}</strong>
                {b.text}
              </p>
            </div>
          ))}
        </div>

        <div className="section-head reveal" style={{ marginTop: '68px', marginBottom: '18px' }}>
          <div>
            <span className="eyebrow">{testimonials.eyebrow}</span>
            <h2>{testimonials.title}</h2>
          </div>
        </div>
        <div className="testimonials-grid">
          {testimonials.items.map((t) => (
            <blockquote className="quote reveal" key={t.name}>
              <p>“{t.quote}”</p>
              <div className="quote__who">
                <div className="avatar" aria-hidden="true">
                  {t.initials}
                </div>
                <div>
                  <span className="quote__name">{t.name}</span>
                  <span className="quote__role">{t.role}</span>
                </div>
              </div>
            </blockquote>
          ))}
        </div>
      </div>
    </section>
  );
}
