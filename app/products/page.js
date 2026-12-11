import PageTitle from '../components/PageTitle';
import Slot from '../components/Slot';
import { catalogue, categories, company } from '../data';

export const metadata = { title: 'Our Products' };

export default function Products() {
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
          <p>Every sheet from the company catalogue. Open a sheet to view it full size.</p>
          <div className="catalog">
            {catalogue.map((item) => (
              <a key={item.page} href={`/catalog/${item.page}.jpg`} target="_blank" rel="noreferrer">
                <img src={`/catalog/${item.page}.jpg`} alt={item.ailment ? `${item.name}: ${item.ailment}` : item.name} />
                <span><strong>{item.name}</strong>{item.ailment ? <small>{item.ailment}</small> : null}</span>
              </a>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
