'use client';

import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

const TOTAL_FRAMES = 192;

function frameUrl(index) {
  return `/frames/ezgif-frame-${String(index).padStart(3, '0')}.jpg?v=2`;
}

export function FullPageFrameStage({ storySelector = '#korol-story' }) {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const storyEl = document.querySelector(storySelector);
    if (!canvas || !storyEl) return;

    gsap.registerPlugin(ScrollTrigger);

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const ctx = canvas.getContext('2d', { alpha: false, desynchronized: true });
    const frames = new Array(TOTAL_FRAMES + 1);
    const loaded = new Array(TOTAL_FRAMES + 1).fill(false);
    const loading = new Array(TOTAL_FRAMES + 1).fill(false);

    let currentFrame = reducedMotion ? TOTAL_FRAMES : 1;
    let lastDrawn = -1;
    let destroyed = false;

    const decodeWidth = 1920;
    const canBitmap = typeof createImageBitmap === 'function';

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
      const iw = img.width || img.naturalWidth || decodeWidth;
      const ih = img.height || img.naturalHeight || Math.round((decodeWidth * 9) / 16);

      const scale = Math.max(cw / iw, ch / ih);
      const dw = iw * scale;
      const dh = ih * scale;
      const dx = (cw - dw) * 0.5;
      const dy = (ch - dh) * 0.5;

      ctx.drawImage(img, dx, dy, dw, dh);
      lastDrawn = clamped;
    }

    function resizeCanvas() {
      // Keep full 1080p sharpness up to 1920px wide without wasting 4K fill rate
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      const rawW = Math.round(window.innerWidth * dpr);
      const rawH = Math.round(window.innerHeight * dpr);
      const downscale = rawW > 1920 ? 1920 / rawW : 1;
      const w = Math.max(1, Math.round(rawW * downscale));
      const h = Math.max(1, Math.round(rawH * downscale));

      if (canvas.width !== w || canvas.height !== h) {
        canvas.width = w;
        canvas.height = h;
        lastDrawn = -1;
        drawFrame(Math.round(currentFrame));
      }
    }

    function markLoaded(idx, bitmapOrImg, onReady) {
      if (destroyed) {
        if (bitmapOrImg && typeof bitmapOrImg.close === 'function') {
          bitmapOrImg.close();
        }
        return;
      }
      frames[idx] = bitmapOrImg;
      loaded[idx] = true;
      if (onReady) onReady(idx);
    }

    function loadImageFallback(idx, onReady) {
      const img = new Image();
      img.decoding = 'async';
      img.onload = async () => {
        if (destroyed) return;
        try {
          if (img.decode) await img.decode();
        } catch {
          // ignore decode error and fall back to raw image
        }
        markLoaded(idx, img, onReady);
      };
      img.onerror = () => {
        if (!destroyed && onReady) onReady(idx);
      };
      img.src = frameUrl(idx);
    }

    async function loadFrame(idx, onReady) {
      if (loaded[idx] || loading[idx] || destroyed) return;
      loading[idx] = true;

      if (!canBitmap) {
        loadImageFallback(idx, onReady);
        return;
      }

      try {
        const res = await fetch(frameUrl(idx), { cache: 'force-cache' });
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        const blob = await res.blob();
        if (destroyed) return;

        const bitmap = await createImageBitmap(blob);
        markLoaded(idx, bitmap, onReady);
      } catch {
        loadImageFallback(idx, onReady);
      }
    }

    // Load initial frame immediately
    const initialIdx = reducedMotion ? TOTAL_FRAMES : 1;
    loadFrame(initialIdx, () => {
      resizeCanvas();
      drawFrame(initialIdx);
    });

    if (!reducedMotion) {
      // Progressive keyframe-stride queue, dynamically prioritizing frames near current scroll
      const queue = [];
      const queued = new Set([1]);
      for (const stride of [12, 6, 3, 1]) {
        for (let i = 1; i <= TOTAL_FRAMES; i += stride) {
          if (!queued.has(i)) {
            queued.add(i);
            queue.push(i);
          }
        }
      }

      let active = 0;
      const CONCURRENCY = 10;

      function pickNextIndex() {
        if (queue.length === 0) return null;
        // Fast path: if close to start and early stride, pop front; otherwise pick nearest to currentFrame
        const target = Math.round(currentFrame);
        let bestPos = 0;
        let bestDist = Math.abs(queue[0] - target);
        // Check a small window from the front first, or full remaining queue (<=192 items, O(192) is <0.01ms)
        if (bestDist > 8) {
          for (let i = 1; i < queue.length; i++) {
            const d = Math.abs(queue[i] - target);
            if (d < bestDist) {
              bestDist = d;
              bestPos = i;
              if (d <= 1) break;
            }
          }
        }
        return queue.splice(bestPos, 1)[0];
      }

      function pump() {
        while (!destroyed && queue.length > 0 && active < CONCURRENCY) {
          const idx = pickNextIndex();
          if (idx === null) break;
          active++;
          loadFrame(idx, (loadedIdx) => {
            active--;
            if (Math.abs(loadedIdx - Math.round(currentFrame)) <= 3) {
              drawFrame(Math.round(currentFrame));
            }
            pump();
          });
        }
      }
      pump();
    }

    resizeCanvas();
    window.addEventListener('resize', resizeCanvas, { passive: true });

    let gsapCtx;
    if (!reducedMotion) {
      const state = { frame: 1 };
      gsapCtx = gsap.context(() => {
        gsap.to(state, {
          frame: TOTAL_FRAMES,
          ease: 'none',
          scrollTrigger: {
            trigger: storyEl,
            start: 'top top',
            end: 'bottom bottom',
            scrub: true,
            invalidateOnRefresh: true,
            onUpdate: () => {
              currentFrame = state.frame;
              const rounded = Math.max(1, Math.min(TOTAL_FRAMES, Math.round(currentFrame)));
              if (rounded !== lastDrawn) {
                drawFrame(rounded);
              }
            }
          }
        });
      });

      const refreshTimer = window.setTimeout(() => {
        ScrollTrigger.refresh();
      }, 250);

      const handleLoad = () => ScrollTrigger.refresh();
      window.addEventListener('load', handleLoad);

      let resizeObserver;
      let resizeRaf = null;
      if (typeof ResizeObserver !== 'undefined') {
        resizeObserver = new ResizeObserver(() => {
          if (resizeRaf) return;
          resizeRaf = window.requestAnimationFrame(() => {
            resizeRaf = null;
            ScrollTrigger.refresh();
          });
        });
        resizeObserver.observe(storyEl);
      }

      return () => {
        destroyed = true;
        window.clearTimeout(refreshTimer);
        window.removeEventListener('load', handleLoad);
        window.removeEventListener('resize', resizeCanvas);
        if (resizeRaf) window.cancelAnimationFrame(resizeRaf);
        if (resizeObserver) resizeObserver.disconnect();
        if (gsapCtx) gsapCtx.revert();
        for (let i = 1; i <= TOTAL_FRAMES; i++) {
          if (frames[i] && typeof frames[i].close === 'function') {
            frames[i].close();
          }
        }
      };
    }

    return () => {
      destroyed = true;
      window.removeEventListener('resize', resizeCanvas);
      for (let i = 1; i <= TOTAL_FRAMES; i++) {
        if (frames[i] && typeof frames[i].close === 'function') {
          frames[i].close();
        }
      }
    };
  }, [storySelector]);

  return (
    <div className="frame-stage" aria-hidden="true">
      <canvas ref={canvasRef} id="fullPageCanvas" className="frame-stage__canvas" />
      <div className="frame-stage__scrim" />
    </div>
  );
}
