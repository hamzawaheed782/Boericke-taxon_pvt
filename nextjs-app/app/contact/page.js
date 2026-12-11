import PageTitle from '../components/PageTitle';
import { company } from '../data';

export const metadata = { title: 'Contact Us' };

export default function Contact() {
  return (
    <>
      <PageTitle>Contact Us</PageTitle>
      <section className="wrap section">
        <div className="grid">
          {company.addresses.map((a) => (
            <div className="box" key={a.city}>
              <h2>{a.city}</h2>
              <p>{a.lines[0]}<br />{a.lines[1]}</p>
              <a href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(a.lines.join(' '))}`} target="_blank" rel="noreferrer">View on map</a>
            </div>
          ))}
          <div className="box">
            <h2>Email</h2>
            <p><a href={`mailto:${company.email}`}>{company.email}</a></p>
            <a className="btn" href={`mailto:${company.email}`}>Send an email</a>
          </div>
        </div>
      </section>
    </>
  );
}
