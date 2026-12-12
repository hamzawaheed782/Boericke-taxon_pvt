import Link from 'next/link';
import { company, categories, nav } from '../data';

export default function Footer() {
  return (
    <footer>
      <div className="wrap cols">
        <div>
          <div className="footlogo"><img src="/logo.png" alt={`${company.name} logo`} /></div>
          <p>{company.legalName}</p>
        </div>
        <div>
          <h3>Addresses</h3>
          {company.addresses.map((a) => (
            <p key={a.city}>
              <a
                href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`${a.city}, ${a.lines.join(' ')}`)}`}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`Open ${a.city} address in Google Maps`}
              >
                <b>{a.city}</b><br />{a.lines.join(' ')}
              </a>
            </p>
          ))}
        </div>
        <div className="footer-products">
          <h3>Products</h3>
          {categories.map((c) => <p key={c.slug}><Link href={`/products/#${c.slug}`}>{c.name}</Link></p>)}
        </div>
        <div>
          <h3>Contact</h3>
          <p className="footer-contact">
            <a href={`tel:${company.customerCare.replace(/\s+/g, '')}`}>
              <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
                <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6A19.79 19.79 0 0 1 2.12 4.2 2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.12.96.36 1.9.7 2.8a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.9.34 1.84.58 2.8.7a2 2 0 0 1 1.73 2.03Z" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
              <span>{company.customerCare}</span>
            </a>
          </p>
          <p className="footer-contact">
            <a href={`mailto:${company.email}`}>
              <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
                <rect x="3" y="5" width="18" height="14" rx="2" fill="none" stroke="currentColor" strokeWidth="1.8" />
                <path d="m3 7 9 6 9-6" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
              <span>{company.email}</span>
            </a>
          </p>
          <h3>Follow Us</h3>
          <div className="footer-socials">
            <a href="https://www.instagram.com/boericketaxon/" target="_blank" rel="noopener noreferrer" aria-label="Instagram: @boericketaxon">
              <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
                <rect x="3" y="3" width="18" height="18" rx="5" fill="none" stroke="currentColor" strokeWidth="2" />
                <circle cx="12" cy="12" r="4" fill="none" stroke="currentColor" strokeWidth="2" />
                <circle cx="17.5" cy="6.5" r="1" fill="currentColor" />
              </svg>
              <span>Instagram</span>
            </a>
            <a href="https://www.facebook.com/profile.php?id=100088401567470&amp;sk=friends" target="_blank" rel="noopener noreferrer" aria-label="Facebook">
              <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
                <path fill="currentColor" d="M13.5 21v-8h2.7l.4-3h-3.1V8.1c0-.9.3-1.5 1.6-1.5h1.7V3.9c-.3 0-1.3-.1-2.5-.1-2.5 0-4.2 1.5-4.2 4.3V10H7.3v3h2.8v8h3.4Z" />
              </svg>
              <span>Facebook</span>
            </a>
          </div>
        </div>
      </div>
      <p className="disclaimer wrap">
        Information on this website is for general awareness and is not medical advice. Consult a qualified
        practitioner before using any medicine, and read the product label.
      </p>
      <p className="copy">© 2026 {company.legalName}</p>
    </footer>
  );
}
