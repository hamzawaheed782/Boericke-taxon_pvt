'use client';
import { useEffect, useState } from 'react';
import Link from 'next/link';

export default function Banner({ images }) {
  const slides = images.length ? images : ['/templates/cropped_banner-1.jpg'];
  const [i, setI] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused || slides.length < 2 || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const t = setInterval(() => setI((n) => (n + 1) % slides.length), 5000);
    return () => clearInterval(t);
  }, [paused, slides.length]);

  const go = (n) => setI((n + slides.length) % slides.length);

  return (
    <section className="banner hero-banner" aria-roledescription="carousel"
      onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)}>
      <div className="hero-layout">
        <div className="hero-copy">
          <div className="hero-brand">
            <img src="/logo.png" alt="Boericke & Taxon Labs" />
          </div>
          <p className="hero-kicker">BOERICK &amp; TAXON LABS PRIVATE LIMITED</p>
          <h1>Care rooted in <span>homoeopathy</span></h1>
          <p className="hero-text">A considered range of homoeopathic products for everyday health and wellbeing.</p>
          <Link href="/products/" className="hero-button">Explore Products <span aria-hidden="true">→</span></Link>
        </div>

        <div className="hero-products">
          <div className="hero-product-track track" style={{ transform: `translateX(-${i * 100}%)` }}>
            {slides.map((src, n) => (
              <div className="hero-product-slide" key={n} aria-label={`Banner ${n + 1}`}>
                <div className="hero-product-card">
                  <img src={src} alt="Boericke & Taxon Labs homoeopathic syrup products" />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {slides.length > 1 && (
        <>
          <button className="arrow prev" onClick={() => go(i - 1)} aria-label="Previous banner">‹</button>
          <button className="arrow next" onClick={() => go(i + 1)} aria-label="Next banner">›</button>
          <div className="dots">
            {slides.map((_, n) => (
              <button key={n} className={n === i ? 'on' : ''} onClick={() => go(n)} aria-label={`Banner ${n + 1}`} />
            ))}
          </div>
        </>
      )}
    </section>
  );
}
