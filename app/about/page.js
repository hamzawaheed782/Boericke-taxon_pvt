import Image from 'next/image';
import PageTitle from '../components/PageTitle';
import Slot from '../components/Slot';
import { company } from '../data';

const directorImages = {
  'Amit Kumar Dixit': '/directors/amit_kumar_dixit.jpeg',
  'Dr. Pramod Kumar Singh': '/directors/pramod_kumar.jpeg',
  'Vijaya Laxmi': '/directors/vijay_laxmi.jpeg',
  'Amena Khatoon': '/directors/amena_khatoon.jpeg',
};

export const metadata = { title: 'About Us' };

export default function About() {
  return (
    <>
      <PageTitle>About Us</PageTitle>
      <section className="about-intro-section">
        <div className="wrap section split about-intro">
          <div className="about-intro-copy">
            <span className="eyebrow">B.T. For Better Life</span>
            <h2>Care rooted in a legacy of homoeopathy</h2>
            <p>{company.legalName} is an Indian private limited company associated with the homoeopathic medicine sector. Incorporated on 14 December 2010, the company is registered with the Registrar of Companies, Kanpur.</p>
            <p className="motto">{company.tagline}</p>
          </div>
          <div className="about-intro-image"><Slot name="about" alt={company.name} className="wide" /></div>
        </div>
      </section>
      <section className="company-profile-section">
        <div className="wrap section company-profile">
          <div className="section-heading">
            <span className="eyebrow">Our company</span>
            <h2>Company Profile</h2>
            <p>Key registration details for Boericke &amp; Taxon Labs Private Limited.</p>
          </div>
          <div className="profile-table-wrap">
            <table><tbody>
              {company.facts.map(([k, v]) => <tr key={k}><th scope="row">{k}</th><td>{v}</td></tr>)}
            </tbody></table>
          </div>
        </div>
      </section>
      <section className="tint directors-section">
        <div className="wrap section">
          <div className="section-heading">
            <span className="eyebrow">Leadership</span>
            <h2>Our Directors</h2>
          </div>
          <ul className="grid people director-grid">
            {company.directors.map((d) => (
              <li key={d}>
                <Image className="director-photo" src={directorImages[d]} alt={d} width={400} height={400} />
                <h3>{d}</h3>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </>
  );
}
