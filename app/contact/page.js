import PageTitle from '../components/PageTitle';
import { company } from '../data';

export const metadata = { title: 'Contact Us' };

export default function Contact() {
  return (
    <>
      <PageTitle>Contact Us</PageTitle>
      <section className="contact-section">
        <div className="wrap contact-content">
          <p className="order-intro">To place an order, please call our customer care number or email us. Our team will be happy to assist you.</p>
          <div className="contact-grid">
            <article className="contact-card">
              <span className="contact-card-icon" aria-hidden="true">☎</span>
              <div>
                <h2>Customer Care</h2>
                <p><a href={`tel:${company.customerCare.replace(/\s+/g, '')}`}>{company.customerCare}</a></p>
              </div>
              <a className="btn" href={`tel:${company.customerCare.replace(/\s+/g, '')}`}>Call Customer Care <span aria-hidden="true">→</span></a>
            </article>
            <article className="contact-card">
              <span className="contact-card-icon" aria-hidden="true">@</span>
              <div>
                <h2>Email</h2>
                <p><a href={`mailto:${company.email}`}>{company.email}</a></p>
              </div>
              <a className="btn" href={`mailto:${company.email}`}>Send an Email <span aria-hidden="true">→</span></a>
            </article>
          </div>
        </div>
      </section>
    </>
  );
}
