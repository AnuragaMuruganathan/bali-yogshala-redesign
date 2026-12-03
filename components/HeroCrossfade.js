'use client';

import { useRef } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import SiteImage from './SiteImage';

const slides = [
  { name: 'hero-1', alt: 'Bali Yogshala students practising together' },
  { name: 'hero-2', alt: 'A guided practice overlooking the Balinese landscape' },
  { name: 'hero-3', alt: 'The Bali Yogshala yoga community' },
];

export default function HeroCrossfade() {
  const root = useRef(null);

  useGSAP(() => {
    const frames = gsap.utils.toArray('.hero-slide', root.current);
    gsap.set(frames, { opacity: 0 });
    gsap.set(frames[0], { opacity: 1 });

    const media = gsap.matchMedia();
    media.add('(prefers-reduced-motion: no-preference)', () => {
      const zoom = gsap.fromTo(root.current.querySelector('.hero-media-zoom'),
        { scale: 1.025 },
        { scale: 1, duration: 4.4, ease: 'sine.inOut', force3D: true },
      );
      const timeline = gsap.timeline();
      timeline.to(frames[1], { opacity: 1, duration: 1.1, ease: 'sine.inOut' }, 0.8);
      timeline.to(frames[0], { opacity: 0, duration: 1.1, ease: 'sine.inOut' }, '<');
      timeline.to(frames[2], { opacity: 1, duration: 1.1, ease: 'sine.inOut' }, 2.7);
      timeline.to(frames[1], { opacity: 0, duration: 1.1, ease: 'sine.inOut' }, '<');
      return () => {
        zoom.kill();
        timeline.kill();
      };
    });
    return () => media.revert();
  }, { scope: root });

  return (
    <div className="hero-media" ref={root} aria-hidden="true">
      <div className="hero-media-zoom">
        {slides.map((slide, index) => (
          <div className="hero-slide" key={slide.name}>
            <SiteImage
              name={slide.name}
              alt=""
              loading="eager"
              fetchPriority={index === 0 ? 'high' : 'low'}
              position="center"
            />
          </div>
        ))}
      </div>
    </div>
  );
}
