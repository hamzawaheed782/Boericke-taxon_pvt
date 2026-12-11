'use client';
import { useEffect, useState } from 'react';

export default function Banner({ images }) {
  const slides = images.length ? images : [null, null, null];
  const [i, setI] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const t = setInterval(() => setI((n) => (n + 1) % slides.length), 5000);
    return () => clearInterval(t);
  }, [paused, slides.length]);

  const go = (n) => setI((n + slides.length) % slides.length);

  return (
    <section className="banner" aria-roledescription="carousel"
      onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)}>
      <div className="track" style={{ transform: `translateX(-${i * 100}%)` }}>
        {slides.map((src, n) => (
          <div className="slide" key={n}>
            {src ? <img src={src} alt={`Banner ${n + 1}`} /> : <div className="slot"><span>banner-{n + 1}</span></div>}
          </div>
        ))}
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
