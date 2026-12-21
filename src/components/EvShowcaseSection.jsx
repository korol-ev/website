'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import Link from 'next/link';

const ENKO_PRODUCTS = [
  {
    id: 'korol-30kw',
    name: 'KOROL 30 kW CCS2',
    quote:
      'Compact 30 kW DC fast pedestal charger with single CCS2 gun, RFID tap, QR scan-to-charge, and real-time LCD status display for urban hubs and commercial sites.',
    imageUrl: '/assets/images/korol-30kw.jpg',
    specs: [
      {
        category: 'Electrical & Output',
        items: [
          { label: 'Rated Power', value: '30 kW DC Fast' },
          { label: 'Connector', value: 'Single CCS2 Gun' },
          { label: 'Mounting', value: 'Pedestal Stand' }
        ]
      },
      {
        category: 'Smart & Safety',
        items: [
          { label: 'Access', value: 'QR App Scan & RFID Tap' },
          { label: 'Protocol', value: 'OCPP 2.0.1 / Global Data Support' },
          { label: 'Safety', value: 'Emergency Stop & IP54 Enclosure' }
        ]
      }
    ],
    features: [
      { title: '30 kW CCS2', sub: 'Pedestal DC' },
      { title: 'QR + RFID', sub: 'Korol EV App' },
      { title: 'OCPP 2.0.1', sub: 'Cloud Sync' }
    ]
  },
  {
    id: 'korol-60kw',
    name: 'KOROL 60 kW CCS2',
    quote:
      'Dual-gun 60 kW DC fast charger built for city charging hubs, retail destinations, and commercial fleet turnaround.',
    imageUrl: '/assets/images/korol-60kw.jpg',
    specs: [
      {
        category: 'Electrical & Output',
        items: [
          { label: 'Rated Power', value: '60 kW DC Fast' },
          { label: 'Connectors', value: 'Dual CCS2 Charging Guns' },
          { label: 'Voltage Range', value: '200 V – 1000 V DC' }
        ]
      },
      {
        category: 'Smart & Safety',
        items: [
          { label: 'Access', value: 'QR App Scan & RFID Tap' },
          { label: 'Protocol', value: 'OCPP 2.0.1 / Global Data Support' },
          { label: 'Safety', value: 'Emergency Stop & IP54 / IK10' }
        ]
      }
    ],
    features: [
      { title: '60 kW CCS2', sub: 'Dual Gun' },
      { title: 'QR + RFID', sub: 'Korol EV App' },
      { title: 'IP54 / IK10', sub: 'All-Weather' }
    ]
  },
  {
    id: 'korol-120kw',
    name: 'KOROL 120 kW CCS2',
    quote:
      'Everyday rapid 120 kW dual-gun DC fast charger engineered for urban commuters, highway stops, and commercial EV fleets.',
    imageUrl: '/assets/images/korol-120kw.jpg',
    specs: [
      {
        category: 'Electrical & Output',
        items: [
          { label: 'Rated Power', value: '120 kW DC Fast' },
          { label: 'Connectors', value: 'Dual CCS2 Charging Guns' },
          { label: 'Load Sharing', value: 'Dynamic Dual-Gun Output' }
        ]
      },
      {
        category: 'Smart & Safety',
        items: [
          { label: 'Access', value: 'QR App Scan & RFID Tap' },
          { label: 'Protocol', value: 'OCPP 2.0.1 / Global Data Support' },
          { label: 'Safety', value: 'Emergency Stop & IP54 / IK10' }
        ]
      }
    ],
    features: [
      { title: '120 kW CCS2', sub: 'Dual Gun' },
      { title: 'Dynamic', sub: 'Load Share' },
      { title: 'BIS / CMVR', sub: 'Certified' }
    ]
  },
  {
    id: 'korol-180kw',
    name: 'KOROL 180 kW CCS2',
    quote:
      'High-power 180 kW dual-gun DC fast charger designed for high-turnover city stations, fleet depots, and intercity corridors.',
    imageUrl: '/assets/images/korol-180kw.jpg',
    specs: [
      {
        category: 'Electrical & Output',
        items: [
          { label: 'Rated Power', value: '180 kW DC Fast' },
          { label: 'Connectors', value: 'Dual CCS2 Charging Guns' },
          { label: 'Peak Efficiency', value: '> 95% Conversion' }
        ]
      },
      {
        category: 'Smart & Safety',
        items: [
          { label: 'Access', value: 'QR App Scan & RFID Tap' },
          { label: 'Protocol', value: 'OCPP 2.0.1 / Global Data Support' },
          { label: 'Safety', value: 'Emergency Stop & IP54 / IK10' }
        ]
      }
    ],
    features: [
      { title: '180 kW CCS2', sub: 'High-Power' },
      { title: 'QR + RFID', sub: 'Korol EV App' },
      { title: 'OCPP 2.0.1', sub: 'Remote OTA' }
    ]
  },
  {
    id: 'korol-240kw',
    name: 'KOROL 240 kW CCS2',
    quote:
      'Flagship 240 kW ultra-fast dual-gun DC charging infrastructure for highway corridors, e-buses, and heavy-duty transit hubs.',
    imageUrl: '/assets/images/korol-240kw.jpg',
    specs: [
      {
        category: 'Electrical & Output',
        items: [
          { label: 'Rated Power', value: '240 kW Ultra-Fast DC' },
          { label: 'Connectors', value: 'Dual CCS2 Charging Guns' },
          { label: 'Power Sharing', value: 'Dynamic Dual-Gun Allocation' }
        ]
      },
      {
        category: 'Smart & Safety',
        items: [
          { label: 'Access', value: 'QR App Scan & RFID Tap' },
          { label: 'Protocol', value: 'OCPP 2.0.1 / Global Data Support' },
          { label: 'Safety', value: 'Emergency Stop & IP54 / IK10' }
        ]
      }
    ],
    features: [
      { title: '240 kW CCS2', sub: 'Ultra-Fast' },
      { title: 'Dual Gun', sub: 'Simultaneous' },
      { title: 'Global Reach', sub: 'Data Support' }
    ]
  }
];

export function EvShowcaseSection() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [prevIndex, setPrevIndex] = useState(null);
  const [direction, setDirection] = useState('right');
  const [isPaused, setIsPaused] = useState(false);
  const timerRef = useRef(null);

  const total = ENKO_PRODUCTS.length;
  const current = ENKO_PRODUCTS[activeIndex];
  const previous = prevIndex !== null ? ENKO_PRODUCTS[prevIndex] : null;

  const goTo = useCallback(
    (nextIdx, dir) => {
      setPrevIndex(activeIndex);
      setDirection(dir);
      setActiveIndex(nextIdx);
    },
    [activeIndex]
  );

  const handleNext = useCallback(() => {
    goTo((activeIndex + 1) % total, 'right');
  }, [activeIndex, total, goTo]);

  const handlePrev = useCallback(() => {
    goTo((activeIndex - 1 + total) % total, 'left');
  }, [activeIndex, total, goTo]);

  const handleSelect = (idx) => {
    if (idx === activeIndex) return;
    goTo(idx, idx > activeIndex ? 'right' : 'left');
  };

  useEffect(() => {
    if (isPaused) {
      if (timerRef.current) clearInterval(timerRef.current);
      return;
    }
    timerRef.current = setInterval(() => {
      handleNext();
    }, 4000);
    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, [isPaused, handleNext]);

  return (
    <section
      className="enko-showcase"
      aria-label="Product Range Showcase"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
    >
      <div className="container">
        <div className="enko-grid">
          {/* LEFT: Vertical "Product Range" + Counter + Thumbnails */}
          <div className="enko-rail-col">
            <div className="enko-rail-label-wrap">
              <h2 className="enko-rail-label">Product Range</h2>
            </div>

            <div className="enko-thumbs-wrap">
              <div className="enko-counter-row">
                <span className="enko-counter">
                  {String(activeIndex + 1).padStart(2, '0')} / {String(total).padStart(2, '0')}
                </span>
                <span className="enko-counter-mobile-label">Product Range</span>
              </div>

              <div className="enko-thumbs" role="tablist" aria-label="Charger models">
                {ENKO_PRODUCTS.map((item, idx) => {
                  const isActive = idx === activeIndex;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      aria-label={`View ${item.name}`}
                      className={`enko-thumb${isActive ? ' is-active' : ''}`}
                      onClick={() => handleSelect(idx)}
                    >
                      <img src={item.imageUrl} alt={item.name} />
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* CENTER: Vertical Slide Image Stage + Prev/Next Arrows */}
          <div className="enko-image-col">
            {previous && (
              <img
                key={`exit-${previous.id}-${activeIndex}`}
                src={previous.imageUrl}
                alt=""
                aria-hidden="true"
                className={`enko-stage-img enko-stage-img--exit-${direction}`}
              />
            )}
            <img
              key={`enter-${current.id}-${activeIndex}`}
              src={current.imageUrl}
              alt={current.name}
              className={`enko-stage-img enko-stage-img--enter-${direction}`}
            />

            <div className="enko-arrows">
              <button
                type="button"
                className="enko-arrow enko-arrow--prev"
                onClick={handlePrev}
                aria-label="Previous product"
              >
                <svg
                  width="18"
                  height="18"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <polyline points="15 18 9 12 15 6" />
                </svg>
              </button>
              <button
                type="button"
                className="enko-arrow enko-arrow--next"
                onClick={handleNext}
                aria-label="Next product"
              >
                <svg
                  width="18"
                  height="18"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <polyline points="9 18 15 12 9 6" />
                </svg>
              </button>
            </div>
          </div>

          {/* RIGHT: Horizontal Slide + Fade Product Details */}
          <div className="enko-details-col">
            <div
              key={`details-${current.id}-${activeIndex}`}
              className={`enko-details-panel enko-details-panel--${direction}`}
            >
              <h3 className="enko-product-title">{current.name}</h3>

              <blockquote className="enko-product-quote">{current.quote}</blockquote>

              <div className="enko-specs-groups">
                {current.specs.map((group) => (
                  <div className="enko-specs-group" key={group.category}>
                    <h4 className="enko-specs-cat">{group.category}</h4>
                    <ul className="enko-specs-list">
                      {group.items.map((row) => (
                        <li className="enko-specs-row" key={row.label}>
                          <span className="enko-specs-label">{row.label}</span>
                          <span className="enko-specs-value">{row.value}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>

              <div className="enko-features-strip">
                {current.features.map((feat) => (
                  <div className="enko-feat-item" key={feat.title}>
                    <div className="enko-feat-title">{feat.title}</div>
                    <div className="enko-feat-sub">{feat.sub}</div>
                  </div>
                ))}
                <Link className="enko-enquire-link" href="/contact">
                  Enquire →
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

