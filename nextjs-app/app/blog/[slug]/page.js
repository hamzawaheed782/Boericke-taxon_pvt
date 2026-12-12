import { notFound } from 'next/navigation';
import BlogPostContent from './BlogPostContent';
import { getPostBySlug, posts } from '../posts';

export function generateStaticParams() {
  return posts.map((post) => ({ slug: post.slug }));
}

export default async function BlogPostPage({ params }) {
  const { slug } = await params;
  const post = getPostBySlug(slug);

  if (!post && process.env.NODE_ENV === 'production') notFound();

  return <BlogPostContent slug={slug} initialPosts={posts} />;
}
