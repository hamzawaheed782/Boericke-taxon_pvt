'use client';
import { useEffect, useState } from 'react';
import Link from 'next/link';

export default function Banner({ images }) {
  const [i, setI] = useState(0);
  const [paused, setPaused] = useState(false);
  const slides = [
    {
      badge: 'Boericke & Taxon Labs',
      title: 'Care Rooted in Homoeopathy',
      text: 'Trusted daily support with Acidin Syrup & classical formulations crafted for everyday health and wellbeing.',
      image: '/templates/banner-acidin.png',
      alt: 'Acidin syrup bottle and carton',
    },
    {
      badge: 'Classical & Specialty Care',
      title: 'Natural Care, Made with Precision',
      text: 'Explore dilutions, mother tinctures, drops, tonics, tablets and oils made for everyday wellbeing.',
      image: '/templates/banner-product-range.png',
      alt: 'Boericke and Taxon Labs product range',
    },
    {
      badge: 'Boericke & Taxon Labs',
      title: 'Care Rooted in Homoeopathy',
      text: 'Trusted daily support with Bepeedin Drops & classical formulations crafted for everyday health and wellbeing.',
      image: '/templates/banner-bepeedin.png',
      alt: 'Bepeedin Drops bottle and carton',
    },
  ];

  useEffect(() => {
    if (paused || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const timer = setInterval(() => setI((n) => (n + 1) % slides.length), 6000);
    return () => clearInterval(timer);
  }, [paused, slides.length]);

  const go = (n) => setI((n + slides.length) % slides.length);

  return (
    <section
      className="banner reference-home-banner"
      aria-label="Featured remedies"
      aria-roledescription="carousel"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      <div className="reference-banner-shell">
        <div className="reference-banner-track" style={{ transform: `translateX(-${i * 100}%)` }}>
          {slides.map((slide, n) => (
            <article className="reference-banner-slide" key={slide.image} aria-label={`${n + 1} of ${slides.length}`}>
              <div className="reference-banner-copy">
                <span className="reference-banner-badge">{slide.badge}</span>
                <h1>{slide.title}</h1>
                <p>{slide.text}</p>
                <div className="reference-banner-actions">
                  <Link href="/products/" className="reference-button reference-button-primary">Shop Now</Link>
                  <Link href="/about/" className="reference-button reference-button-secondary">Learn More</Link>
                </div>
              </div>
              <div className="reference-banner-image">
                <img src={slide.image} alt={slide.alt} />
              </div>
            </article>
          ))}
        </div>
        <button className="reference-banner-arrow reference-banner-prev" type="button" onClick={() => go(i - 1)} aria-label="Previous hero slide">‹</button>
        <button className="reference-banner-arrow reference-banner-next" type="button" onClick={() => go(i + 1)} aria-label="Next hero slide">›</button>
        <div className="reference-banner-dots" aria-label="Choose slide">
          {slides.map((slide, n) => (
            <button type="button" key={slide.image} className={n === i ? 'active' : ''} onClick={() => go(n)} aria-label={`Go to slide ${n + 1}`} />
          ))}
        </div>
      </div>
    </section>
  );
}
