# Deployment Guide — Vercel + GitHub

## Prerequisites

- GitHub account
- Vercel account (free tier works)
- Supabase project configured (see `supabase-setup.md`)
- Google Cloud configured (see `google-cloud-setup.md`)
- Custom domain (optional but recommended)

## 1. Push to GitHub

```bash
cd C:\Users\krish\Downloads\wedding3.0\sassy-soul

git init
git add .
git commit -m "Initial commit — Sassy Soul Creation PhotoFilms"

# Create a new repo on GitHub first, then:
git remote add origin https://github.com/YOUR_USERNAME/sassy-soul.git
git branch -M main
git push -u origin main
```

**VERIFY `.gitignore` contains `.env.local` before pushing!**

## 2. Connect to Vercel

1. Go to https://vercel.com → **New Project**
2. Import your GitHub repository
3. Framework: **Next.js** (auto-detected)
4. Root Directory: leave empty (project root)
5. Click **Deploy** (will fail without env vars — that's OK)

## 3. Configure Environment Variables

In Vercel project settings → **Environment Variables**:

| Key | Value | Environments |
|---|---|---|
| `NEXT_PUBLIC_SUPABASE_URL` | your URL | All |
| `NEXT_PUBLIC_SUPABASE_ANON_KEY` | your anon key | All |
| `SUPABASE_SERVICE_ROLE_KEY` | your service role key | Production, Preview |
| `GOOGLE_SERVICE_ACCOUNT_EMAIL` | your SA email | Production, Preview |
| `GOOGLE_SERVICE_ACCOUNT_PRIVATE_KEY` | your private key | Production, Preview |
| `GOOGLE_DRIVE_ROOT_FOLDER_ID` | your folder ID | All |
| `NEXT_PUBLIC_SITE_URL` | https://your-domain.com | Production |

After adding env vars, click **Redeploy**.

## 4. Configure Domain

1. In Vercel project → **Settings** → **Domains**
2. Add your custom domain (e.g., `sassysoulcreation.com`)
3. Follow DNS configuration instructions
4. Wait for SSL certificate (usually < 5 minutes)

## 5. Configure next.config.ts for Production

The `next.config.ts` already includes:
- Google Drive domain for images
- Security headers
- Image optimization config

## 6. Run Database Migrations on Production Supabase

```bash
supabase link --project-ref YOUR_PROD_PROJECT_REF
supabase db push
```

## 7. Verify Production Checklist

```
□ Site loads at custom domain
□ HTTPS working (green lock)
□ /admin redirects to /admin/login (not logged in)
□ Admin login works
□ Client login works
□ Portfolio loads
□ Enquiry form submits
□ Drive sync works (after credentials)
□ No .env files in git history
□ No console errors in browser
```

## Automatic Deployments

Every push to `main` triggers a Vercel deployment.
PRs get preview deployments automatically.

## Rollback

In Vercel dashboard → **Deployments** → click any previous deployment → **Promote to Production**.
