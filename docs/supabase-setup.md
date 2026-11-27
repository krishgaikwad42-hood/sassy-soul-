# Supabase Setup Guide

## 1. Create Project

1. Go to https://supabase.com and sign in
2. Click **New Project**
3. Choose your organisation
4. Set a project name (e.g., `sassy-soul-production`)
5. Set a **strong database password** — save this securely
6. Select a region close to India (e.g., `ap-south-1` Singapore or `ap-southeast-1`)
7. Click **Create new project** and wait ~2 minutes

## 2. Get API Keys

1. Go to **Project Settings** → **API**
2. Copy:
   - **Project URL** → `NEXT_PUBLIC_SUPABASE_URL`
   - **anon public** key → `NEXT_PUBLIC_SUPABASE_ANON_KEY`
   - **service_role** key → `SUPABASE_SERVICE_ROLE_KEY` ⚠️ Keep this secret

## 3. Run Database Migrations

In your project root, run:

```bash
# Install Supabase CLI first
npm install -g supabase

# Login
supabase login

# Link your project
supabase link --project-ref YOUR_PROJECT_REF

# Run all migrations
supabase db push
```

Or paste each file from `supabase/migrations/` into the **SQL Editor** in the Supabase dashboard (in order).

## 4. Configure Authentication

1. Go to **Authentication** → **Settings**
2. Set **Site URL**: `https://www.sassysoulcreation.com`
3. Add **Redirect URLs**:
   - `http://localhost:3000/**`
   - `https://www.sassysoulcreation.com/**`
4. Under **Email Auth** — keep enabled
5. Under **Email Templates** — customise if desired

### Disable Email Confirmation (for admin setup)
For initial setup, go to **Authentication** → **Settings** → disable **Enable email confirmations** temporarily, then re-enable once deployed.

## 5. Create Admin User

1. Go to **Authentication** → **Users** → **Invite user**
2. Enter your admin email
3. After creating, go to **SQL Editor** and run:

```sql
UPDATE profiles 
SET role = 'ADMIN'
WHERE id = (SELECT id FROM auth.users WHERE email = 'your-admin@email.com');
```

## 6. Enable Row Level Security

RLS is enabled in the migrations. Verify:

1. Go to **Table Editor**
2. Click each table → verify **RLS enabled** badge is shown
3. Check **Policies** tab for each table

## 7. Configure Storage (optional for logo/assets)

1. Go to **Storage** → **New bucket**
2. Create bucket: `assets` (public)
3. Create bucket: `private-media` (private)

## 8. Add Environment Variables

Add to `.env.local`:

```
NEXT_PUBLIC_SUPABASE_URL=https://yourproject.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_anon_key
SUPABASE_SERVICE_ROLE_KEY=your_service_role_key
```

## 9. Test Connection

```bash
npm run dev
```

Navigate to `/admin` — you should be redirected to `/admin/login`.
Log in with your admin credentials to verify authentication works.

## Troubleshooting

| Issue | Solution |
|---|---|
| "Invalid API key" | Check `NEXT_PUBLIC_SUPABASE_ANON_KEY` is correct |
| Auth redirect loop | Verify Site URL in Supabase Auth settings |
| RLS errors | Run migrations in order; check policies in dashboard |
| "relation does not exist" | Migrations not run yet — run `supabase db push` |
