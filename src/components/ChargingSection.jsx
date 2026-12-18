'use client';

import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';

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
    <div className="station-tier__power" ref={ref}>
      {display}
    </div>
  );
}

export function ChargingSection({ stations, charging, process, technology }) {
  return (
    <section className="section section--band" id="charging">
      <div className="container">
        <div className="section-head reveal">
          <div>
            <span className="eyebrow">{stations.eyebrow}</span>
            <h2>{stations.title}</h2>
            <p className="sub">{stations.subtitle}</p>
          </div>
        </div>

        <div className="stations-showcase">
          {stations.items.map((s) => {
            const imgSrc = s.imageUrl && !s.imageUrl.startsWith('/') ? `/${s.imageUrl}` : s.imageUrl;
            return (
              <article className="station-tier reveal" key={s.title}>
                {imgSrc && (
                  <div className="station-tier__pedestal">
                    <img src={imgSrc} alt={`${s.title} ${s.power}`} loading="lazy" />
                  </div>
                )}
                <AnimatedPower powerText={s.power} />
                <div className="station-tier__title">{s.title}</div>
                <div className="station-tier__desc">{s.desc}</div>
              </article>
            );
          })}
        </div>

        <div id="solutions" className="section-head reveal" style={{ marginTop: '88px', marginBottom: '28px' }}>
          <div>
            <span className="eyebrow">{charging.eyebrow}</span>
            <h2>{charging.title}</h2>
            <p className="sub">{charging.subtitle}</p>
          </div>
        </div>
        <div className="split-columns">
          {charging.items.map((c) => {
            const isAc = c.title.toLowerCase().includes('ac');
            return (
              <article className="split-column reveal" key={c.title}>
                <span className="charge-badge">{isAc ? 'AC' : 'DC FAST'}</span>
                <h3>{c.title}</h3>
                <p>{c.text}</p>
                {c.linkLabel && (
                  <Link className="text-link" href="/contact">
                    {c.linkLabel}
                  </Link>
                )}
              </article>
            );
          })}
        </div>

        <div id="solutions" className="section-head reveal" style={{ marginTop: '88px', marginBottom: '28px' }}>
          <div>
            <span className="eyebrow">{process.eyebrow}</span>
            <h2>{process.title}</h2>
          </div>
        </div>
        <div className="timeline-track">
          {process.items.map((p, idx) => (
            <article className="timeline-step reveal" key={p.title}>
              <div className="timeline-step__node" aria-hidden="true">
                <span>0{idx + 1}</span>
              </div>
              <span className="eyebrow">{p.eyebrow}</span>
              <h3>{p.title}</h3>
              <p>{p.text}</p>
            </article>
          ))}
        </div>

        <div id="solutions" className="section-head reveal" style={{ marginTop: '88px', marginBottom: '28px' }}>
          <div>
            <span className="eyebrow">{technology.eyebrow}</span>
            <h2>{technology.title}</h2>
          </div>
        </div>
        <div className="editorial-columns">
          {technology.items.map((t) => (
            <article className="editorial-col reveal" key={t.title}>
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
