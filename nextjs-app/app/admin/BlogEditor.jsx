'use client';

import Image from 'next/image';
import { useState } from 'react';
import { clearLocalBlogPosts, saveLocalBlogPosts, useLocalBlogPosts } from '../blog/localPosts';
const slugPattern = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;
const imageTypes = ['image/jpeg', 'image/png', 'image/webp', 'image/gif'];

function safeImageName(name) {
  return name
    .toLowerCase()
    .replace(/[^a-z0-9._-]+/g, '-')
    .replace(/-+/g, '-')
    .replace(/^-|-$/g, '');
}

function today() {
  const date = new Date();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  return `${date.getFullYear()}-${month}-${day}`;
}

function slugify(value) {
  return value
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '');
}

function isValidDate(value) {
  if (typeof value !== 'string' || !/^\d{4}-\d{2}-\d{2}$/.test(value)) return false;
  const parsed = new Date(`${value}T00:00:00Z`);
  return !Number.isNaN(parsed.getTime()) && parsed.toISOString().slice(0, 10) === value;
}

function blankForm() {
  return {
    title: '',
    slug: '',
    date: today(),
    excerpt: '',
    image: '/blog/',
    imageAlt: '',
    paragraphs: '',
  };
}

function formFromPost(post) {
  return { ...post, paragraphs: post.paragraphs.join('\n\n') };
}

export default function BlogEditor({ initialPosts }) {
  const { posts, error: savedError } = useLocalBlogPosts(initialPosts);
  const [form, setForm] = useState(null);
  const [editingSlug, setEditingSlug] = useState(null);
  const [notice, setNotice] = useState('');
  const [error, setError] = useState('');
  const [selectedImage, setSelectedImage] = useState(null);
  const [imagePreview, setImagePreview] = useState('');
  const [savedImageName, setSavedImageName] = useState('');

  function persistPosts(nextPosts, successMessage) {
    try {
      saveLocalBlogPosts(nextPosts);
      setError('');
      setNotice(successMessage);
      return true;
    } catch (storageError) {
      const detail = storageError instanceof Error ? storageError.message : String(storageError);
      setError(`Could not save blog data in this browser: ${detail}`);
      return false;
    }
  }

  function startNewPost() {
    setEditingSlug(null);
    setForm(blankForm());
    clearImageSelection();
    setNotice('');
    setError('');
  }

  function startEditing(post) {
    setEditingSlug(post.slug);
    setForm(formFromPost(post));
    clearImageSelection();
    setNotice('');
    setError('');
  }

  function clearImageSelection() {
    setSelectedImage(null);
    setImagePreview('');
    setSavedImageName('');
  }

  function cancelEditing() {
    setForm(null);
    setEditingSlug(null);
    clearImageSelection();
    setError('');
  }

  function selectImage(event) {
    const file = event.target.files && event.target.files[0];
    event.target.value = '';
    if (!file) return;

    if (!imageTypes.includes(file.type)) {
      setError('Choose a JPG, PNG, WebP, or GIF image.');
      return;
    }

    const name = safeImageName(file.name);
    if (!name || !/\.(jpe?g|png|webp|gif)$/.test(name)) {
      setError('The selected image needs a JPG, PNG, WebP, or GIF filename.');
      return;
    }

    setSelectedImage({ file, name });
    setImagePreview('');
    setSavedImageName('');
    setForm({ ...form, image: `/blog/${name}` });
    setError('');

    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        setImagePreview(reader.result);
      } else {
        setError('Could not preview the selected image.');
      }
    };
    reader.onerror = () => setError('Could not read the selected image.');
    reader.readAsDataURL(file);
  }

  async function saveImageToPublicFolder() {
    if (!selectedImage) return;
    if (typeof window.showDirectoryPicker !== 'function') {
      setError('This browser cannot save to a project folder directly. Download the image and copy it into nextjs-app/public/blog/.');
      return;
    }

    try {
      const directory = await window.showDirectoryPicker({ id: 'blog-image-directory', mode: 'readwrite' });
      if (directory.name.toLowerCase() !== 'blog') {
        throw new Error("Select the project's nextjs-app/public/blog/ folder.");
      }

      try {
        await directory.getFileHandle(selectedImage.name);
        if (!window.confirm(`${selectedImage.name} already exists. Replace it?`)) return;
      } catch (fileError) {
        if (fileError.name !== 'NotFoundError') throw fileError;
      }

      const fileHandle = await directory.getFileHandle(selectedImage.name, { create: true });
      const writable = await fileHandle.createWritable();
      await writable.write(selectedImage.file);
      await writable.close();
      setSavedImageName(selectedImage.name);
      setNotice(`Saved ${selectedImage.name} in the selected public/blog folder.`);
      setError('');
    } catch (uploadError) {
      if (uploadError.name === 'AbortError') return;
      const detail = uploadError instanceof Error ? uploadError.message : String(uploadError);
      setError(`Could not save the image: ${detail}`);
    }
  }

  function savePost(event) {
    event.preventDefault();
    const title = form.title.trim();
    const slug = (form.slug.trim() || slugify(title)).toLowerCase();
    const paragraphs = form.paragraphs.split(/\n\s*\n/).map((paragraph) => paragraph.trim()).filter(Boolean);

    if (!title || !form.date || !form.excerpt.trim() || !form.imageAlt.trim() || paragraphs.length === 0) {
      setError('Complete every field and add at least one article paragraph.');
      return;
    }
    if (!isValidDate(form.date)) {
      setError('Choose a valid publication date.');
      return;
    }
    if (!slugPattern.test(slug)) {
      setError('Use a URL-friendly slug with lowercase letters, numbers, and hyphens only.');
      return;
    }
    if (!form.image.trim().startsWith('/blog/')) {
      setError('Store the image in public/blog/ and enter a path beginning with /blog/.');
      return;
    }
    if (selectedImage && savedImageName !== selectedImage.name) {
      setError('Save the selected image into public/blog/ before saving this post.');
      return;
    }
    if (posts.some((post) => post.slug === slug && post.slug !== editingSlug)) {
      setError('That slug is already used by another post.');
      return;
    }

    const post = {
      slug,
      title,
      date: form.date,
      excerpt: form.excerpt.trim(),
      image: form.image.trim(),
      imageAlt: form.imageAlt.trim(),
      paragraphs,
    };
    const nextPosts = editingSlug
      ? posts.map((existing) => (existing.slug === editingSlug ? post : existing))
      : [post, ...posts];

    if (persistPosts(nextPosts, editingSlug ? 'Post updated in this browser.' : 'Post created in this browser.')) {
      setForm(null);
      setEditingSlug(null);
      clearImageSelection();
    }
  }

  function deletePost(slug) {
    const post = posts.find((item) => item.slug === slug);
    if (!post || !window.confirm(`Delete "${post.title}" from this browser's saved list?`)) return;

    const nextPosts = posts.filter((item) => item.slug !== slug);
    if (persistPosts(nextPosts, 'Post removed from this browser.')) {
      if (editingSlug === slug) cancelEditing();
    }
  }

  function exportPosts() {
    const file = new Blob([`${JSON.stringify(posts, null, 2)}\n`], { type: 'application/json' });
    const url = window.URL.createObjectURL(file);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'posts.json';
    document.body.appendChild(link);
    link.click();
    link.remove();
    window.setTimeout(() => window.URL.revokeObjectURL(url), 1000);
    setNotice('Downloaded posts.json. Replace app/blog/posts.json with it, then commit and redeploy.');
    setError('');
  }

  function resetPosts() {
    if (!window.confirm('Discard browser-saved changes and restore the posts shipped with the project?')) return;
    try {
      clearLocalBlogPosts();
      setError('');
      setNotice('Restored the original project posts in this browser.');
      cancelEditing();
    } catch (storageError) {
      const detail = storageError instanceof Error ? storageError.message : String(storageError);
      setError(`Could not reset saved blog data in this browser: ${detail}`);
    }
  }

  return (
    <section className="wrap section admin-editor">
      <div className="admin-notice">
        <strong>Local-only editor:</strong> edits save in this browser and preview immediately on its <code>/blog</code> page,
        but are not published to visitors.
        Download the JSON file, replace <code>app/blog/posts.json</code>, then commit and redeploy to publish.
        For a new image, select a file and save it into the project’s <code>nextjs-app/public/blog/</code> folder.
      </div>

      <div className="admin-toolbar">
        <button className="admin-button" type="button" onClick={startNewPost}>Create post</button>
        <button className="admin-button admin-button-secondary" type="button" onClick={exportPosts}>
          Download posts.json
        </button>
        <button className="admin-button admin-button-secondary" type="button" onClick={resetPosts}>
          Reset local edits
        </button>
      </div>

      {(error || savedError) && <p className="admin-message admin-error" role="alert">{error || savedError}</p>}
      {notice && <p className="admin-message" role="status">{notice}</p>}

      {form && (
        <form className="admin-form" onSubmit={savePost}>
          <h2>{editingSlug ? 'Edit post' : 'Create a post'}</h2>
          <div className="admin-form-grid">
            <label className="admin-field">
              Title
              <input
                required
                value={form.title}
                onChange={(event) => setForm({ ...form, title: event.target.value })}
              />
            </label>
            <label className="admin-field">
              URL slug
              <input
                value={form.slug}
                placeholder={slugify(form.title) || 'post-title'}
                onChange={(event) => setForm({ ...form, slug: event.target.value })}
              />
            </label>
            <label className="admin-field">
              Publication date
              <input
                required
                type="date"
                value={form.date}
                onChange={(event) => setForm({ ...form, date: event.target.value })}
              />
            </label>
            <label className="admin-field admin-field-wide">
              Short summary
              <textarea
                required
                rows="2"
                value={form.excerpt}
                onChange={(event) => setForm({ ...form, excerpt: event.target.value })}
              />
            </label>
            <label className="admin-field">
              Image path
              <input
                required
                value={form.image}
                placeholder="/blog/my-image.jpg"
                onChange={(event) => setForm({ ...form, image: event.target.value })}
              />
            </label>
            <label className="admin-field admin-field-wide">
              Upload image
              <input
                type="file"
                accept="image/jpeg,image/png,image/webp,image/gif"
                onChange={selectImage}
              />
              <small>Choose a JPG, PNG, WebP, or GIF, then save it into the project’s public/blog folder.</small>
            </label>
            {selectedImage && (
              <div className="admin-image-upload admin-field-wide">
                {imagePreview && (
                  <Image src={imagePreview} alt="Selected blog image preview" width={240} height={135} unoptimized />
                )}
                <div>
                  <p><strong>{selectedImage.name}</strong></p>
                  <button
                    className="admin-button admin-button-secondary"
                    type="button"
                    onClick={saveImageToPublicFolder}
                  >
                    Save image to public/blog
                  </button>
                  {!savedImageName && imagePreview && (
                    <div className="admin-help">
                      <p><a href={imagePreview} download={selectedImage.name}>Download image for manual copy</a></p>
                      <button
                        className="admin-button admin-button-secondary"
                        type="button"
                        onClick={() => {
                          setSavedImageName(selectedImage.name);
                          setNotice('Marked as copied. Confirm the file is in nextjs-app/public/blog/.');
                        }}
                      >
                        I copied it into public/blog
                      </button>
                    </div>
                  )}
                  {savedImageName && <p className="admin-help">Image saved; its blog path is {`/blog/${savedImageName}`}.</p>}
                </div>
              </div>
            )}
            <label className="admin-field">
              Image description
              <input
                required
                value={form.imageAlt}
                onChange={(event) => setForm({ ...form, imageAlt: event.target.value })}
              />
            </label>
            <label className="admin-field admin-field-wide">
              Article paragraphs (separate paragraphs with a blank line)
              <textarea
                required
                rows="10"
                value={form.paragraphs}
                onChange={(event) => setForm({ ...form, paragraphs: event.target.value })}
              />
            </label>
          </div>
          <div className="admin-toolbar">
            <button className="admin-button" type="submit">Save post locally</button>
            <button className="admin-button admin-button-secondary" type="button" onClick={cancelEditing}>
              Cancel
            </button>
          </div>
        </form>
      )}

      <div className="admin-posts">
        <h2>Posts ({posts.length})</h2>
        {posts.length === 0 && <p>No posts yet. Create one to get started.</p>}
        {posts.map((post) => (
          <div className="admin-post" key={post.slug}>
            <div>
              <h3>{post.title}</h3>
              <p><code>/blog/{post.slug}/</code></p>
            </div>
            <div className="admin-post-actions">
              <button className="admin-button admin-button-secondary" type="button" onClick={() => startEditing(post)}>
                Edit
              </button>
              <button className="admin-button admin-button-danger" type="button" onClick={() => deletePost(post.slug)}>
                Delete
              </button>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
