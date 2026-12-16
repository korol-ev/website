'use client';

import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

export function ScrollInterlude({
  eyebrow,
  title,
  text,
  tag,
  align = 'left',
  compact = false
}) {
  const wrapRef = useRef(null);
  const blockRef = useRef(null);

  useEffect(() => {
    const wrap = wrapRef.current;
    const block = blockRef.current;
    if (!wrap || !block) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    gsap.registerPlugin(ScrollTrigger);

    const ctx = gsap.context(() => {
      gsap
        .timeline({
          scrollTrigger: {
            trigger: wrap,
            start: 'top 84%',
            end: 'bottom 18%',
            scrub: true
          }
        })
        .fromTo(
          block,
          { opacity: 0, y: 48 },
          { opacity: 1, y: 0, duration: 0.28, ease: 'power2.out' }
        )
        .to(block, { opacity: 1, y: -12, duration: 0.42, ease: 'none' })
        .to(block, { opacity: 0, y: -44, duration: 0.3, ease: 'power1.in' });
    }, wrapRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={wrapRef}
      className={`scroll-interlude scroll-interlude--${align}${compact ? ' scroll-interlude--compact' : ''}`}
      aria-label={title}
    >
      <div className="container">
        <div ref={blockRef} className="scroll-interlude__block">
          <div className="scroll-interlude__meta">
            <span className="eyebrow">{eyebrow}</span>
            {tag && <span className="scroll-interlude__tag">{tag}</span>}
          </div>
          <h2 className="scroll-interlude__title">{title}</h2>
          <p className="scroll-interlude__text">{text}</p>
        </div>
      </div>
    </section>
  );
}
