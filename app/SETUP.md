# Setup guide

This package replaces your `app/` folder and adds a few files next to it (project root).

```
app/                      <- replace your current app/ folder with this one
content/posts/*.json      <- blog posts (edited from /keystatic)
keystatic.config.js       <- Keystatic CMS config
middleware.js             <- admin protection, layer 1
scripts/hash-password.mjs <- creates the password hash and session secret
next.config.example.js    <- security headers to merge into YOUR next.config.js
.env.example              <- list of environment variables
SETUP.md                  <- this file
```

Back up your old `app/` folder (or commit it) before replacing it.
If your project uses `src/`, put `app/` in `src/app/`, `middleware.js` in `src/`, and keep `content/`, `keystatic.config.js` and `scripts/` in the project root (then fix the `../../../keystatic.config` import in `app/(site)/blog/posts.js`, `app/(cms)/keystatic/keystatic.jsx` and `app/api/keystatic/[[...params]]/route.js` if the path changes).

## 1. Install packages

```
npm install @keystatic/core @keystatic/next jose bcryptjs @upstash/redis server-only
```

Tested with Next.js 16.5 and React 19 (Next.js 15 also works; `middleware.js` is the right file name for both).

## 2. Create your admin credentials

```
node scripts/hash-password.mjs            # asks for a password (12+ characters) -> ADMIN_PASSWORD_HASH_B64=...
node scripts/hash-password.mjs --secret   # -> SESSION_SECRET=...
```

Put `ADMIN_EMAIL`, `ADMIN_PASSWORD_HASH_B64` and `SESSION_SECRET` in `.env.local` (development) and in your hosting dashboard (production). Make sure `.env*.local` is in `.gitignore`.
Without these three values nobody can log in (the login fails closed).

## 3. Upstash Redis (rate limiting + login log)

1. Create a free database at upstash.com.
2. Copy the REST URL and REST token into `UPSTASH_REDIS_REST_URL` and `UPSTASH_REDIS_REST_TOKEN`.

In production, login is refused (503) if these are missing. In development an in-memory fallback is used.

## 4. Keystatic GitHub App (so edits are committed to your repo)

1. Put `NEXT_PUBLIC_KEYSTATIC_REPO=owner/repo` and `KEYSTATIC_STORAGE=github` in `.env.local`.
2. Run `npm run dev`, log in at `/admin/login`, open `/keystatic` and follow Keystatic's "create GitHub App" steps. Install the app on this repository only. Keystatic writes `KEYSTATIC_GITHUB_CLIENT_ID`, `KEYSTATIC_GITHUB_CLIENT_SECRET`, `KEYSTATIC_SECRET` and `NEXT_PUBLIC_KEYSTATIC_GITHUB_APP_SLUG` into your env file.
3. Copy those values into the hosting dashboard (they are needed at build time too), then delete `KEYSTATIC_STORAGE` from `.env.local`.
4. Add every editor who needs access as a collaborator on the GitHub repo.

## 5. Security headers

Merge the `headers()` function from `next.config.example.js` into your own `next.config.js`.
The Content-Security-Policy is in report-only mode on purpose. Open the site and `/keystatic` with the browser console open, fix anything it reports, then rename the header to `Content-Security-Policy`.

## 6. Daily use

- `/admin/login` -> sign in -> `/admin` (links to the content editor and the login activity page).
- Blog posts: `/keystatic` -> Blog posts. Saving commits to GitHub; the site rebuilds in a minute or two.
- Local development without GitHub: leave `KEYSTATIC_STORAGE` unset and edits are written to `content/posts/` on your disk.

## 7. Test checklist

- Correct login works; wrong password and wrong email give the same message.
- The 6th wrong attempt within 15 minutes returns "Too many failed attempts".
- Visiting `/admin`, `/admin/activity` or `/keystatic` while logged out redirects to `/admin/login`.
- `/api/keystatic/...` without a session returns 401.
- `/admin/login?next=https://evil.com` ignores the external address.
- Log out, then press Back: you cannot see admin pages.
- Public pages (`/`, `/products`, `/blog`, `/about`, `/contact`, `/homoeopathy`) look unchanged.

## Design decisions you should know about

- **Cookie is SameSite=Lax, not Strict.** Keystatic's GitHub login sends the browser back from github.com; browsers do not send Strict cookies on that return trip, so you would be asked to log in twice. Lax still blocks cross-site POST requests, and every state-changing route also checks the Origin header.
- **Counts failed logins only.** 5 failures per IP per 15 minutes and 10 failures per email per hour. Someone who knows your admin email could use up the 10 and lock you out for an hour (they cannot log in). Wait it out or delete the `rl:email:*` key in Upstash.
- **Session:** 8-hour absolute limit, 30-minute idle timeout. Changing `SESSION_SECRET` logs everyone out immediately.
- **Cookie name** is `__Host-admin_session` in production (Secure, needs https; localhost over http usually works in Chrome and Firefox, not Safari).
- **Next.js 16** prints "middleware is deprecated, use proxy". It still works. You can run `npx @next/codemod@canary middleware-to-proxy .` later.
- The admin pages and Keystatic live in their own route groups with their own root layout, so the public site's header, footer and CSS do not leak into the editor. URLs did not change.

## What was cleaned up

- Removed the unused `nav` import in `Footer.jsx`.
- Removed dead CSS (`.slide*`, `.catalog-number`, and all styles of the old local blog editor).
- Removed the `COVER` and `INDEX` entries from `catalogue` in `data.js` (they were never shown).
- Cached the image file list in `images.js`.
- Removed the stray whitespace in `products/page.js`.
- Removed the old browser-only editor (`admin/BlogEditor.jsx`, `blog/localPosts.js`, `blog/posts.json`). Posts now live in `content/posts/`.
- Not touched (please review): the three "advertisement" entries (pages 10, 34, 44) still show as products, the "CONFIRM these match..." comment in `data.js`, and anything in `public/` or `package.json`.
