import { notFound } from 'next/navigation';
import PageTitle from '../components/PageTitle';
import BlogEditor from './BlogEditor';
import { posts } from '../blog/posts';

export default function AdminPage() {
  if (process.env.NODE_ENV === 'production') notFound();

  return (
    <>
      <PageTitle>Local Blog Editor</PageTitle>
      <BlogEditor initialPosts={posts} />
    </>
  );
}
