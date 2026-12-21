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

export function ChargingSection({ stations, products, hideStations, homePreview, charging, process, technology }) {
  const [activeSeries, setActiveSeries] = useState('All');
  const [currentIndex, setCurrentIndex] = useState(0);
  const [direction, setDirection] = useState('next');
  const [isSpecsOpen, setIsSpecsOpen] = useState(false);
  const [selectedHomeIdx, setSelectedHomeIdx] = useState(null);

  const hasProducts = Boolean(products?.items?.length);
  const seriesTabs = hasProducts
    ? ['All', ...Array.from(new Set(products.items.map((item) => item.series)))]
    : [];
  const filteredProducts = hasProducts
    ? activeSeries === 'All'
      ? products.items
      : products.items.filter((item) => item.series === activeSeries)
    : [];

  const safeIndex =
    filteredProducts.length > 0 ? Math.min(currentIndex, filteredProducts.length - 1) : 0;
  const currentProduct = filteredProducts[safeIndex] || null;

  const handlePrev = () => {
    if (filteredProducts.length <= 1) return;
    setDirection('prev');
    setIsSpecsOpen(false);
    setCurrentIndex((prev) => (prev - 1 + filteredProducts.length) % filteredProducts.length);
  };

  const handleNext = () => {
    if (filteredProducts.length <= 1) return;
    setDirection('next');
    setIsSpecsOpen(false);
    setCurrentIndex((prev) => (prev + 1) % filteredProducts.length);
  };

  const handleSelectIndex = (idx) => {
    if (idx === safeIndex) return;
    setDirection(idx > safeIndex ? 'next' : 'prev');
    setIsSpecsOpen(false);
    setCurrentIndex(idx);
  };

  const currentImgSrc =
    currentProduct?.imageUrl && !currentProduct.imageUrl.startsWith('/')
      ? `/${currentProduct.imageUrl}`
      : currentProduct?.imageUrl;

  return (
    <section className="section section--band" id="charging">
      <div className="container">
        {hideStations ? null : hasProducts && currentProduct ? (
          <>
            <div className="section-head">
              <div>
                <span className="eyebrow">{products.eyebrow}</span>
                <h2>{products.title}</h2>
                <p className="sub">{products.subtitle}</p>
              </div>
              <div className="charger-filter" role="tablist" aria-label="Charger series filter">
                {seriesTabs.map((series) => (
                  <button
                    key={series}
                    type="button"
                    role="tab"
                    aria-selected={activeSeries === series}
                    className={`charger-filter__tab${activeSeries === series ? ' is-active' : ''}`}
                    onClick={() => {
                      setActiveSeries(series);
                      setCurrentIndex(0);
                      setDirection('next');
                      setIsSpecsOpen(false);
                    }}
                  >
                    {series}
                  </button>
                ))}
              </div>
            </div>

            <div
              className="charger-spotlight"
              onKeyDown={(e) => {
                if (e.key === 'ArrowRight') {
                  e.preventDefault();
                  handleNext();
                } else if (e.key === 'ArrowLeft') {
                  e.preventDefault();
                  handlePrev();
                }
              }}
            >
              <article
                key={`${currentProduct.id}-${direction}`}
                className={`charger-card charger-spotlight__card charger-spotlight__card--${direction}${
                  isSpecsOpen ? ' is-open' : ''
                }`}
                tabIndex={0}
                onClick={(e) => {
                  if (e.target.closest('a')) return;
                  setIsSpecsOpen((prev) => !prev);
                }}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    if (e.target.closest('a')) return;
                    e.preventDefault();
                    setIsSpecsOpen((prev) => !prev);
                  }
                }}
              >
                <div className="charger-card__front charger-spotlight__front">
                  <div className="charger-spotlight__media">
                    <div className="charger-card__top">
                      <span className="charger-card__series">{currentProduct.series}</span>
                      <span className="charger-card__hint">Hover for specs</span>
                    </div>

                    {currentImgSrc && (
                      <div className="station-tier__pedestal charger-spotlight__pedestal">
                        <img
                          src={currentImgSrc}
                          alt={`${currentProduct.name} ${currentProduct.power}`}
                        />
                      </div>
                    )}
                  </div>

                  <div className="charger-spotlight__info">
                    <div className="charger-spotlight__counter">
                      Product {String(safeIndex + 1).padStart(2, '0')} of{' '}
                      {String(filteredProducts.length).padStart(2, '0')}
                    </div>
                    <div className="station-tier__power charger-spotlight__power">
                      {currentProduct.power}
                    </div>
                    <h3 className="charger-card__name charger-spotlight__name">
                      {currentProduct.name}
                    </h3>
                    <p className="station-tier__desc charger-spotlight__desc">
                      {currentProduct.summary}
                    </p>
                    <div className="charger-spotlight__quick-tags">
                      {currentProduct.specs?.slice(0, 3).map((spec) => (
                        <span className="charger-spotlight__tag" key={spec.label}>
                          <strong>{spec.label}:</strong> {spec.value}
                        </span>
                      ))}
                    </div>
                    <div className="charger-spotlight__prompt">
                      Hover over card for full technical specifications →
                    </div>
                  </div>
                </div>

                <div
                  className="charger-card__overlay charger-spotlight__overlay"
                  aria-label={`${currentProduct.name} specifications`}
                >
                  <div className="charger-card__overlay-head">
                    <div>
                      <span className="charger-card__series">{currentProduct.series}</span>
                      <h3 className="charger-card__name">{currentProduct.name}</h3>
                    </div>
                    <span className="charger-card__power-pill">{currentProduct.power}</span>
                  </div>

                  <dl className="charger-card__specs charger-spotlight__specs">
                    {currentProduct.specs?.map((spec) => (
                      <div className="charger-card__spec-row" key={spec.label}>
                        <dt>{spec.label}</dt>
                        <dd>{spec.value}</dd>
                      </div>
                    ))}
                  </dl>

                  <div className="charger-card__overlay-foot">
                    <Link className="text-link" href="/contact">
                      Enquire for deployment →
                    </Link>
                  </div>
                </div>
              </article>

              <div className="charger-spotlight__nav">
                <button
                  type="button"
                  className="charger-nav-btn"
                  onClick={handlePrev}
                  disabled={filteredProducts.length <= 1}
                  aria-label="Previous product"
                >
                  ← Prev
                </button>

                <div className="charger-spotlight__dots" role="tablist" aria-label="Select product">
                  {filteredProducts.map((item, idx) => (
                    <button
                      key={item.id}
                      type="button"
                      role="tab"
                      aria-selected={idx === safeIndex}
                      aria-label={`Show ${item.name}`}
                      className={`charger-dot${idx === safeIndex ? ' is-active' : ''}`}
                      onClick={() => handleSelectIndex(idx)}
                    >
                      <span className="charger-dot__label">{item.name}</span>
                    </button>
                  ))}
                </div>

                <button
                  type="button"
                  className="charger-nav-btn charger-nav-btn--next"
                  onClick={handleNext}
                  disabled={filteredProducts.length <= 1}
                  aria-label="Next product"
                >
                  Next →
                </button>
              </div>
            </div>
          </>
        ) : (
          <>
            <div className="section-head">
              <div>
                <span className="eyebrow">{stations.eyebrow}</span>
                <h2>{stations.title}</h2>
                <p className="sub">{stations.subtitle}</p>
              </div>
            </div>

            {(() => {
              const homeItems = stations.items.slice(0, 3);
              const activeHomeItem =
                selectedHomeIdx !== null ? homeItems[selectedHomeIdx] : null;
              const homeSpecsMap = [
                {
                  tag: '[ ULTRA_FAST_DC ]',
                  output: '240 kW Ultra-Fast DC',
                  connector: 'Dual CCS2 Charging Guns',
                  enclosure: 'IP54 / IK10 Ruggedized Industrial Steel'
                },
                {
                  tag: '[ HIGH_POWER_DC ]',
                  output: '180 kW Fast DC',
                  connector: 'Dual CCS2 Charging Guns',
                  enclosure: 'IP54 / IK10 Ruggedized Industrial Steel'
                },
                {
                  tag: '[ RAPID_DC_SERIES ]',
                  output: '120 kW Standard DC',
                  connector: 'Dual CCS2 Charging Guns',
                  enclosure: 'IP54 / IK10 Ruggedized Industrial Steel'
                }
              ];

              if (activeHomeItem) {
                const activeMeta = homeSpecsMap[selectedHomeIdx] || homeSpecsMap[0];
                const activeImg =
                  activeHomeItem.imageUrl && !activeHomeItem.imageUrl.startsWith('/')
                    ? `/${activeHomeItem.imageUrl}`
                    : activeHomeItem.imageUrl;

                return (
                  <div className="home-product-expanded" key={activeHomeItem.title}>
                    <div className="home-product-expanded__inner">
                      {/* Left collapsed vertical rails for earlier items */}
                      {homeItems.map((item, idx) => {
                        if (idx >= selectedHomeIdx) return null;
                        return (
                          <button
                            key={item.title}
                            type="button"
                            className="home-product-rail"
                            onClick={() => setSelectedHomeIdx(idx)}
                            aria-label={`Inspect ${item.title}`}
                          >
                            <span className="home-product-rail__label">• {item.title}</span>
                            <span className="home-product-rail__plus">+</span>
                          </button>
                        );
                      })}

                      {/* Active expanded 3-part panel */}
                      <div className="home-product-stage">
                        <button
                          type="button"
                          className="home-product-stage__close"
                          onClick={() => setSelectedHomeIdx(null)}
                          aria-label="Close product details"
                        >
                          ✕
                        </button>

                        <div className="home-product-stage__left">
                          <span className="home-product-stage__tag">{activeMeta.tag}</span>
                          <h3 className="home-product-stage__title">{activeHomeItem.title}</h3>
                          <p className="home-product-stage__desc">{activeHomeItem.desc}</p>
                          <Link className="home-product-stage__link" href="/charging">
                            VIEW FULL RANGE <span>—</span>
                          </Link>
                        </div>

                        <div className="home-product-stage__center">
                          {activeImg && (
                            <img
                              src={activeImg}
                              alt={`${activeHomeItem.title} ${activeHomeItem.power}`}
                            />
                          )}
                        </div>

                        <div className="home-product-stage__right">
                          <div className="home-product-stage__specs-head">
                            TECHNICAL SPECIFICATIONS
                          </div>

                          <div className="home-product-stage__spec">
                            <span className="home-product-stage__spec-label">OUTPUT</span>
                            <strong className="home-product-stage__spec-val">
                              {activeMeta.output}
                            </strong>
                          </div>

                          <div className="home-product-stage__spec">
                            <span className="home-product-stage__spec-label">CONNECTOR</span>
                            <strong className="home-product-stage__spec-val">
                              {activeMeta.connector}
                            </strong>
                          </div>

                          <div className="home-product-stage__spec">
                            <span className="home-product-stage__spec-label">ENCLOSURE</span>
                            <strong className="home-product-stage__spec-val">
                              {activeMeta.enclosure}
                            </strong>
                          </div>
                        </div>
                      </div>

                      {/* Right collapsed vertical rails for remaining items */}
                      {homeItems.map((item, idx) => {
                        if (idx <= selectedHomeIdx) return null;
                        return (
                          <button
                            key={item.title}
                            type="button"
                            className="home-product-rail"
                            onClick={() => setSelectedHomeIdx(idx)}
                            aria-label={`Inspect ${item.title}`}
                          >
                            <span className="home-product-rail__label">• {item.title}</span>
                            <span className="home-product-rail__plus">+</span>
                          </button>
                        );
                      })}
                    </div>
                  </div>
                );
              }

              return (
                <div className="stations-showcase stations-showcase--three">
                  {homeItems.map((s, idx) => {
                    const imgSrc =
                      s.imageUrl && !s.imageUrl.startsWith('/') ? `/${s.imageUrl}` : s.imageUrl;
                    return (
                      <article
                        className="station-tier station-tier--interactive"
                        key={s.title}
                        role="button"
                        tabIndex={0}
                        onClick={() => setSelectedHomeIdx(idx)}
                        onKeyDown={(e) => {
                          if (e.key === 'Enter' || e.key === ' ') {
                            e.preventDefault();
                            setSelectedHomeIdx(idx);
                          }
                        }}
                      >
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
              );
            })()}

            <div style={{ marginTop: '36px', display: 'flex', justifyContent: 'center' }}>
              <Link className="home-show-all-btn" href="/charging">
                SHOW ALL PRODUCTS →
              </Link>
            </div>
          </>
        )}

        {!homePreview && (
          <>
            <div id="solutions" className="section-head" style={{ marginTop: hideStations ? '0px' : '52px', marginBottom: '24px' }}>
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
                  <article className="split-column" key={c.title}>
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

            <div id="solutions" className="section-head" style={{ marginTop: hideStations ? '0px' : '52px', marginBottom: '24px' }}>
              <div>
                <span className="eyebrow">{process.eyebrow}</span>
                <h2>{process.title}</h2>
              </div>
            </div>
            <div className="timeline-track">
              {process.items.map((p, idx) => (
                <article className="timeline-step" key={p.title}>
                  <div className="timeline-step__node" aria-hidden="true">
                    <span>0{idx + 1}</span>
                  </div>
                  <span className="eyebrow">{p.eyebrow}</span>
                  <h3>{p.title}</h3>
                  <p>{p.text}</p>
                </article>
              ))}
            </div>

            <div id="solutions" className="section-head" style={{ marginTop: hideStations ? '0px' : '52px', marginBottom: '24px' }}>
              <div>
                <span className="eyebrow">{technology.eyebrow}</span>
                <h2>{technology.title}</h2>
              </div>
            </div>
            <div className="editorial-columns">
              {technology.items.map((t) => (
                <article className="editorial-col" key={t.title}>
                  <span className="eyebrow">{t.eyebrow}</span>
                  <h3>{t.title}</h3>
                  <p>{t.text}</p>
                </article>
              ))}
            </div>
          </>
        )}
      </div>
    </section>
  );
}
