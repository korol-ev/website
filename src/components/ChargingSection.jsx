'use client';

import { useEffect, useRef, useState } from 'react';

function AnimatedPower({ powerText }) {
  const target = parseInt(powerText, 10);
  const [display, setDisplay] = useState(powerText);
  const ref = useRef(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || Number.isNaN(target)) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches || !('IntersectionObserver' in window)) {
      return;
    }

    const obs = new IntersectionObserver(
      (entries, observer) => {
        if (!entries[0]?.isIntersecting) return;
        observer.unobserve(el);

        const start = performance.now();
        const duration = 900;
        function step(now) {
          const t = Math.min(1, (now - start) / duration);
          const eased = 1 - Math.pow(1 - t, 3);
          setDisplay(`${Math.round(eased * target)} kW`);
          if (t < 1) requestAnimationFrame(step);
          else setDisplay(powerText);
        }
        requestAnimationFrame(step);
      },
      { threshold: 0.4 }
    );

    obs.observe(el);
    return () => obs.disconnect();
  }, [powerText, target]);

  return (
    <div className="station-card__power" ref={ref}>
      {display}
    </div>
  );
}

export function ChargingSection({ stations, charging, process, technology }) {
  return (
    <section className="section" id="charging">
      <div className="container">
        <div className="section-head reveal">
          <div>
            <span className="eyebrow">{stations.eyebrow}</span>
            <h2>{stations.title}</h2>
            <p className="sub">{stations.subtitle}</p>
          </div>
        </div>
        <div className="stations-grid">
          {stations.items.map((s) => {
            const imgSrc = s.imageUrl && !s.imageUrl.startsWith('/') ? `/${s.imageUrl}` : s.imageUrl;
            return (
              <article className="station-card reveal" key={s.title}>
                {imgSrc && (
                  <div className="station-card__img">
                    <img src={imgSrc} alt={`${s.title} ${s.power}`} loading="lazy" />
                  </div>
                )}
                <AnimatedPower powerText={s.power} />
                <div className="station-card__title">{s.title}</div>
                <div className="station-card__desc">{s.desc}</div>
              </article>
            );
          })}
        </div>

        <div className="section-head reveal" style={{ marginTop: '64px', marginBottom: '18px' }}>
          <div>
            <span className="eyebrow">{charging.eyebrow}</span>
            <h2>{charging.title}</h2>
            <p className="sub">{charging.subtitle}</p>
          </div>
        </div>
        <div className="charging-grid">
          {charging.items.map((c, idx) => (
            <article className="charge-card reveal" key={c.title}>
              <span className="charge-card__badge">{idx === 0 ? 'AC' : 'DC FAST'}</span>
              <h3>{c.title}</h3>
              <p>{c.text}</p>
              {c.linkLabel && <a href="#contact">{c.linkLabel}</a>}
            </article>
          ))}
        </div>

        <div className="section-head reveal" style={{ marginTop: '64px', marginBottom: '18px' }}>
          <div>
            <span className="eyebrow">{process.eyebrow}</span>
            <h2>{process.title}</h2>
          </div>
        </div>
        <div className="tech-grid">
          {process.items.map((p) => (
            <article className="tech-card reveal" key={p.title}>
              <span className="eyebrow">{p.eyebrow}</span>
              <h3>{p.title}</h3>
              <p>{p.text}</p>
            </article>
          ))}
        </div>

        <div className="section-head reveal" style={{ marginTop: '64px', marginBottom: '18px' }}>
          <div>
            <span className="eyebrow">{technology.eyebrow}</span>
            <h2>{technology.title}</h2>
          </div>
        </div>
        <div className="tech-grid">
          {technology.items.map((t) => (
            <article className="tech-card reveal" key={t.title}>
              <span className="eyebrow">{t.eyebrow}</span>
              <h3>{t.title}</h3>
              <p>{t.text}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
