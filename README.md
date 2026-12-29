# faiz.cc — Faiz Ahmed Portfolio

Rebuilt with React (Next.js). Includes:
- Homepage with latest experience (Mawajed Trading, 2024–Present), skills, and projects
- Admin dashboard at `/admin` to add/edit/delete projects with image upload
- Admin password: set `ADMIN_PASSWORD` environment variable in hosting (default for local dev only)

## Run locally
npm install
npm run dev

## Deploy (Vercel, free)
1. Create a free account at vercel.com
2. Import this project (GitHub) or run: npx vercel --prod
3. Set environment variable ADMIN_PASSWORD to a strong password
4. Project Settings > Domains > Add faiz.cc and www.faiz.cc
5. At your DNS provider set:
   - A record: Host @ -> 76.76.21.21
   - CNAME record: Host www -> cname.vercel-dns.com
   (If Vercel dashboard shows different project-specific values, use those.)

## Database (Supabase, free) — required for /admin in production
Projects now save server-side so visitors see what you add in /admin.
1. Create a free project at supabase.com
2. SQL Editor: run `supabase/schema.sql` from this repo
3. In Vercel env vars add:
   - `NEXT_PUBLIC_SUPABASE_URL` (Project Settings > API > Project URL)
   - `SUPABASE_SERVICE_ROLE_KEY` (service_role key — server only, never share)
   - `ADMIN_PASSWORD` (strong password for /admin)
4. Redeploy. Until these are set, the homepage shows starter projects and /admin cannot save.
