import '../globals.css';
import Header from '../components/Header';
import Footer from '../components/Footer';
import OrderButton from '../components/OrderButton';
import { company } from '../data';

export const metadata = {
  title: { default: `${company.name} | Homoeopathy`, template: `%s | ${company.name}` },
  description: `${company.legalName}, a company in the homoeopathic medicine sector, Uttar Pradesh, India.`,
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <Header />
        <main>{children}</main>
        <Footer />
        <OrderButton />
      </body>
    </html>
  );
}
