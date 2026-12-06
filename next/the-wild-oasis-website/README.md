# The Wild Oasis · website (Saadi's edition)

The guest-facing Next.js 14 site from Jonas Schmedtmann's *The Ultimate React Course* (Part 5), rebuilt by **Saadi Shamallakh** so it deploys with **zero secrets and no database**.

**Live:** https://the-wild-oasis-saadi.vercel.app · **All course projects:** https://xsaadix.github.io/react-course-projects/

## What changed from the course version

| Course | This edition |
| --- | --- |
| Supabase tables for cabins, guests, bookings, settings | `app/_lib/cabins-data.js` + a per-visitor store in an httpOnly cookie (`app/_lib/store.js`) |
| NextAuth + Google OAuth | Demo check-in form: pick a name, get a cookie session with a generated avatar (`app/_lib/auth.js`) |
| `middleware = auth` (NextAuth) | Plain middleware that checks the session cookie and redirects to `/login` |
| Images from Supabase Storage | Local `/public/cabins/*.jpg` |
| restcountries API | Offline country list with flagcdn flags |
| Google Fonts at build time | Self-hosted Josefin Sans from npm |

`data-service.js` keeps **the same function names and return shapes**, so every page, Server Component and Server Action from the course works unchanged. Only the data source moved.

Extra touches: guest dashboard with reservation and night counts, "Reset demo data", Saadi's edition hero line, Open Graph/Twitter share card.

## Run it

```bash
npm install
npm run dev
```

Set `NEXT_PUBLIC_SITE_URL` if you deploy under a different domain (used for share-card URLs).
