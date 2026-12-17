import PageTitle from '../../components/PageTitle';
import { company } from '../../data';

export const metadata = { title: 'Contact Us' };

export default function Contact() {
  return (
    <>
      <PageTitle>Contact Us</PageTitle>
      <section className="wrap section">
        <p className="order-intro">To place an order, please call our customer care number or email us. Our team will be happy to assist you.</p>
        <div className="grid">
          <div className="box">
            <h2>Customer Care</h2>
            <p><a href={`tel:${company.customerCare}`}>{company.customerCare}</a></p>
            <a className="btn" href={`tel:${company.customerCare}`}>Call Customer Care</a>
          </div>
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
