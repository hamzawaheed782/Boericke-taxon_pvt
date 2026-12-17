import { notFound } from 'next/navigation';
import BlogPostContent from './BlogPostContent';
import { getPostBySlug, getPosts } from '../posts';

export const dynamicParams = false;

export async function generateStaticParams() {
  const posts = await getPosts();
  return posts.map((post) => ({ slug: post.slug }));
}

export default async function BlogPostPage({ params }) {
  const { slug } = await params;
  const post = await getPostBySlug(slug);

  if (!post) notFound();

  return <BlogPostContent post={post} />;
}
