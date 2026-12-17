'use client';

import { useState } from 'react';
import Image from 'next/image';

export default function ProductGallery({ name, images }) {
  const [activeImage, setActiveImage] = useState(0);

  return (
    <div className="product-gallery">
      <div className="product-gallery-main">
        <Image
          src={images[activeImage]}
          alt={`${name} product catalogue image`}
          fill
          priority
          sizes="(max-width: 760px) 100vw, 46vw"
        />
      </div>
      {images.length > 1 ? (
        <div className="product-gallery-thumbnails" aria-label="More product images">
          {images.map((image, index) => (
            <button
              className={`product-gallery-thumbnail${activeImage === index ? ' active' : ''}`}
              key={image}
              type="button"
              onClick={() => setActiveImage(index)}
              aria-label={`View image ${index + 1} of ${name}`}
              aria-pressed={activeImage === index}
            >
              <Image src={image} alt="" fill sizes="72px" />
            </button>
          ))}
        </div>
      ) : null}
    </div>
  );
}