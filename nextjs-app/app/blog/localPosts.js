'use client';

import { useMemo, useSyncExternalStore } from 'react';

const STORAGE_KEY = 'boericke-blog-editor-posts';
const STORAGE_EVENT = 'boericke-blog-editor-update';
const STORAGE_READ_ERROR = '__boericke_blog_storage_read_error__';
const slugPattern = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;

function getSavedPostsSnapshot() {
  if (process.env.NODE_ENV !== 'development') return null;

  try {
    return window.localStorage.getItem(STORAGE_KEY);
  } catch {
    return STORAGE_READ_ERROR;
  }
}

function subscribeToSavedPosts(callback) {
  window.addEventListener('storage', callback);
  window.addEventListener(STORAGE_EVENT, callback);
  return () => {
    window.removeEventListener('storage', callback);
    window.removeEventListener(STORAGE_EVENT, callback);
  };
}

function isValidDate(value) {
  if (typeof value !== 'string' || !/^\d{4}-\d{2}-\d{2}$/.test(value)) return false;
  const parsed = new Date(`${value}T00:00:00Z`);
  return !Number.isNaN(parsed.getTime()) && parsed.toISOString().slice(0, 10) === value;
}

function isValidPost(post) {
  return post
    && typeof post.slug === 'string'
    && slugPattern.test(post.slug)
    && typeof post.title === 'string'
    && post.title.trim()
    && isValidDate(post.date)
    && typeof post.excerpt === 'string'
    && post.excerpt.trim()
    && typeof post.image === 'string'
    && post.image.startsWith('/blog/')
    && typeof post.imageAlt === 'string'
    && post.imageAlt.trim()
    && Array.isArray(post.paragraphs)
    && post.paragraphs.length > 0
    && post.paragraphs.every((paragraph) => typeof paragraph === 'string' && paragraph.trim());
}

export function useLocalBlogPosts(initialPosts) {
  const savedPosts = useSyncExternalStore(subscribeToSavedPosts, getSavedPostsSnapshot, () => null);

  return useMemo(() => {
    if (savedPosts === null) return { posts: initialPosts, hasLocalChanges: false, error: '' };
    if (savedPosts === STORAGE_READ_ERROR) {
      return { posts: initialPosts, hasLocalChanges: false, error: 'Could not read saved posts from this browser.' };
    }

    try {
      const parsed = JSON.parse(savedPosts);
      if (!Array.isArray(parsed) || parsed.some((post) => !isValidPost(post))) {
        throw new Error('Saved blog data has an invalid format.');
      }
      return { posts: parsed, hasLocalChanges: true, error: '' };
    } catch (storageError) {
      const detail = storageError instanceof Error ? storageError.message : String(storageError);
      return {
        posts: initialPosts,
        hasLocalChanges: false,
        error: `Could not load saved browser data: ${detail}`,
      };
    }
  }, [initialPosts, savedPosts]);
}

export function saveLocalBlogPosts(posts) {
  window.localStorage.setItem(STORAGE_KEY, JSON.stringify(posts));
  window.dispatchEvent(new Event(STORAGE_EVENT));
}

export function clearLocalBlogPosts() {
  window.localStorage.removeItem(STORAGE_KEY);
  window.dispatchEvent(new Event(STORAGE_EVENT));
}
