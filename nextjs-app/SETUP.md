# Admin panel setup

## 1. Files in this zip
Copy over your project (same folders). Products, home, about and contact pages are unchanged.
- DELETE any old `middleware.js` / `proxy.js` in the project root (the old admin used it; it is no longer needed and may import removed files).
- DELETE `app/blog/posts.json` if it still exists (posts now live in `content/blog/`).

## 2. Dependencies
    npm install @keystatic/core @keystatic/next
    npm uninstall @upstash/redis @upstash/ratelimit bcryptjs jose

## 3. Password hash
    node scripts/hash-password.mjs
Paste the printed `ADMIN_PASSWORD_HASH=...` line into `.env.local` and into your host's environment variables.
Sessions are signed with this hash, so changing the password logs everyone out.

## 4. Keystatic on the live site (GitHub mode)
1. Create a GitHub App: GitHub > Settings > Developer settings > GitHub Apps > New.
   - Callback URL: https://YOUR-DOMAIN/api/keystatic/github/oauth/callback
   - Also add http://127.0.0.1:3000/api/keystatic/github/oauth/callback for testing
   - Request user authorization during installation: on
   - Repository permission: Contents = Read and write
   - Install the app on your repository.
2. Add these env vars on your host (see `.env.example`):
   NEXT_PUBLIC_KEYSTATIC_REPO (owner/repo), NEXT_PUBLIC_KEYSTATIC_GITHUB_APP_SLUG,
   KEYSTATIC_GITHUB_CLIENT_ID, KEYSTATIC_GITHUB_CLIENT_SECRET, KEYSTATIC_SECRET (any long random string).
3. The first time you open /keystatic you sign in with GitHub once (after the password login).
   Each Save commits to the repo and the host redeploys.

Local development needs no GitHub App: `npm run dev`, log in, open /keystatic; it edits the files directly.
