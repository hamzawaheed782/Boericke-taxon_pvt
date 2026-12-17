import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { categoryNames, products } from '../../products/productData';

export const dynamicParams = false;

export function generateStaticParams() {
  return Object.keys(categoryNames).map((slug) => ({ slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const categoryName = categoryNames[slug];

  return categoryName ? {
    title: `${categoryName} Products`,
    description: `Browse Boericke & Taxon Labs products in the ${categoryName} category.`,
  } : {};
}

export default async function HealthCategoryPage({ params }) {
  const { slug } = await params;
  const categoryName = categoryNames[slug];

  if (!categoryName) notFound();

  const categoryProducts = products.filter((product) => product.catagory === slug);

  return (
    <div className="health-category-page">
      <section className="wrap health-category-wrap health-category-page-heading">
        <h1>{categoryName}</h1>
        <nav className="health-category-breadcrumb" aria-label="Breadcrumb">
          <Link href="/">Home</Link>
          <span aria-hidden="true">&gt;</span>
          <span aria-current="page">{categoryName}</span>
        </nav>
        <p>Browse products listed in the {categoryName} health category.</p>
      </section>

      <section className="wrap health-category-wrap health-category-catalog" aria-labelledby="category-products-heading">
        <div className="health-category-catalog-heading">
          <h2 id="category-products-heading">{categoryName} Products</h2>
          <span className="health-category-count">{categoryProducts.length} {categoryProducts.length === 1 ? 'product' : 'products'}</span>
        </div>
        {categoryProducts.length > 0 ? (
          <div className="health-category-product-grid">
            {categoryProducts.map((product) => (
              <article className="health-category-product-card" key={product.id}>
                <Link className="health-category-product-image" href={`/products/${product.id}/`} aria-label={`View ${product.name}`}>
                  <Image src={product.images[0]} alt={`${product.name} catalogue image`} width={720} height={720} />
                </Link>
                <div className="health-category-product-copy">
                  <h3><Link href={`/products/${product.id}/`}>{product.name}</Link></h3>
                  <p>{product.uses}</p>
                  <Link className="health-category-product-link" href={`/products/${product.id}/`}>
                    View product details <span aria-hidden="true">→</span>
                  </Link>
                </div>
              </article>
            ))}
          </div>
        ) : (
          <p className="health-category-empty">There are currently no products listed in this category.</p>
        )}
      </section>
    </div>
  );
}
