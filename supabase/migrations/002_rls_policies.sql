-- ============================================================
-- Migration 002: Row Level Security Policies
-- ============================================================

-- ─── Enable RLS on all tables ─────────────────────────────────────────────
ALTER TABLE profiles          ENABLE ROW LEVEL SECURITY;
ALTER TABLE weddings          ENABLE ROW LEVEL SECURITY;
ALTER TABLE wedding_clients   ENABLE ROW LEVEL SECURITY;
ALTER TABLE media             ENABLE ROW LEVEL SECURITY;
ALTER TABLE portfolio_projects ENABLE ROW LEVEL SECURITY;
ALTER TABLE packages          ENABLE ROW LEVEL SECURITY;
ALTER TABLE testimonials      ENABLE ROW LEVEL SECURITY;
ALTER TABLE enquiries         ENABLE ROW LEVEL SECURITY;
ALTER TABLE bookings          ENABLE ROW LEVEL SECURITY;
ALTER TABLE site_settings     ENABLE ROW LEVEL SECURITY;
ALTER TABLE audit_logs        ENABLE ROW LEVEL SECURITY;

-- ─── Helper: is current user admin? ───────────────────────────────────────
CREATE OR REPLACE FUNCTION is_admin()
RETURNS boolean LANGUAGE sql STABLE SECURITY DEFINER AS $$
  SELECT EXISTS (
    SELECT 1 FROM profiles
    WHERE id = auth.uid()
    AND role IN ('ADMIN', 'SUPER_ADMIN')
  );
$$;

-- ─── profiles ─────────────────────────────────────────────────────────────
CREATE POLICY "Users can view own profile"
  ON profiles FOR SELECT USING (id = auth.uid());

CREATE POLICY "Admins can view all profiles"
  ON profiles FOR SELECT USING (is_admin());

CREATE POLICY "Users can update own profile"
  ON profiles FOR UPDATE USING (id = auth.uid());

CREATE POLICY "Admins can update all profiles"
  ON profiles FOR ALL USING (is_admin());

-- ─── weddings ─────────────────────────────────────────────────────────────
-- Public: read published weddings only
CREATE POLICY "Public reads published weddings"
  ON weddings FOR SELECT
  USING (status = 'PUBLISHED');

-- Clients: read private gallery weddings they're assigned to
CREATE POLICY "Clients read own weddings"
  ON weddings FOR SELECT
  USING (
    private_gallery_enabled = true
    AND id IN (
      SELECT wedding_id FROM wedding_clients
      WHERE client_id = auth.uid()
    )
  );

-- Admins: full access
CREATE POLICY "Admins manage weddings"
  ON weddings FOR ALL USING (is_admin());

-- ─── wedding_clients ───────────────────────────────────────────────────────
CREATE POLICY "Clients read own assignments"
  ON wedding_clients FOR SELECT
  USING (client_id = auth.uid());

CREATE POLICY "Admins manage wedding_clients"
  ON wedding_clients FOR ALL USING (is_admin());

-- ─── media ─────────────────────────────────────────────────────────────────
-- Public: only PUBLIC media for published weddings
CREATE POLICY "Public reads public media"
  ON media FOR SELECT
  USING (
    visibility = 'PUBLIC'
    AND wedding_id IN (SELECT id FROM weddings WHERE status = 'PUBLISHED')
  );

-- Clients: private media for their own wedding only
CREATE POLICY "Clients read own wedding media"
  ON media FOR SELECT
  USING (
    visibility != 'HIDDEN'
    AND wedding_id IN (
      SELECT w.id FROM weddings w
      JOIN wedding_clients wc ON wc.wedding_id = w.id
      WHERE wc.client_id = auth.uid()
      AND w.private_gallery_enabled = true
    )
  );

-- Admins: full access
CREATE POLICY "Admins manage media"
  ON media FOR ALL USING (is_admin());

-- ─── portfolio_projects ────────────────────────────────────────────────────
CREATE POLICY "Public reads published portfolio"
  ON portfolio_projects FOR SELECT USING (published = true);

CREATE POLICY "Admins manage portfolio"
  ON portfolio_projects FOR ALL USING (is_admin());

-- ─── packages ──────────────────────────────────────────────────────────────
CREATE POLICY "Public reads published packages"
  ON packages FOR SELECT USING (published = true);

CREATE POLICY "Admins manage packages"
  ON packages FOR ALL USING (is_admin());

-- ─── testimonials ──────────────────────────────────────────────────────────
CREATE POLICY "Public reads published testimonials"
  ON testimonials FOR SELECT USING (published = true);

CREATE POLICY "Admins manage testimonials"
  ON testimonials FOR ALL USING (is_admin());

-- ─── enquiries ─────────────────────────────────────────────────────────────
-- Anyone can insert (public enquiry form)
CREATE POLICY "Public can submit enquiries"
  ON enquiries FOR INSERT WITH CHECK (true);

-- Only admins can read/update enquiries
CREATE POLICY "Admins manage enquiries"
  ON enquiries FOR ALL USING (is_admin());

-- ─── bookings ──────────────────────────────────────────────────────────────
CREATE POLICY "Admins manage bookings"
  ON bookings FOR ALL USING (is_admin());

-- ─── site_settings ─────────────────────────────────────────────────────────
CREATE POLICY "Public reads site settings"
  ON site_settings FOR SELECT USING (true);

CREATE POLICY "Admins manage site settings"
  ON site_settings FOR ALL USING (is_admin());

-- ─── audit_logs ────────────────────────────────────────────────────────────
CREATE POLICY "Admins read audit logs"
  ON audit_logs FOR SELECT USING (is_admin());

-- Service role (bypasses RLS) is used for inserts from API routes
