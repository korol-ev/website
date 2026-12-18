import Link from 'next/link';

export function BusinessSection({ business, testimonials }) {
  return (
    <section className="section section--band" id="business">
      <div className="container">
        <div className="section-head reveal">
          <div>
            <span className="eyebrow">{business.eyebrow}</span>
            <h2>{business.title}</h2>
            <p className="sub">{business.subtitle}</p>
          </div>
          <Link className="btn" href="/contact">
            Become a partner
          </Link>
        </div>

        <div className="benefit-columns">
          {business.benefits.map((b) => (
            <div className="benefit-row reveal" key={b.title}>
              <span className="benefit__check" aria-hidden="true">✓</span>
              <p>
                <strong>{b.title}</strong>
                {b.text}
              </p>
            </div>
          ))}
        </div>

        <div className="section-head reveal" style={{ marginTop: '84px', marginBottom: '28px' }}>
          <div>
            <span className="eyebrow">{testimonials.eyebrow}</span>
            <h2>{testimonials.title}</h2>
          </div>
        </div>
        <div className="pull-quotes">
          {testimonials.items.map((t, idx) => (
            <blockquote className="pull-quote reveal" key={`${t.name}-${idx}`}>
              <span className="pull-quote__mark" aria-hidden="true">“</span>
              <p>{t.quote}</p>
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
