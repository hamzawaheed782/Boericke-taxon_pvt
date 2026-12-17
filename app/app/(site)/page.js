import Link from 'next/link';
import Banner from '../components/Banner';
import Slot from '../components/Slot';
import { findBanners } from '../images';
import { company, categories } from '../data';

export default function Home() {
  return (
    <>
      <Banner images={findBanners()} />

      <section className="wrap section">
        <h2>Our Products</h2>
        <div className="grid cardgrid">
          {categories.map((c) => (
            <Link href={`/products/#${c.slug}`} className="card" key={c.slug}>
              <Slot name={`category-${c.slug}`} alt={c.name}/>
              <h3>{c.name}</h3>
            </Link>
          ))}
        </div>
      </section>

      <section className="tint">
        <div className="wrap section split">
          <div>
            <h2>Homoeopathic Approach</h2>
            <p>Homoeopathy is a system of medicine developed by Samuel Hahnemann in Germany in the late 18th century. It is recognised in India under the Ministry of AYUSH.</p>
            <Link href="/homoeopathy/" className="btn">Learn About Homoeopathy</Link>
          </div>
          <Slot name="approach" alt="Homoeopathic approach" className="wide" />
        </div>
      </section>

      <section className="wrap section split">
        <Slot name="about" alt={company.name} className="wide" />
        <div>
          <h2>About Us</h2>
          <p>{company.legalName} is an Indian private limited company associated with the homoeopathic medicine sector, incorporated on 14 December 2010.</p>
          <Link href="/about/" className="btn">Know More</Link>
        </div>
      </section>
    </>
  );
}
