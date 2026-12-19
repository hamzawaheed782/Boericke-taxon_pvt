import Link from 'next/link';
import Image from 'next/image';
import Banner from './components/Banner';
import { findBanners } from './images';
import { company } from './data';
import { getProductById } from './products/productData';

const healthCategories = [
  ['heart', 'Heart & Blood', 'M12 20.5C12 20.5 4.5 15.2 4.5 9.5C4.5 6.8 6.6 4.75 9.2 4.75C10.7 4.75 11.5 5.45 12 6.3C12.5 5.45 13.3 4.75 14.8 4.75C17.4 4.75 19.5 6.8 19.5 9.5C19.5 15.2 12 20.5 12 20.5Z'],
  ['skin', 'Skin Care', 'M12 3.5C14.5 7 15.5 10.2 12 14.5C8.5 10.2 9.5 7 12 3.5ZM5 11.5C8.5 11 11 12.8 12 16C8.5 16.5 6 14.8 5 11.5ZM19 11.5C15.5 11 13 12.8 12 16C15.5 16.5 18 14.8 19 11.5Z'],
  ['hair', 'Hair Care', 'M12 4C8.4 4 5.5 6.9 5.5 10.5C5.5 12.5 6.4 14.3 7.8 15.5V19C7.8 19.8 8.5 20.5 9.3 20.5H14.7C15.5 20.5 16.2 19.8 16.2 19V15.5C17.6 14.3 18.5 12.5 18.5 10.5C18.5 6.9 15.6 4 12 4Z'],
  ['male', 'Male Health', 'M10 14A5 5 0 1 1 10 4A5 5 0 0 1 10 14ZM13.8 10.2L19 5M19 5H14.8M19 5V9.2'],
  ['children', 'Children', 'M12 20A8 8 0 1 1 12 4A8 8 0 0 1 12 20ZM9.8 14.8C10.4 15.6 11.2 16 12 16C12.8 16 13.6 15.6 14.2 14.8'],
  ['female', 'Female Health', 'M12 14.5A5 5 0 1 1 12 4.5A5 5 0 0 1 12 14.5ZM12 14.5V20.5M9.5 18H14.5'],
  ['ortho', 'Orthopaedic', 'M12 7.5A2 2 0 1 1 12 3.5A2 2 0 0 1 12 7.5ZM6.5 9.5H17.5M12 9.5V14.5M12 14.5L9 20M12 14.5L15 20'],
  ['wellness', 'General Well Being', 'M12 20A8 8 0 1 1 12 4A8 8 0 0 1 12 20ZM12 8.2V15.8M8.2 12H15.8'],
  ['nervous', 'Head/Nervous System', 'M9.5 18.5H14.5M10 15.5C8.2 14.5 7 12.6 7 10.5C7 7.7 9.2 5.5 12 5.5C14.8 5.5 17 7.7 17 10.5C17 12.6 15.8 14.5 14 15.5V18.5H10V15.5Z'],
  ['respiratory', 'Respiratory System', 'M12 4.5V11M9.5 10C7 10 5 12.2 5 15.5C5 17.8 6.4 19 8.2 19C9.8 19 10.5 17.8 10.5 15.5V11.2C10.5 10.5 10.1 10 9.5 10ZM14.5 10C17 10 19 12.2 19 15.5C19 17.8 17.6 19 15.8 19C14.2 19 13.5 17.8 13.5 15.5V11.2C13.5 10.5 13.9 10 14.5 10Z'],
  ['urinary', 'Urinary & Kidney', 'M12 4.5C12 4.5 6.5 10.8 6.5 14.5C6.5 17.5 9 19.8 12 19.8C15 19.8 17.5 17.5 17.5 14.5C17.5 10.8 12 4.5 12 4.5Z'],
  ['lifestyle', 'Lifestyle', 'M12 4.5V7M12 17V19.5M4.5 12H7M17 12H19.5M12 15A3 3 0 1 1 12 9A3 3 0 0 1 12 15Z'],
  ['gastro', 'Gastrointestinal', 'M9.5 5V7.5C9.5 9 11 9.8 12.5 9.8C15.5 9.8 17.5 11.8 17.5 14.5C17.5 17.2 15.3 19.2 12.2 19.2C9.5 19.2 7.5 17.5 7.2 15'],
  ['bowel', 'Bowel Movement', 'M6.5 9.5C6.5 7.6 8 6 10 6H14C16 6 17.5 7.6 17.5 9.5C17.5 11.4 16 12.8 14 12.8H10C8 12.8 6.5 14.2 6.5 16C6.5 17.8 8 19.2 10 19.2H15M14 17.5L16 19.2L14 20.8'],
];

const bestSellers = [
  { page: 6, name: 'Beepeedin Drops', label: 'Specialty Drops' },
  { page: 41, name: 'Pain Killer Oil', label: 'Oils & Lotion' },
  { page: 1, name: 'Acidin Syrup', label: 'Syrups & Tonics' },
  { page: 25, name: 'Leucoderm Tablets', label: 'Tablets' },
];

const faqs = [
  ['Are B.T. Labs remedies recognised under AYUSH?', 'Yes. Homoeopathy is officially recognised in India under the Ministry of AYUSH, and Boericke & Taxon Labs follows strict quality and batch-testing standards.'],
  ['How do I choose between Drops, Dilutions, and Syrups?', 'Specialty drops and syrups target specific everyday concerns, while classical dilutions and mother tinctures are selected by potency. Consult a qualified practitioner for personalised guidance.'],
  ['Do you ship across India?', 'Yes, Boericke & Taxon Labs supports Pan India delivery from our Uttar Pradesh distribution centres in Kanpur and Mau.'],
  ['Is homoeopathy a very slow form of treatment?', 'Not necessarily. Treatment duration varies depending on the condition, its severity, and individual health factors. However, there is no reliable scientific evidence that homoeopathic remedies are effective for treating health conditions. Always seek appropriate medical care and avoid delaying proven treatments.'],
  ['Are B.T. Labs remedies safe for children and pregnant women?', 'Yes, Boericke & Taxon Labs remedies are formulated to be safe for children and pregnant women. However, consult a qualified practitioner before use.'],
  ['Are homoeopathic remedies just sugar pills??', 'Not all homoeopathic remedies are sugar pills. They may come in the form of small sugar-based pellets, liquid drops, or tablets. However, many are diluted to the point where little or none of the original ingredient remains. Our remedies are formulated to be safe for pets. However, consult a qualified veterinarian before use.'],
  ['Do homoeopathic medicines have side effects?', 'Side effects are possible, depending on the ingredients and formulation. Always check product information and seek professional advice.'],
];

export default function Home() {
  return (
    <>
      <Banner images={findBanners()} />

      <section id="categories" className="reference-section reference-categories">
        <div className="reference-wrap">
          <h2>Boericke &amp; Taxon: Browse by Health Category</h2>
          <div className="health-category-grid">
            {healthCategories.map(([id, label, path]) => (
              <Link href={`/categories/${id}/`} className="health-category-button" key={id}>
                <span className="health-category-icon" aria-hidden="true">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round"><path d={path} /></svg>
                </span>
                <span className="health-category-label">{label}</span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section id="best-sellers" className="reference-section reference-products">
        <div className="reference-wrap">
          <div className="reference-section-heading"><h2>Best Selling Products</h2></div>
          <div className="reference-product-grid">
            {bestSellers.map((product) => (
              <article className="reference-product-card" key={product.page}>
                <Link href={`/products/${product.page}/`} className="reference-product-image" aria-label={`View ${product.name}`}>
                  <Image
                    src={product.page === 1 ? '/acidin-feature.png' : product.page === 6 ? '/bepeedin-feature.png' : product.page === 41 ? '/pain-killer-oil-feature.png' : product.page === 25 ? '/leucoderm-feature.png' : `/catalog/${product.page}.jpg`}
                    alt={`${product.name} ${product.page === 1 || product.page === 6 || product.page === 41 || product.page === 25 ? 'product photo' : 'catalogue image'}`}
                    width={720}
                    height={product.page === 6 ? 960 : 720}
                  />
                </Link>
                <div className="reference-product-copy">
                  <span>{product.label}</span>
                  <h3><Link href={`/products/${product.page}/`}>{product.name}</Link></h3>
                  <Link href={`/products/${product.page}/`}>View details <span aria-hidden="true">→</span></Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="top-picks" className="reference-section reference-products reference-top-picks">
        <div className="reference-wrap">
          <div className="reference-section-heading"><h2>Our Top Picks</h2></div>
          <div className="reference-top-grid">
            {[[61, 'Classical Dilution'], [60, 'Mother Tincture']].map(([page, label]) => {
              const product = getProductById(page);
              return product ? (
                <article className="reference-top-card" key={product.id}>
                  <Link href={`/products/${product.id}/`} className={`reference-top-image${page === 60 || page === 61 ? ' reference-top-feature-image' : ''}`}><Image src={page === 60 ? '/mother-tincture-feature.png' : page === 61 ? '/dilution-feature.png' : product.images[0]} alt={product.name} width={520} height={420} /></Link>
                  <div className="reference-top-copy"><span>{label}</span><h3><Link href={`/products/${product.id}/`}>{product.name}</Link></h3><Link href={`/products/${product.id}/`}>View Product →</Link></div>
                </article>
              ) : null;
            })}
          </div>
        </div>
      </section>

      <section id="product-forms" className="reference-section reference-quality">
        <div className="reference-wrap">
          <div className="reference-section-heading centered"><h2>Quality You Can Trust</h2><p>Certified standards behind every Boericke &amp; Taxon Labs formulation.</p></div>
          <div className="reference-quality-grid">
            {[['AYUSH', 'Recognised System', '✓'], ['FSSAI', 'Quality & Safety', '✓'], ['Made in India', 'Kanpur & Mau Units', '◆'], ['GMP Tested', 'Batch Purity Verified', '✓']].map(([title, text, mark]) => (
              <article className="reference-quality-card" key={title}>
                {title === 'AYUSH'
                  ? <Image className="reference-quality-ayush" src="/ayush-logo.png" alt="Licensed Ministry of AYUSH" width={96} height={96} />
                  : title === 'FSSAI'
                  ? <Image className="reference-quality-logo" src="/fssai-logo.png" alt="FSSAI" width={112} height={112} />
                  : title === 'Made in India'
                  ? <Image className="reference-quality-made-in-india" src="/made-in-india-logo.png" alt="Made in India" width={144} height={144} />
                  : title === 'GMP Tested'
                  ? <Image className="reference-quality-gmp" src="/gmp-logo.png" alt="GMP Certified" width={160} height={160} />
                  : <span>{mark}</span>}
                <h3>{title}</h3><p>{text}</p>
              </article>
            ))}
          </div>
          <div className="reference-faq">
            <h3>Frequently Asked Questions</h3>
            {faqs.map(([question, answer], n) => (
              <details open={n === 0} key={question}><summary>{question}<span aria-hidden="true">⌄</span></summary><p>{answer}</p></details>
            ))}
          </div>
        </div>
      </section>

      <section id="health-templates" className="reference-section reference-care">
        <div className="reference-wrap">
          <div className="reference-section-heading"><h2>Targeted Health Care</h2><p>Dedicated homoeopathic care guides for everyday organ and system wellness.</p></div>
          <div className="reference-care-grid">
            {[
              [1, '/templates/digestive-care-herbs.png', 'Stomach Care', 'Stomach & Digestive Balance', 'Gentle homoeopathic support for acidity, indigestion, and everyday gastric comfort.', 'Mint leaves, fennel seeds, and chamomile for stomach and digestive care'],
              [9, '/templates/lungs-care-botanical.png', 'Lungs Care', 'Lungs & Respiratory Relief', 'Classical dilutions and drops formulated to soothe seasonal cough, congestion, and clear breathing.', 'Fresh eucalyptus leaves for lungs and respiratory care'],
              [6, '/templates/heart-blood-berries.png', 'Heart & Blood', 'Heart & Blood Pressure Support', 'Targeted circulatory drops crafted to help maintain steady blood pressure and daily vitality.', 'Hawthorn berries and botanical leaves for heart and blood care'],
              [41, '/templates/joint-muscle-herbs-v2.png', 'Joints & Mobility', 'Joint & Muscle Comfort', 'External herbal-homoeopathic oil blend for soothing stiff joints, backaches, and muscle strain.', 'Arnica blossoms and rosemary for joint and muscle comfort'],
            ].map(([page, image, category, title, text, imageAlt]) => {
              const product = getProductById(page);
              return product ? (
                <article className="reference-care-card" key={product.id}>
                  <Link href={`/products/${product.id}/`} className="reference-care-image" aria-label={`View ${product.name}`}>
                    <Image src={image} alt={imageAlt} width={900} height={560} />
                  </Link>
                  <div className="reference-care-content">
                    <div className="reference-care-copy">
                      <div className="reference-care-meta"><span>{category}</span><span>{product.name}</span></div>
                      <h3><Link href={`/products/${product.id}/`}>{title}</Link></h3>
                      <p>{text}</p>
                    </div>
                    <div className="reference-care-action">
                      <Link href={`/products/${product.id}/`}>View {product.name}<span aria-hidden="true">›</span></Link>
                    </div>
                  </div>
                </article>
              ) : null;
            })}
          </div>
        </div>
      </section>

      <section id="our-story" className="reference-section reference-story">
        <div className="reference-wrap reference-story-layout">
          <div className="reference-story-image">
            <Image className="reference-story-photo" src="/our-story-lab.png" alt="Homoeopathic preparations and botanical ingredients in a laboratory" width={1024} height={682} />
          </div>
          <div className="reference-story-copy">
            <h2>Our Story: Boericke &amp; Taxon Labs Since 2010</h2>
            <p>{company.legalName} is an Indian private limited company associated with the homoeopathic medicine sector, incorporated on 14 December 2010.</p>
            <div className="reference-story-points">
              <div><h3>Homoeopathic Approach</h3><p>Homoeopathy is a system of medicine recognised in India under the Ministry of AYUSH.</p></div>
              <div><h3>What We Make Today</h3><p>Our range covers Dilutions, Drops, Mother Tinctures, Syrups &amp; Tonics, Tablets, and Oils &amp; Lotion.</p></div>
            </div>
            <strong>Boericke &amp; Taxon Labs. B.T. For Better Life.</strong>
          </div>
        </div>
      </section>
    </>
  );
}
