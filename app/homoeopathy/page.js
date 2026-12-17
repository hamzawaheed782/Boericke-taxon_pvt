import Slot from '../components/Slot';
import Link from 'next/link';

export const metadata = { title: 'About Homoeopathy' };

export default function Homoeopathy() {
  return (
    <>
      <section className="homoeopathy-hero">
        <div className="wrap section homoeopathy-hero-layout">
          <div className="homoeopathy-hero-copy">
            <nav aria-label="Breadcrumb" className="breadcrumbs"><Link href="/">Home</Link><span aria-hidden="true">›</span><span>About Homoeopathy</span></nav>
            <span className="eyebrow">A brief introduction</span>
            <h1>About Homoeopathy</h1>
            <p>Homoeopathy is a system of medicine developed by Dr. Samuel Hahnemann in Germany in the late 18th century. In India, homoeopathy is recognised under the Ministry of AYUSH.</p>
            <Link href="/products/" className="btn">Explore Our Products <span aria-hidden="true">→</span></Link>
          </div>
          <div className="homoeopathy-hero-image"><Slot name="homoeopathy" alt="Homoeopathy" className="wide" /></div>
        </div>
      </section>

      <section className="tint principle-section" id="principles">
        <div className="wrap section">
          <div className="section-heading">
            <span className="eyebrow">An introduction</span>
            <h2>Core Principles</h2>
            <p>These are ideas that have traditionally guided homoeopathic practice; they are not established evidence of treatment effectiveness.</p>
          </div>
          <div className="principle-grid">
            {[
              ['01', 'Law of Similars', 'The traditional principle is often summarised as “like cures like.”'],
              ['02', 'Individualised Care', 'Practitioners may consider a person’s wider symptoms and circumstances when selecting a remedy.'],
              ['03', 'Dilution & Potentisation', 'Homoeopathic preparations may be made through repeated dilution and shaking.'],
              ['04', 'Traditional Sources', 'Remedies may be prepared from a range of substances, including botanical and mineral sources.'],
            ].map(([number, title, text]) => (
              <article className="principle-card" key={number}>
                <span className="principle-number">{number}</span>
                <div><h3>{title}</h3><p>{text}</p></div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="dosage-section">
        <div className="wrap section">
          <div className="section-heading">
            <span className="eyebrow">Product formats</span>
            <h2>Homoeopathic Dosage Forms</h2>
            <p>Our catalogue includes a range of forms. Always follow the product label and qualified practitioner guidance.</p>
          </div>
          <div className="dosage-grid">
            {[
              { slug: 'tablet', name: 'Tablets', text: 'Easy to administer and dose.' },
              { slug: 'liquid', name: 'Liquid', text: 'For those who prefer a non-solid form.' },
              { slug: 'granule', name: 'Granules', text: 'Small, sweet pellets that dissolve in the mouth.' },
              { slug: 'ointment', name: 'Ointments', text: 'For external application on the skin.' },
            ].map((category) => (
              <article className="dosage-card" key={category.slug}>
                <span className="dosage-mark" aria-hidden="true">✦</span>
                <h3>{category.name}</h3>
                <p>{category.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="safety-section">
        <div className="wrap safety-notice">
          <span className="safety-icon" aria-hidden="true">!</span>
          <div>
            <h2>Using Medicines Responsibly</h2>
            <p>Scientific reviews have not found reliable evidence that homoeopathy is effective for specific health conditions. Do not use it in place of treatment advised for a serious or urgent illness. Consult a qualified practitioner, and check the label for composition, batch number, expiry date and manufacturing licence number.</p>
          </div>
        </div>
      </section>
    </>
  );
}
