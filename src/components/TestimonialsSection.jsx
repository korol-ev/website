'use client';

import { useRef } from 'react';

/**
 * Renders the "What our users say" horizontal testimonial carousel.
 */
export function TestimonialsSection({ testimonials }) {
  const trackRef = useRef(null);

  if (!testimonials || !testimonials.items?.length) return null;

  const scrollTrack = (direction) => {
    const el = trackRef.current;
    if (!el) return;
    el.scrollBy({ left: direction * el.clientWidth * 0.8, behavior: 'smooth' });
  };

  return (
    <section className="section section--alt" id="voices">
      <div className="container">
        <div className="section-head voices-head reveal">
          <div>
            <span className="eyebrow">{testimonials.eyebrow}</span>
            <h2>{testimonials.title}</h2>
          </div>
          <div className="voices-arrows">
            <button
              type="button"
              className="voices-arrow"
              aria-label="Previous"
              onClick={() => scrollTrack(-1)}
            >
              ←
            </button>
            <button
              type="button"
              className="voices-arrow"
              aria-label="Next"
              onClick={() => scrollTrack(1)}
            >
              →
            </button>
          </div>
        </div>

        <div className="voices-track" ref={trackRef}>
          {testimonials.items.map((t, idx) => (
            <blockquote className="pull-quote voices-card reveal" key={`${t.name}-${idx}`}>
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
