'use client';

import Image from 'next/image';
import Link from 'next/link';
import { formatPostDate } from './postUtils';

export default function BlogPostsGrid({ posts }) {
  return (
    <>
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
