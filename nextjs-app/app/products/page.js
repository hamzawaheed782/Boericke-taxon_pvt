import PageTitle from '../components/PageTitle';
import Slot from '../components/Slot';
import { catalogue, categories, company } from '../data';

export const metadata = { title: 'Our Products' };

export default function Products() {
  const productSheets = catalogue.filter((item) => typeof item.page === 'number');

  return (
    <>
      <PageTitle>Our Products</PageTitle>
      <div className="wrap section">
        {categories.map((c) => (
          <section id={c.slug} key={c.slug} className="split category">
            <Slot name={`category-${c.slug}`} alt={c.name} />
            <div>
              <h2>{c.name}</h2>
              <p>{c.text}</p>
              <a className="btn" href={`mailto:${company.email}?subject=${encodeURIComponent('Product enquiry: ' + c.name)}`}>Enquire</a>
            </div>
          </section>
        ))}
      </div>
      <section className="tint">
        <div className="wrap section">
          <h2>Product Catalogue</h2>
          <p>Browse each product template and find its benefits and composition details.</p>
          <div className="catalog-list">
            {productSheets.map((item) => (
              <article className="catalog-row" key={item.page}>
                <a className="catalog-template" href={`/catalog/${item.page}.jpg`} target="_blank" rel="noreferrer" aria-label={`Open ${item.name} catalogue sheet`}>
                  <img src={`/catalog/${item.page}.jpg`} alt={item.name} />
                </a>
                <div className="catalog-details">
                  <span className="catalog-number">Sheet {item.page}</span>
                  <h3>{item.name}</h3>
                  {item.ailment ? (
                    <div className="catalog-info">
                      <strong>Benefits / Indications</strong>
                      <p>{item.ailment}</p>
                    </div>
                  ) : null}
                  <div className="catalog-info">
                    <strong>Composition</strong>
                    <p>{item.composition || 'The complete composition is printed on the catalogue template.'}</p>
                  </div>
                  <a className="btn catalogue-enquire" href={`mailto:${company.email}?subject=${encodeURIComponent('Product enquiry: ' + item.name)}`}>Enquire</a>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
