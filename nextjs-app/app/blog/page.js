import PageTitle from '../components/PageTitle';
import BlogPostsGrid from './BlogPostsGrid';
import { getPosts } from './posts';

export const metadata = {
  title: 'Blog',
  description: 'Company announcements, catalogue updates, and general information from Boericke & Taxon Labs.',
};

export default function BlogPage() {
  return (
    <>
      <PageTitle>Blog</PageTitle>
      <section className="wrap section">
        <p className="blog-intro">
          Company announcements, catalogue updates, and general information from Boericke &amp; Taxon Labs.
        </p>
        <BlogPostsGrid posts={getPosts()} />
      </section>
    </>
  );
}
