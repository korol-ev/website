'use client';

import { useState } from 'react';

export function AppShowcase({ app }) {
  const [sessionActive, setSessionActive] = useState(false);

  return (
    <section className="section section--band" id="app">
      <div className="container app-grid">
        <div className="phone reveal">
          <div className="phone__top" aria-hidden="true" />
          <span className="eyebrow">{app.phoneEyebrow}</span>
          <h3>{app.phoneTitle}</h3>
          <p className="phone__desc">{app.phoneDesc}</p>
          <div className="app-map" aria-hidden="true">
            <span className="app-pin" />
          </div>
          <div className="phone__station">{app.phoneStation}</div>
          <div className="phone__station-type">
            {sessionActive ? '184 kW Live · Cyan Port Locked · 78% SoC' : app.phoneStationType}
          </div>
          <button
            type="button"
            className={`phone__btn${sessionActive ? ' is-active' : ''}`}
            onClick={() => setSessionActive((prev) => !prev)}
          >
            {sessionActive ? 'End live charge demo' : app.phoneButton}
          </button>
        </div>

        <div className="reveal">
          <span className="eyebrow">{app.eyebrow}</span>
          <h2>{app.title}</h2>
          <p className="sub">{app.subtitle}</p>
          <div className="app-benefits">
            {app.benefits.map((b) => (
              <div className="benefit" key={b.title}>
                <span className="benefit__check" aria-hidden="true">✓</span>
                <p>
                  <strong>{b.title}</strong>
                  {b.text}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
