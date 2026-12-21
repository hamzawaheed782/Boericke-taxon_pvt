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
          <div className="principle-heading">
            <div>
              <span className="eyebrow">An introduction</span>
              <h2>Core Principles</h2>
            </div>
            <p>Four foundational pillars established by Dr. Samuel Hahnemann that guide classical homoeopathic prescribing and preparation.</p>
          </div>
          <div className="principle-grid">
            {[
              ['I', 'Law of Similars', 'Translated as “like cures like,” a natural substance capable of producing specific symptoms in a healthy person can gently stimulate recovery when given in minute doses of matching symptoms.', '⚖'],
              ['II', 'Minimum Dose & Potentisation', 'Remedies undergo precise stepwise dilution and vigorous shaking (succussion) so the smallest effective dose works gently without toxic burden or harsh side effects.', '◉'],
              ['III', 'Individualisation', 'Two people with the same diagnosis may receive different remedies. Practitioners evaluate physical symptoms, triggers, sleep, and overall constitution to select the closest match.', '♟'],
              ['IV', 'Gentle Self-Regulation', 'Rather than masking isolated discomfort, homoeopathic formulations aim to support the body’s own restorative balance across acute and chronic everyday conditions.', '♧'],
            ].map(([number, title, text, icon]) => (
              <article className="principle-card" key={number}>
                <span className="principle-label">Principle {number === 'I' ? 'I · Similia Similibus Curantur' : number === 'II' ? 'II · Serial Dilution & Succussion' : number === 'III' ? 'III · Cons Emotional Care' : 'IV · Holistic Support'}</span>
                <div className="principle-card-content">
                  <span className="principle-number" aria-hidden="true">{icon}</span>
                  <div><h3>{title}</h3><p>{text}</p></div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="dosage-section">
        <div className="wrap section">
          <div className="dosage-heading">
            <div>
              <span className="eyebrow">How remedies are prepared</span>
              <h2>Formulations Crafted at B.T. Labs</h2>
            </div>
            <Link href="/products/" className="text-link">Browse all products <span aria-hidden="true">→</span></Link>
          </div>
          <div className="dosage-grid">
            {[
              { number: '01', name: 'Mother Tinctures (Q)', text: 'Concentrated hydro-alcoholic extracts macerated from verified raw plants, roots, and barks—serving as the starting point for dilutions or prescribed directly.' },
              { number: '02', name: 'Classical Dilutions', text: 'Prepared in decimal (X) and centesimal (C) potencies, such as 30C, 200C, and 1M following strict homoeopathic Pharmacopoeia of India (HPI) protocols.' },
              { number: '03', name: 'Specialty Drops', text: 'Synergistic combinations like Beepeedin Drops formulated for convenience, daily dosing in water for speedy efficacy and systematic support.' },
              { number: '04', name: 'Syrups & Tonics', text: 'Everyday family formulations including Acidin Syrup and Cacin Cough Syrup crafted for digestive balance and seasonal respiratory comfort.' },
              { number: '05', name: 'Tablets & Triturations', text: 'Uniformly compressed lactose-based tablets such as Leucoderm Tablets, ensuring accurate potency and easy ready-made administration.' },
              { number: '06', name: 'Oils & Lotions', text: 'External herbal-homoeopathic blends including BT Pain Killer Oil / Spray designed to soothe stiff joints, aches, and muscular strain.' },
            ].map((category) => (
              <article className="dosage-card" key={category.number}>
                <span className="dosage-number">{category.number} · {category.number === '01' ? 'Botanical extracts' : category.number === '02' ? 'Potentised remedies' : category.number === '03' ? 'Targeted oral care' : category.number === '04' ? 'Palatable relief' : category.number === '05' ? 'Measured dosing' : 'Topical comfort'}</span>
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
