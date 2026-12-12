'use client';

import Image from 'next/image';
import Link from 'next/link';
import { formatPostDate } from './posts';
import { useLocalBlogPosts } from './localPosts';

export default function BlogPostsGrid({ initialPosts }) {
  const { posts, hasLocalChanges, error } = useLocalBlogPosts(initialPosts);

  return (
    <>
      {hasLocalChanges && (
        <p className="blog-preview-note">
          Showing local browser edits. Download <code>posts.json</code> from the local editor and redeploy to publish them.
        </p>
      )}
      {error && <p className="blog-preview-error" role="alert">{error}</p>}
      {posts.length === 0 ? <p>No blog posts are available yet.</p> : (
        <div className="blog-grid">
          {posts.map((post, index) => (
            <Link href={`/blog/${post.slug}/`} className="blog-card" key={post.slug}>
              <div className="blog-card-image">
                <Image
                  src={post.image}
                  alt={post.imageAlt}
                  width={1200}
                  height={675}
                  loading={index === 0 ? 'eager' : 'lazy'}
                />
              </div>
              <div className="blog-card-content">
                <p className="blog-meta"><time dateTime={post.date}>{formatPostDate(post.date)}</time></p>
                <h2>{post.title}</h2>
                <p>{post.excerpt}</p>
                <span className="blog-read-more">Read article →</span>
              </div>
            </Link>
          ))}
        </div>
      )}
    </>
  );
}
