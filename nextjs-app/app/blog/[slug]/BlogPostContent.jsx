'use client';

import Image from 'next/image';
import Link from 'next/link';
import PageTitle from '../../components/PageTitle';
import { formatPostDate } from '../postUtils';

export default function BlogPostContent({ post }) {
  return (
    <>
      <PageTitle>{post.title}</PageTitle>
      <article className="wrap section blog-article">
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
