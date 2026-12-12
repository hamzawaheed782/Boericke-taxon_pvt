'use client';

import Image from 'next/image';
import Link from 'next/link';
import PageTitle from '../../components/PageTitle';
import { formatPostDate } from '../posts';
import { useLocalBlogPosts } from '../localPosts';

export default function BlogPostContent({ slug, initialPosts }) {
  const { posts, hasLocalChanges, error } = useLocalBlogPosts(initialPosts);
  const post = posts.find((item) => item.slug === slug);

  if (!post) {
    return (
      <>
        <PageTitle>{hasLocalChanges ? 'Post not found' : 'Loading post...'}</PageTitle>
        <section className="wrap section">
          {error && <p className="blog-preview-error" role="alert">{error}</p>}
          <p>
            {hasLocalChanges
              ? 'This post is not in the locally saved blog list.'
              : 'Loading the locally saved blog post…'}
          </p>
          <Link href="/blog/" className="blog-back">← All blog posts</Link>
        </section>
      </>
    );
  }

  return (
    <>
      <PageTitle>{post.title}</PageTitle>
      <article className="wrap section blog-article">
        {hasLocalChanges && (
          <p className="blog-preview-note">
            Showing local browser edits. Download <code>posts.json</code> from the local editor and redeploy to publish them.
          </p>
        )}
        <Link href="/blog/" className="blog-back">← All blog posts</Link>
        <Image
          className="blog-hero-image"
          src={post.image}
          alt={post.imageAlt}
          width={1200}
          height={675}
          loading="eager"
        />
        <p className="blog-meta"><time dateTime={post.date}>{formatPostDate(post.date)}</time></p>
        <div className="prose blog-article-content">
          {post.paragraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
        </div>
      </article>
    </>
  );
}
