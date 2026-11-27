# Sassy Soul Creation PhotoFilms

Full-stack wedding photography and cinematography platform built with **Next.js (App Router)**, **TypeScript**, **Tailwind CSS**, **Supabase**, and **Google Drive API v3** (server-side Service Account).

## Architecture Overview

- **Public Studio Site**: Home, About, Services, Portfolio (`/portfolio`, `/portfolio/[slug]`), Wedding Stories (`/weddings`, `/weddings/[slug]`), Packages, Contact, and Enquiry form (`/enquire`).
- **Private Client Galleries**: Authenticated client portal (`/client/login`, `/my-gallery`, `/my-gallery/[eventSlug]`) backed by Supabase Auth & Row-Level Security (`wedding_clients`).
- **Admin Dashboard**: Protected `/admin` workspace for weddings, Google Drive folder sync, media library, portfolio projects, packages, testimonials, enquiries, bookings, client access, site settings, and audit logs.
- **Server-Side Google Drive Integration**: Scans wedding folders and ceremony subfolders using a Service Account (`lib/google-drive/client.ts`, `lib/google-drive/sync.ts`) and proxies thumbnails securely via `/api/drive/thumbnail`.

## Getting Started

1. Copy `.env.example` to `.env.local` and fill in your Supabase and Google Cloud credentials (`PENDING_SETUP` placeholders are safe for local UI preview).
2. Install dependencies:
   ```bash
   npm install
   ```
3. Run the development server:
   ```bash
   npm run dev
   ```

## Setup Guides

- [Supabase Setup](docs/supabase-setup.md)
- [Google Cloud & Drive Setup](docs/google-cloud-setup.md)
- [Vercel Deployment](docs/deployment.md)
