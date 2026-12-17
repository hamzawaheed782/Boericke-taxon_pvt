import PageTitle from '../../components/PageTitle';
import Slot from '../../components/Slot';
import { company } from '../../data';

export const metadata = { title: 'About Us' };

export default function About() {
  return (
    <>
      <PageTitle>About Us</PageTitle>
      <section className="wrap section split">
        <div>
          <h2>Who We Are</h2>
          <p>{company.legalName} is an Indian private limited company associated with the homoeopathic medicine sector. Incorporated on 14 December 2010, the company is registered with the Registrar of Companies, Kanpur.</p>
          <p className="motto">{company.tagline}</p>
        </div>
        <Slot name="about" alt={company.name} className="wide" />
      </section>
      <section className="wrap section">
        <h2>Company Profile</h2>
        <table><tbody>
          {company.facts.map(([k, v]) => <tr key={k}><th scope="row">{k}</th><td>{v}</td></tr>)}
        </tbody></table>
      </section>
      <section className="tint">
        <div className="wrap section">
          <h2>Our Directors</h2>
          <ul className="grid people">{company.directors.map((d) => <li key={d}>{d}</li>)}</ul>
        </div>
      </section>
    </>
  );
}
