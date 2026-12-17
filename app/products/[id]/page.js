import Link from 'next/link';
import { notFound } from 'next/navigation';
import { company } from '../../data';
import { getProductById, products } from '../productData';
import ProductGallery from './ProductGallery';

export function generateStaticParams() {
  return products.map((product) => ({ id: String(product.id) }));
}

export async function generateMetadata({ params }) {
  const { id } = await params;
  const product = getProductById(id);

  return product ? {
    title: product.name,
    description: product.uses,
  } : {};
}

export default async function ProductDetailPage({ params }) {
  const { id } = await params;
  const product = getProductById(id);

  if (!product) notFound();

  const enquirySubject = encodeURIComponent(`Product enquiry: ${product.name}`);

  return (
    <div className="product-detail-page">
      <nav className="product-breadcrumb wrap" aria-label="Breadcrumb">
        <Link href="/">Home</Link><span aria-hidden="true">›</span>
        <Link href="/products/">Our Products</Link><span aria-hidden="true">›</span>
        <span aria-current="page">{product.name}</span>
      </nav>

      <section className="product-detail-hero wrap">
        <ProductGallery name={product.name} images={product.images} />
        <div className="product-detail-summary">
          <span className="product-detail-category">{product.category}</span>
          <h1>{product.name}</h1>
          <p className="product-detail-uses">{product.uses}</p>
          <div className="product-detail-facts">
            <div><span>Pack size</span><strong>{product.quantity}</strong></div>
            <div><span>Dosage</span><strong>{product.dosage}</strong></div>
          </div>
          <a className="product-enquiry-button" href={`mailto:${company.email}?subject=${enquirySubject}`}>
            Enquire about this product <span aria-hidden="true">→</span>
          </a>
          <p className="product-detail-note">Always read the product label and consult a qualified practitioner before use.</p>
        </div>
      </section>

      <section className="product-detail-information">
        <div className="wrap product-information-layout">
          <div>
            <span className="eyebrow">Product details</span>
            <h2>About {product.name}</h2>
            <p>{product.uses}</p>
          </div>
          <details className="product-composition" open>
            <summary>Composition</summary>
            <p>{product.composition}</p>
          </details>
        </div>
      </section>

      <section className="wrap product-detail-backlink">
        <Link href="/products/">← Browse all products</Link>
      </section>
    </div>
  );
}