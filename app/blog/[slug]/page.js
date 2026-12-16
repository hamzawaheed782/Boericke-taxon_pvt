import { notFound } from 'next/navigation';
import BlogPostContent from './BlogPostContent';
import { getPostBySlug, getPosts } from '../posts';

export function generateStaticParams() {
  return getPosts().map((post) => ({ slug: post.slug }));
}

export default async function BlogPostPage({ params }) {
  const { slug } = await params;
  const post = getPostBySlug(slug);
  if (!post) notFound();
  return <BlogPostContent post={post} />;
}
