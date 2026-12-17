import Link from 'next/link';
import PageTitle from '../components/PageTitle';
import Slot from '../components/Slot';
import { catalogue, categories, company } from '../data';
import { getProductById } from './productData';

export const metadata = { title: 'Our Products' };

export default function Products() {
  const productSheets = catalogue.filter((item) => typeof item.page === 'number' && getProductById(item.page));

  return (
    <>
      <PageTitle>Our Product Range</PageTitle>
      <section className="catalog-intro-section">
        <div className="wrap catalog-intro">
          <nav aria-label="Breadcrumb" className="breadcrumbs"><Link href="/">Home</Link><span aria-hidden="true">›</span><span>Our Products</span></nav>
          <p>Explore our range of homoeopathic products by form, then browse the available catalogue sheets.</p>
        </div>
      </section>
      <section className="wrap section product-categories-section" aria-label="Product categories">
        <div className="section-heading">
          <span className="eyebrow">Browse by format</span>
          <h2>Product Categories</h2>
        </div>
        <div className="product-category-grid">
          {categories.map((c) => (
            <article id={c.slug} key={c.slug} className="product-category-card">
              <div className="product-category-art"><Slot name={`category-${c.slug}`} alt={c.name} /></div>
              <div className="product-category-copy">
                <span className="category-icon" aria-hidden="true">✦</span>
                <h3>{c.name}</h3>
                <p>{c.text}</p>
                <a className="text-link" href={`mailto:${company.email}?subject=${encodeURIComponent('Product enquiry: ' + c.name)}`}>Enquire <span aria-hidden="true">→</span></a>
              </div>
            </article>
          ))}
        </div>
      </section>
      <section className="tint catalogue-section">
        <div className="wrap section">
          <div className="section-heading heading-row">
            <div>
              <span className="eyebrow">Find product information</span>
              <h2>Product Catalogue</h2>
              <p>Browse catalogue sheets for available product details.</p>
            </div>
            <a className="text-link" href={`mailto:${company.email}?subject=${encodeURIComponent('Product catalogue enquiry')}`}>Ask us a question <span aria-hidden="true">→</span></a>
          </div>
          <div className="catalog-grid">
            {productSheets.map((item) => (
              <article className="catalog-product-card" key={item.page}>
                <Link className="catalog-template" href={`/products/${item.page}/`} aria-label={`View ${item.name} details`}>
                  <img src={`/catalog/${item.page}.jpg`} alt={item.name} />
                </Link>
                <div className="catalog-details">
                  <h3><Link href={`/products/${item.page}/`}>{item.name}</Link></h3>
                  {item.ailment ? (
                    <p className="catalog-summary">{item.ailment}</p>
                  ) : null}
                  <Link className="catalogue-enquire" href={`/products/${item.page}/`}>View product details <span aria-hidden="true">→</span></Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
