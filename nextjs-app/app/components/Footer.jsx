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
          <h3>Support</h3>
          {company.addresses.map((a) => (
            <p key={a.city}><b>{a.city}</b><br />{a.lines.join(' ')}</p>
          ))}
          <p><a href={`mailto:${company.email}`}>{company.email}</a></p>
        </div>
        <div>
          <h3>Useful Links</h3>
          {nav.map((n) => <p key={n.href}><Link href={n.href}>{n.label}</Link></p>)}
        </div>
        <div>
          <h3>Products</h3>
          {categories.map((c) => <p key={c.slug}><Link href={`/products/#${c.slug}`}>{c.name}</Link></p>)}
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
