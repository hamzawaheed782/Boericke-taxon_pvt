import 'server-only';
import bcrypt from 'bcryptjs';
import { createHash, timingSafeEqual } from 'node:crypto';
import { sessionConfigured } from './session';

// Server-only: never import this file from a 'use client' component.

// Valid bcrypt hash of a random throw-away string. Compared against when the email is
// wrong (or the server is misconfigured) so every attempt costs the same time.
const DUMMY_HASH = '$2b$12$EWuMYuncaeuHoyS3SZq10.zUC6OeRayE90CYWd7rsPJcBGQ1qeTQm';

const digest = (value) => createHash('sha256').update(value.toLowerCase()).digest();

let warned = false;
function readConfig() {
  const email = process.env.ADMIN_EMAIL;
  const hashB64 = process.env.ADMIN_PASSWORD_HASH_B64;
  if (!email || !hashB64 || !sessionConfigured()) {
    if (!warned) {
      warned = true;
      console.error('[admin-auth] ADMIN_EMAIL, ADMIN_PASSWORD_HASH_B64 or SESSION_SECRET (min 32 chars) is missing. Admin login is disabled.');
    }
    return null;
  }
  const hash = Buffer.from(hashB64, 'base64').toString('utf8');
  if (!/^\$2[aby]\$\d{2}\$/.test(hash)) {
    if (!warned) {
      warned = true;
      console.error('[admin-auth] ADMIN_PASSWORD_HASH_B64 is not a base64-encoded bcrypt hash. Admin login is disabled.');
    }
    return null;
  }
  return { email, hash };
}

export async function verifyCredentials(email, password) {
  const config = readConfig();
  const emailMatches = config ? timingSafeEqual(digest(email), digest(config.email)) : false;
  // Always run bcrypt so timing does not reveal whether the email was right.
  const passwordMatches = await bcrypt.compare(password, emailMatches ? config.hash : DUMMY_HASH);
  return Boolean(config) && emailMatches && passwordMatches;
}
