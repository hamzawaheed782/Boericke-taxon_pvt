import Image from 'next/image';
import Link from 'next/link';
import PageTitle from '../components/PageTitle';
import BlogPostsGrid from './BlogPostsGrid';
import { getPosts } from './posts';
import { formatPostDate } from './postUtils';

export const metadata = {
  title: 'Blog',
  description: 'Company announcements, catalogue updates, and general information from Boericke & Taxon Labs.',
};

export default function BlogPage() {
  const posts = getPosts();
  const [featuredPost, ...latestPosts] = posts;

  return (
    <>
      <PageTitle>Blog</PageTitle>
      <section className="blog-feature-section">
        <div className="wrap section">
          <div className="section-heading">
            <span className="eyebrow">Read &amp; discover</span>
            <h2>Featured Article</h2>
            <p className="blog-intro">Practical guides, company announcements, catalogue updates, and general information from Boericke &amp; Taxon Labs.</p>
          </div>
          {featuredPost ? (
            <article className="blog-featured-card">
              <Link href={`/blog/${featuredPost.slug}/`} className="blog-featured-image" aria-label={`Read ${featuredPost.title}`}>
                <Image src={featuredPost.image} alt={featuredPost.imageAlt} width={1200} height={675} priority />
              </Link>
              <div className="blog-featured-content">
                <span className="blog-category-label">Company update</span>
                <p className="blog-meta"><time dateTime={featuredPost.date}>{formatPostDate(featuredPost.date)}</time></p>
                <h3>{featuredPost.title}</h3>
                <p>{featuredPost.excerpt}</p>
                <Link href={`/blog/${featuredPost.slug}/`} className="btn">Read Article <span aria-hidden="true">→</span></Link>
              </div>
            </article>
          ) : <p>No blog posts are available yet.</p>}
        </div>
      </section>
      <section className="tint blog-latest-section">
        <div className="wrap section">
          <div className="section-heading">
            <span className="eyebrow">From the blog</span>
            <h2>Latest Articles</h2>
          </div>
          <BlogPostsGrid posts={latestPosts} />
        </div>
      </section>
    </>
  );
}
