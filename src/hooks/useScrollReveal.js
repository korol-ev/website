import { useEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

export function useScrollReveal(deps = []) {
  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const elements = Array.from(document.querySelectorAll('.reveal'));
    if (elements.length === 0) return;

    if (reduced) {
      elements.forEach((el) => el.classList.add('is-visible'));
      return;
    }

    gsap.registerPlugin(ScrollTrigger);

    const ctx = gsap.context(() => {
      gsap.set(elements, { opacity: 0, y: 26 });

      const revealBatch = (batch) => {
        gsap.to(batch, {
          opacity: 1,
          y: 0,
          duration: 0.65,
          ease: 'power3.out',
          stagger: 0.08,
          overwrite: true,
          onComplete: () => {
            batch.forEach((el) => el.classList.add('is-visible'));
          }
        });
      };

      ScrollTrigger.batch(elements, {
        start: 'top 88%',
        once: true,
        onEnter: revealBatch,
        onEnterBack: revealBatch
      });
    });

    return () => ctx.revert();
  }, deps);
}
