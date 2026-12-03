'use client';

import { useEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';
import { usePathname } from 'next/navigation';

gsap.registerPlugin(ScrollTrigger, useGSAP);

export default function Motion() {
  const pathname = usePathname();

  useGSAP(() => {
    const media = gsap.matchMedia();
    media.add('(prefers-reduced-motion: no-preference)', () => {
      const elements = gsap.utils.toArray('[data-reveal]');
      const triggers = elements.map((element) => {
        gsap.set(element, { opacity: 0, y: 16 });
        return ScrollTrigger.create({
          trigger: element,
          start: 'top 94%',
          once: true,
          onEnter: () => gsap.to(element, {
            opacity: 1,
            y: 0,
            duration: 0.55,
            ease: 'power2.out',
            clearProps: 'transform,opacity',
          }),
        });
      });
      const failsafe = gsap.delayedCall(1.8, () => {
        gsap.set(elements, { opacity: 1, y: 0, clearProps: 'transform,opacity' });
      });
      document.fonts?.ready.then(() => ScrollTrigger.refresh());
      return () => {
        triggers.forEach((trigger) => trigger.kill());
        failsafe.kill();
      };
    });
    return () => media.revert();
  }, { dependencies: [pathname], revertOnUpdate: true });

  useEffect(() => {
    const footer = document.querySelector('[data-footer]');
    if (!footer) return;
    let active = true;
    const update = () => {
      if (active) document.documentElement.style.setProperty('--footer-h', `${footer.offsetHeight}px`);
    };
    const observer = new ResizeObserver(update);
    observer.observe(footer);
    const frame = requestAnimationFrame(update);
    const settled = window.setTimeout(update, 500);
    window.addEventListener('load', update);
    document.fonts?.ready.then(update);
    update();
    return () => {
      active = false;
      observer.disconnect();
      cancelAnimationFrame(frame);
      window.clearTimeout(settled);
      window.removeEventListener('load', update);
    };
  }, [pathname]);

  useEffect(() => {
    if ('scrollRestoration' in history) history.scrollRestoration = 'manual';
    const hash = window.location.hash;
    const frame = requestAnimationFrame(() => {
      if (hash) {
        document.querySelector(hash)?.scrollIntoView();
      } else {
        window.scrollTo(0, 0);
      }
    });
    return () => {
      cancelAnimationFrame(frame);
      if ('scrollRestoration' in history) history.scrollRestoration = 'auto';
    };
  }, [pathname]);

  return null;
}
