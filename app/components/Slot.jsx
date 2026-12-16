import { findImage } from '../images';

// Shows your image if it exists, otherwise a labelled empty box.
export default function Slot({ name, alt, className = '' }) {
  const src = findImage(name);
  return (
    <div className={`slot ${className} ${src ? 'filled' : ''}`}>
      {src ? <img src={src} alt={alt} /> : <span>{name}</span>}
    </div>
  );
}
