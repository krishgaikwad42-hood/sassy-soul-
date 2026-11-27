-- ============================================================
-- Migration 001: Core Schema
-- Sassy Soul Creation PhotoFilms
-- Run via: supabase db push  OR paste into Supabase SQL Editor
-- ============================================================

-- Enable UUID generation
CREATE EXTENSION IF NOT EXISTS "pgcrypto";

-- ─── profiles ─────────────────────────────────────────────────────────────
CREATE TABLE IF NOT EXISTS profiles (
  id          uuid PRIMARY KEY REFERENCES auth.users ON DELETE CASCADE,
  role        text NOT NULL DEFAULT 'CLIENT'
              CHECK (role IN ('ADMIN', 'SUPER_ADMIN', 'CLIENT')),
  full_name   text,
  phone       text,
  avatar_url  text,
  created_at  timestamptz NOT NULL DEFAULT now(),
  updated_at  timestamptz NOT NULL DEFAULT now()
);

-- Auto-create profile on new user signup
CREATE OR REPLACE FUNCTION handle_new_user()
RETURNS TRIGGER LANGUAGE plpgsql SECURITY DEFINER SET search_path = public AS $$
BEGIN
  INSERT INTO public.profiles (id, full_name)
  VALUES (NEW.id, NEW.raw_user_meta_data->>'full_name')
  ON CONFLICT (id) DO NOTHING;
  RETURN NEW;
END;
$$;

DROP TRIGGER IF EXISTS on_auth_user_created ON auth.users;
CREATE TRIGGER on_auth_user_created
  AFTER INSERT ON auth.users
  FOR EACH ROW EXECUTE FUNCTION handle_new_user();

-- ─── weddings ─────────────────────────────────────────────────────────────
CREATE TABLE IF NOT EXISTS weddings (
  id                      uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  slug                    text UNIQUE NOT NULL,
  couple_name             text NOT NULL,
  bride_name              text,
  groom_name              text,
  wedding_date            date,
  location                text,
  venue                   text,
  description             text,
  cover_image_url         text,
  story                   text,
  status                  text NOT NULL DEFAULT 'DRAFT'
                          CHECK (status IN ('DRAFT', 'PUBLISHED', 'ARCHIVED')),
  drive_folder_id         text,
  drive_folder_name       text,
  last_synced_at          timestamptz,
  private_gallery_enabled boolean NOT NULL DEFAULT false,
  downloads_enabled       boolean NOT NULL DEFAULT false,
  featured                boolean NOT NULL DEFAULT false,
  created_at              timestamptz NOT NULL DEFAULT now(),
  updated_at              timestamptz NOT NULL DEFAULT now()
);

CREATE INDEX IF NOT EXISTS idx_weddings_slug   ON weddings (slug);
CREATE INDEX IF NOT EXISTS idx_weddings_status ON weddings (status);

-- ─── wedding_clients ───────────────────────────────────────────────────────
CREATE TABLE IF NOT EXISTS wedding_clients (
  id          uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  wedding_id  uuid NOT NULL REFERENCES weddings ON DELETE CASCADE,
  client_id   uuid NOT NULL REFERENCES profiles ON DELETE CASCADE,
  created_at  timestamptz NOT NULL DEFAULT now(),
  UNIQUE (wedding_id, client_id)
);

CREATE INDEX IF NOT EXISTS idx_wc_client  ON wedding_clients (client_id);
CREATE INDEX IF NOT EXISTS idx_wc_wedding ON wedding_clients (wedding_id);

-- ─── media ─────────────────────────────────────────────────────────────────
CREATE TABLE IF NOT EXISTS media (
  id                  uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  wedding_id          uuid REFERENCES weddings ON DELETE CASCADE,
  drive_file_id       text UNIQUE,
  drive_folder_id     text,
  parent_folder_id    text,
  source              text NOT NULL DEFAULT 'GOOGLE_DRIVE'
                      CHECK (source IN ('GOOGLE_DRIVE', 'SUPABASE_STORAGE')),
  file_name           text NOT NULL,
  mime_type           text,
  media_type          text CHECK (media_type IN ('IMAGE', 'VIDEO', 'OTHER')),
  storage_path        text,
  drive_web_url       text,
  drive_thumbnail_url text,
  folder_path         text,
  category            text,
  width               integer,
  height              integer,
  duration_seconds    integer,
  file_size           bigint,
  drive_created_at    timestamptz,
  drive_modified_at   timestamptz,
  visibility          text NOT NULL DEFAULT 'PRIVATE'
                      CHECK (visibility IN ('PUBLIC', 'PRIVATE', 'HIDDEN')),
  featured            boolean NOT NULL DEFAULT false,
  sort_order          integer NOT NULL DEFAULT 0,
  sync_status         text NOT NULL DEFAULT 'SYNCED'
                      CHECK (sync_status IN ('SYNCED', 'STALE', 'ERROR')),
  created_at          timestamptz NOT NULL DEFAULT now(),
  updated_at          timestamptz NOT NULL DEFAULT now()
);

CREATE INDEX IF NOT EXISTS idx_media_wedding     ON media (wedding_id);
CREATE INDEX IF NOT EXISTS idx_media_drive_file  ON media (drive_file_id);
CREATE INDEX IF NOT EXISTS idx_media_visibility  ON media (visibility);
CREATE INDEX IF NOT EXISTS idx_media_type        ON media (media_type);
CREATE INDEX IF NOT EXISTS idx_media_category    ON media (category);

-- ─── portfolio_projects ────────────────────────────────────────────────────
CREATE TABLE IF NOT EXISTS portfolio_projects (
  id              uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  slug            text UNIQUE NOT NULL,
  title           text NOT NULL,
  couple_name     text,
  category        text,
  event_date      date,
  location        text,
  description     text,
  cover_image_url text,
  featured        boolean NOT NULL DEFAULT false,
  published       boolean NOT NULL DEFAULT false,
  sort_order      integer NOT NULL DEFAULT 0,
  created_at      timestamptz NOT NULL DEFAULT now(),
  updated_at      timestamptz NOT NULL DEFAULT now()
);

CREATE INDEX IF NOT EXISTS idx_portfolio_published ON portfolio_projects (published);
CREATE INDEX IF NOT EXISTS idx_portfolio_slug      ON portfolio_projects (slug);

-- ─── packages ──────────────────────────────────────────────────────────────
CREATE TABLE IF NOT EXISTS packages (
  id          uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name        text NOT NULL,
  slug        text UNIQUE,
  description text,
  price_label text,
  features    jsonb NOT NULL DEFAULT '[]',
  featured    boolean NOT NULL DEFAULT false,
  published   boolean NOT NULL DEFAULT false,
  sort_order  integer NOT NULL DEFAULT 0,
  created_at  timestamptz NOT NULL DEFAULT now(),
  updated_at  timestamptz NOT NULL DEFAULT now()
);

-- ─── testimonials ──────────────────────────────────────────────────────────
CREATE TABLE IF NOT EXISTS testimonials (
  id           uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  couple_name  text NOT NULL,
  client_name  text,
  review       text NOT NULL,
  rating       integer CHECK (rating BETWEEN 1 AND 5),
  image_url    text,
  wedding_date date,
  published    boolean NOT NULL DEFAULT false,
  sort_order   integer NOT NULL DEFAULT 0,
  created_at   timestamptz NOT NULL DEFAULT now(),
  updated_at   timestamptz NOT NULL DEFAULT now()
);

-- ─── enquiries ─────────────────────────────────────────────────────────────
CREATE TABLE IF NOT EXISTS enquiries (
  id            uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name          text NOT NULL,
  phone         text,
  email         text NOT NULL,
  event_type    text,
  event_date    date,
  location      text,
  events_count  integer,
  budget_range  text,
  message       text,
  status        text NOT NULL DEFAULT 'NEW'
                CHECK (status IN ('NEW', 'CONTACTED', 'FOLLOW_UP', 'CONVERTED', 'CLOSED')),
  notes         text,
  source        text NOT NULL DEFAULT 'WEBSITE',
  created_at    timestamptz NOT NULL DEFAULT now(),
  updated_at    timestamptz NOT NULL DEFAULT now()
);

CREATE INDEX IF NOT EXISTS idx_enquiries_status     ON enquiries (status);
CREATE INDEX IF NOT EXISTS idx_enquiries_created_at ON enquiries (created_at DESC);

-- ─── bookings ──────────────────────────────────────────────────────────────
CREATE TABLE IF NOT EXISTS bookings (
  id              uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  enquiry_id      uuid REFERENCES enquiries,
  wedding_id      uuid REFERENCES weddings,
  client_id       uuid REFERENCES profiles,
  package_id      uuid REFERENCES packages,
  event_date      date,
  total_amount    numeric(12, 2),
  advance_paid    numeric(12, 2) NOT NULL DEFAULT 0,
  remaining       numeric(12, 2) GENERATED ALWAYS AS (
                    CASE WHEN total_amount IS NOT NULL
                    THEN total_amount - advance_paid
                    ELSE NULL END
                  ) STORED,
  status          text NOT NULL DEFAULT 'ENQUIRY'
                  CHECK (status IN ('ENQUIRY','DISCUSSION','CONFIRMED','ADVANCE_PAID','COMPLETED','CANCELLED')),
  notes           text,
  created_at      timestamptz NOT NULL DEFAULT now(),
  updated_at      timestamptz NOT NULL DEFAULT now()
);

-- ─── site_settings ─────────────────────────────────────────────────────────
CREATE TABLE IF NOT EXISTS site_settings (
  key         text PRIMARY KEY,
  value       jsonb,
  updated_at  timestamptz NOT NULL DEFAULT now()
);

-- Insert default settings
INSERT INTO site_settings (key, value) VALUES
  ('brand_name',      '"Sassy Soul Creation PhotoFilms"'),
  ('tagline',         '"[PLACEHOLDER] Your tagline here"'),
  ('phone',           '"[PLACEHOLDER] +91 XXXXX XXXXX"'),
  ('whatsapp',        '"[PLACEHOLDER] +91 XXXXX XXXXX"'),
  ('email',           '"[PLACEHOLDER] hello@example.com"'),
  ('instagram',       '"[PLACEHOLDER] @sassysoulcreation"'),
  ('location',        '"[PLACEHOLDER] Mumbai, Maharashtra"'),
  ('service_areas',   '"[PLACEHOLDER] Mumbai, Pune, Delhi, Goa, Udaipur and beyond"'),
  ('hero_heading',    '"We tell your story in light and colour"'),
  ('hero_subheading', '"Premium wedding photography and cinematography across India"'),
  ('about_story',     '"[PLACEHOLDER] Your studio story goes here"'),
  ('hero_media_type', '"image"'),
  ('hero_image_url',  'null'),
  ('hero_video_url',  'null'),
  ('facebook',        'null'),
  ('youtube',         'null'),
  ('pinterest',       'null')
ON CONFLICT (key) DO NOTHING;

-- ─── audit_logs ────────────────────────────────────────────────────────────
CREATE TABLE IF NOT EXISTS audit_logs (
  id          bigint GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  actor_id    uuid REFERENCES profiles,
  action      text NOT NULL,
  resource    text,
  resource_id text,
  details     jsonb,
  created_at  timestamptz NOT NULL DEFAULT now()
);

CREATE INDEX IF NOT EXISTS idx_audit_created_at ON audit_logs (created_at DESC);
CREATE INDEX IF NOT EXISTS idx_audit_actor      ON audit_logs (actor_id);

-- ─── updated_at auto-update trigger ────────────────────────────────────────
CREATE OR REPLACE FUNCTION set_updated_at()
RETURNS TRIGGER LANGUAGE plpgsql AS $$
BEGIN NEW.updated_at = now(); RETURN NEW; END; $$;

DO $$ 
DECLARE t text;
BEGIN
  FOREACH t IN ARRAY ARRAY['profiles','weddings','media','portfolio_projects',
    'packages','testimonials','enquiries','bookings']
  LOOP
    EXECUTE format('
      DROP TRIGGER IF EXISTS set_%I_updated_at ON %I;
      CREATE TRIGGER set_%I_updated_at BEFORE UPDATE ON %I
      FOR EACH ROW EXECUTE FUNCTION set_updated_at();', t, t, t, t);
  END LOOP;
END $$;
