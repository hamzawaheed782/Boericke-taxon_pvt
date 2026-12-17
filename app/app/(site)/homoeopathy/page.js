import PageTitle from '../../components/PageTitle';
import Slot from '../../components/Slot';

export const metadata = { title: 'About Homoeopathy' };

export default function Homoeopathy() {
  return (
    <>
      <PageTitle>About Homoeopathy</PageTitle>
      <section className="wrap section prose">
        <Slot name="homoeopathy" alt="Homoeopathy" className="wide" />
        <h2>Origins</h2>
        <p>Homoeopathy was developed by the German physician Samuel Hahnemann in the late 18th century. In India it is regulated and falls under the Ministry of AYUSH.</p>
        <h2>Principles</h2>
        <p>It is based on the idea of &ldquo;like cures like&rdquo;, and on preparing remedies through repeated dilution and shaking, known as potentisation.</p>
        <h2>Using Medicines Responsibly</h2>
        <p>Scientific reviews have not found reliable evidence that homoeopathy is effective for specific health conditions. Do not use it in place of treatment advised for a serious or urgent illness. Consult a qualified practitioner, and check the label for composition, batch number, expiry date and manufacturing licence number.</p>
      </section>
    </>
  );
}
