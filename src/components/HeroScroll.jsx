'use client';

import { useEffect, useRef } from 'react';

const TOTAL_FRAMES = 192;

function frameUrl(index) {
  return `/frames/ezgif-frame-${String(index).padStart(3, '0')}.jpg?v=2`;
}

export function HeroScroll({ hero }) {
  const sectionRef = useRef(null);
  const canvasRef = useRef(null);

  useEffect(() => {
    const section = sectionRef.current;
    const canvas = canvasRef.current;
    if (!section || !canvas) return;

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const ctx = canvas.getContext('2d', { alpha: false });
    const frames = new Array(TOTAL_FRAMES + 1);
    const loaded = new Array(TOTAL_FRAMES + 1).fill(false);

    let currentFrame = reducedMotion ? TOTAL_FRAMES : 1;
    let targetFrame = currentFrame;
    let lastDrawn = -1;
    let rafId = null;
    let destroyed = false;

    function findNearestLoaded(idx) {
      if (loaded[idx] && frames[idx]) return frames[idx];
      for (let offset = 1; offset < TOTAL_FRAMES; offset++) {
        const back = idx - offset;
        if (back >= 1 && loaded[back] && frames[back]) return frames[back];
        const fwd = idx + offset;
        if (fwd <= TOTAL_FRAMES && loaded[fwd] && frames[fwd]) return frames[fwd];
      }
      return null;
    }

    function drawFrame(idx) {
      const clamped = Math.max(1, Math.min(TOTAL_FRAMES, idx));
      const img = findNearestLoaded(clamped);
      if (!img) return;

      const cw = canvas.width;
      const ch = canvas.height;
      const iw = img.naturalWidth || 1920;
      const ih = img.naturalHeight || 1080;

      const scale = Math.max(cw / iw, ch / ih);
      const dw = iw * scale;
      const dh = ih * scale;
      const dx = (cw - dw) * 0.5;
      const dy = (ch - dh) * 0.5;

      ctx.drawImage(img, dx, dy, dw, dh);
      lastDrawn = clamped;
    }

    function resizeCanvas() {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const rect = canvas.getBoundingClientRect();
      const w = Math.max(1, Math.round(rect.width * dpr));
      const h = Math.max(1, Math.round(rect.height * dpr));
      if (canvas.width !== w || canvas.height !== h) {
        canvas.width = w;
        canvas.height = h;
        lastDrawn = -1;
        drawFrame(Math.round(currentFrame));
      }
    }

    function loadFrame(idx, onReady) {
      if (frames[idx] || destroyed) return;
      const img = new Image();
      img.decoding = 'async';
      img.onload = () => {
        if (destroyed) return;
        loaded[idx] = true;
        if (onReady) onReady(idx);
      };
      img.src = frameUrl(idx);
      frames[idx] = img;
    }

    // Load frame 1 immediately, then keyframe stride, then all remaining frames
    loadFrame(1, () => {
      resizeCanvas();
      drawFrame(1);
    });

    if (reducedMotion) {
      loadFrame(TOTAL_FRAMES, () => drawFrame(TOTAL_FRAMES));
    } else {
      const queue = [];
      for (let i = 6; i <= TOTAL_FRAMES; i += 6) queue.push(i);
      for (let i = 2; i <= TOTAL_FRAMES; i++) {
        if (i % 6 !== 0) queue.push(i);
      }

      let cursor = 0;
      let active = 0;
      const CONCURRENCY = 6;

      function pump() {
        while (!destroyed && cursor < queue.length && active < CONCURRENCY) {
          const idx = queue[cursor++];
          active++;
          loadFrame(idx, (loadedIdx) => {
            active--;
            if (Math.abs(loadedIdx - Math.round(currentFrame)) <= 2) {
              drawFrame(Math.round(currentFrame));
            }
            pump();
          });
        }
      }
      pump();
    }

    function tick() {
      rafId = null;
      const diff = targetFrame - currentFrame;
      if (Math.abs(diff) > 0.08) {
        currentFrame += diff * 0.16;
        rafId = requestAnimationFrame(tick);
      } else {
        currentFrame = targetFrame;
      }

      const rounded = Math.round(currentFrame);
      if (rounded !== lastDrawn) {
        drawFrame(rounded);
      }
    }

    function startTick() {
      if (!rafId) {
        rafId = requestAnimationFrame(tick);
      }
    }

    function onScroll() {
      if (reducedMotion) return;
      const rect = section.getBoundingClientRect();
      const scrollable = Math.max(1, section.offsetHeight - window.innerHeight);
      const progress = Math.max(0, Math.min(1, -rect.top / scrollable));
      targetFrame = 1 + progress * (TOTAL_FRAMES - 1);
      startTick();
    }

    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', resizeCanvas, { passive: true });
    resizeCanvas();
    onScroll();

    return () => {
      destroyed = true;
      if (rafId) cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', resizeCanvas);
    };
  }, []);

  return (
    <section id="home" ref={sectionRef} className="hero-scroll-track" aria-label="KOROL Electric Mobility Hero">
      <div className="hero-sticky">
        <canvas ref={canvasRef} id="heroCanvas" className="hero-canvas" aria-hidden="true" />
        <div className="hero-scrim" aria-hidden="true" />

        <div className="hero__container">
          <div className="hero__inner">
            <span className="hero__eyebrow" data-enter="1">
              {hero.eyebrow}
            </span>
            <h1 data-enter="2">{hero.title}</h1>
            <div className="hero__actions" data-enter="3">
              <a className="btn btn--lg" href="#vehicles">
                {hero.button1Label}
              </a>
              <a className="btn btn--lg btn--outline" href="#charging">
                {hero.button2Label}
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
