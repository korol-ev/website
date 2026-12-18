import Link from 'next/link';

export function AboutSection({ about, cta }) {
  return (
    <>
      <section className="section section--band" id="about">
        <div className="container">
          <div className="section-head reveal">
            <div>
              <span className="eyebrow">{about.hero.eyebrow}</span>
              <h2>{about.hero.title}</h2>
              <p className="sub">{about.hero.subtitle}</p>
            </div>
          </div>
          <div className="editorial-columns">
            {about.hero.values.map((v) => (
              <article className="editorial-col reveal" key={v.title}>
                <span className="eyebrow">{v.eyebrow}</span>
                <h3>{v.title}</h3>
                <p>{v.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="cta-band" aria-label="KOROL Mission">
        <div className="cta-band__glow" aria-hidden="true" />
        <div className="container cta-band__inner reveal">
          <span className="eyebrow">{about.mission.eyebrow}</span>
          <h2>{about.mission.title}</h2>
          <p>{about.mission.text}</p>
          <div className="btn-group">
            <Link className="btn btn--lg" href="/contact">
              {cta.button1Label}
            </Link>
            <Link className="btn btn--lg btn--outline" href="/charging">
              {cta.button2Label}
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
