import Link from 'next/link';
import Image from 'next/image';
import Banner from './components/Banner';
import { findBanners } from './images';
import { company } from './data';
import { getProductById } from './products/productData';

// Add each category's image link in `imageUrl` below.
const healthCategories = [
  { id: 'heart', label: 'Heart & Blood', imageUrl: '/category/heart.jpg' },
  { id: 'skin', label: 'Skin Care', imageUrl: '/category/skin.jpg' },
  { id: 'hair', label: 'Hair Care', imageUrl: '/category/hair.jpg' },
  { id: 'male', label: 'Male Health', imageUrl: '/category/male.jpg' },
  { id: 'children', label: 'Children', imageUrl: '/category/child.jpg' },
  { id: 'female', label: 'Female Health', imageUrl: '/category/female.jpg' },
  { id: 'ortho', label: 'Orthopaedic', imageUrl: '/category/ortho.jpg' },
  { id: 'wellness', label: 'General Well Being', imageUrl: '/category/wellness.jpg' },
  { id: 'nervous', label: 'Head/Nervous System', imageUrl: '/category/head.jpg' },
  { id: 'respiratory', label: 'Respiratory System', imageUrl: '/category/respiratory.jpg' },
  { id: 'urinary', label: 'Urinary & Kidney', imageUrl: '/category/urinary.jpg' },
  { id: 'lifestyle', label: 'Lifestyle', imageUrl: '/category/lifestyle.jpg' },
  { id: 'gastro', label: 'Gastrointestinal', imageUrl: '/category/gastro.jpg' },
  { id: 'bowel', label: 'Bowel Movement', imageUrl: '/category/bowel.jpg' },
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
            {healthCategories.map(({ id, label, imageUrl }) => (
              <Link href={`/categories/${id}/`} className="health-category-button" key={id}>
                <span className="health-category-image">
                  {imageUrl ? (
                    <img src={imageUrl} alt={label} loading="lazy" />
                  ) : (
                    <span className="health-category-image-placeholder" aria-hidden="true" />
                  )}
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
