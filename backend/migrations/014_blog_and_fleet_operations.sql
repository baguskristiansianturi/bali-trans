-- 014: fleet operating records and a structured editorial blog domain.
-- Additive only. No real vehicles, articles, documents, expenses, or other business rows are seeded.

ALTER TABLE fleet_units
  ADD COLUMN IF NOT EXISTS vendor_id UUID REFERENCES vendors(id) ON DELETE RESTRICT,
  ADD COLUMN IF NOT EXISTS color TEXT,
  ADD COLUMN IF NOT EXISTS acquired_at DATE,
  ADD COLUMN IF NOT EXISTS current_odometer_km INTEGER;

ALTER TABLE fleet_units
  ADD CONSTRAINT fleet_units_current_odometer_check
  CHECK (current_odometer_km IS NULL OR current_odometer_km >= 0);

CREATE INDEX IF NOT EXISTS fleet_units_vendor_idx
  ON fleet_units(vendor_id) WHERE vendor_id IS NOT NULL;

CREATE TABLE IF NOT EXISTS fleet_unit_status_history (
  id BIGSERIAL PRIMARY KEY,
  fleet_unit_id UUID NOT NULL REFERENCES fleet_units(id) ON DELETE RESTRICT,
  previous_status TEXT,
  new_status TEXT NOT NULL CHECK (new_status IN ('active','maintenance','inactive','retired')),
  reason TEXT,
  actor_admin_id UUID REFERENCES admin_users(id) ON DELETE SET NULL,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);
CREATE INDEX IF NOT EXISTS fleet_unit_status_history_unit_idx
  ON fleet_unit_status_history(fleet_unit_id, created_at DESC);

CREATE TABLE IF NOT EXISTS fleet_unit_documents (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  fleet_unit_id UUID NOT NULL REFERENCES fleet_units(id) ON DELETE RESTRICT,
  document_type TEXT NOT NULL CHECK (document_type IN ('registration','insurance','inspection','permit','ownership','contract','other')),
  document_number_reference TEXT,
  issuer TEXT,
  issued_on DATE,
  expires_on DATE,
  media_asset_id UUID NOT NULL REFERENCES media_assets(id) ON DELETE RESTRICT,
  status TEXT NOT NULL DEFAULT 'active' CHECK (status IN ('active','superseded','expired','revoked')),
  notes TEXT,
  created_by UUID REFERENCES admin_users(id) ON DELETE SET NULL,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  CHECK (expires_on IS NULL OR issued_on IS NULL OR expires_on >= issued_on)
);
CREATE INDEX IF NOT EXISTS fleet_unit_documents_expiry_idx
  ON fleet_unit_documents(status, expires_on, fleet_unit_id);
CREATE INDEX IF NOT EXISTS fleet_unit_documents_unit_idx
  ON fleet_unit_documents(fleet_unit_id, document_type, created_at DESC);

CREATE TABLE IF NOT EXISTS fleet_odometer_logs (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  fleet_unit_id UUID NOT NULL REFERENCES fleet_units(id) ON DELETE RESTRICT,
  odometer_km INTEGER NOT NULL CHECK (odometer_km >= 0),
  recorded_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  source TEXT NOT NULL DEFAULT 'manual' CHECK (source IN ('manual','maintenance','booking','import')),
  notes TEXT,
  created_by UUID REFERENCES admin_users(id) ON DELETE SET NULL,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);
CREATE INDEX IF NOT EXISTS fleet_odometer_logs_unit_time_idx
  ON fleet_odometer_logs(fleet_unit_id, recorded_at DESC);

CREATE TABLE IF NOT EXISTS fleet_unit_expenses (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  fleet_unit_id UUID NOT NULL REFERENCES fleet_units(id) ON DELETE RESTRICT,
  booking_id UUID REFERENCES bookings(id) ON DELETE RESTRICT,
  vendor_id UUID REFERENCES vendors(id) ON DELETE RESTRICT,
  expense_type TEXT NOT NULL CHECK (expense_type IN ('fuel','parking','toll','cleaning','driver_allowance','insurance','tax','tyres','other')),
  description TEXT NOT NULL,
  amount NUMERIC(14,2) NOT NULL CHECK (amount >= 0),
  currency CHAR(3) NOT NULL DEFAULT 'IDR',
  incurred_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  reference TEXT,
  receipt_media_id UUID REFERENCES media_assets(id) ON DELETE RESTRICT,
  status TEXT NOT NULL DEFAULT 'recorded' CHECK (status IN ('recorded','voided')),
  created_by UUID REFERENCES admin_users(id) ON DELETE SET NULL,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);
CREATE INDEX IF NOT EXISTS fleet_unit_expenses_unit_date_idx
  ON fleet_unit_expenses(fleet_unit_id, incurred_at DESC);
CREATE INDEX IF NOT EXISTS fleet_unit_expenses_booking_idx
  ON fleet_unit_expenses(booking_id, incurred_at DESC) WHERE booking_id IS NOT NULL;

CREATE TABLE IF NOT EXISTS blog_posts (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  slug TEXT NOT NULL UNIQUE,
  language_code CHAR(2) NOT NULL DEFAULT 'id' CHECK (language_code IN ('id','en')),
  translation_group_id UUID,
  title TEXT NOT NULL,
  excerpt TEXT NOT NULL DEFAULT '',
  body JSONB NOT NULL DEFAULT '[]'::jsonb,
  status TEXT NOT NULL DEFAULT 'draft' CHECK (status IN ('draft','review','approved','scheduled','published','archived')),
  is_featured BOOLEAN NOT NULL DEFAULT FALSE,
  author_admin_id UUID REFERENCES admin_users(id) ON DELETE SET NULL,
  reviewer_admin_id UUID REFERENCES admin_users(id) ON DELETE SET NULL,
  approved_by UUID REFERENCES admin_users(id) ON DELETE SET NULL,
  cover_media_id UUID REFERENCES media_assets(id) ON DELETE RESTRICT,
  cover_alt_text TEXT NOT NULL DEFAULT '',
  scheduled_at TIMESTAMPTZ,
  published_at TIMESTAMPTZ,
  archived_at TIMESTAMPTZ,
  meta_title TEXT,
  meta_description TEXT,
  canonical_url TEXT,
  robots_directive TEXT NOT NULL DEFAULT 'index,follow' CHECK (robots_directive IN ('index,follow','noindex,follow','noindex,nofollow')),
  estimated_reading_minutes SMALLINT CHECK (estimated_reading_minutes IS NULL OR estimated_reading_minutes > 0),
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  CHECK (status <> 'published' OR published_at IS NOT NULL),
  CHECK (status <> 'scheduled' OR scheduled_at IS NOT NULL)
);
CREATE UNIQUE INDEX IF NOT EXISTS blog_posts_translation_language_uidx
  ON blog_posts(translation_group_id, language_code)
  WHERE translation_group_id IS NOT NULL;
CREATE INDEX IF NOT EXISTS blog_posts_publication_idx
  ON blog_posts(status, published_at DESC, created_at DESC);
CREATE INDEX IF NOT EXISTS blog_posts_author_idx
  ON blog_posts(author_admin_id, updated_at DESC);

CREATE TABLE IF NOT EXISTS blog_post_revisions (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  blog_post_id UUID NOT NULL REFERENCES blog_posts(id) ON DELETE RESTRICT,
  version_number INTEGER NOT NULL CHECK (version_number > 0),
  title TEXT NOT NULL,
  excerpt TEXT NOT NULL DEFAULT '',
  body JSONB NOT NULL,
  seo_snapshot JSONB NOT NULL DEFAULT '{}'::jsonb,
  changed_by UUID REFERENCES admin_users(id) ON DELETE SET NULL,
  change_note TEXT,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  UNIQUE(blog_post_id, version_number)
);
CREATE INDEX IF NOT EXISTS blog_post_revisions_history_idx
  ON blog_post_revisions(blog_post_id, version_number DESC);

CREATE TABLE IF NOT EXISTS blog_categories (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  parent_id UUID REFERENCES blog_categories(id) ON DELETE RESTRICT,
  slug TEXT NOT NULL UNIQUE,
  name TEXT NOT NULL,
  description TEXT NOT NULL DEFAULT '',
  sort_order INTEGER NOT NULL DEFAULT 100,
  status TEXT NOT NULL DEFAULT 'active' CHECK (status IN ('active','archived')),
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  CHECK (parent_id IS NULL OR parent_id <> id)
);
CREATE INDEX IF NOT EXISTS blog_categories_parent_sort_idx
  ON blog_categories(parent_id, status, sort_order, name);

CREATE TABLE IF NOT EXISTS blog_tags (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  slug TEXT NOT NULL UNIQUE,
  name TEXT NOT NULL,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS blog_post_categories (
  blog_post_id UUID NOT NULL REFERENCES blog_posts(id) ON DELETE CASCADE,
  category_id UUID NOT NULL REFERENCES blog_categories(id) ON DELETE RESTRICT,
  is_primary BOOLEAN NOT NULL DEFAULT FALSE,
  PRIMARY KEY(blog_post_id, category_id)
);
CREATE UNIQUE INDEX IF NOT EXISTS blog_post_one_primary_category_uidx
  ON blog_post_categories(blog_post_id) WHERE is_primary;

CREATE TABLE IF NOT EXISTS blog_post_tags (
  blog_post_id UUID NOT NULL REFERENCES blog_posts(id) ON DELETE CASCADE,
  tag_id UUID NOT NULL REFERENCES blog_tags(id) ON DELETE RESTRICT,
  PRIMARY KEY(blog_post_id, tag_id)
);

CREATE TABLE IF NOT EXISTS blog_post_media (
  blog_post_id UUID NOT NULL REFERENCES blog_posts(id) ON DELETE CASCADE,
  media_asset_id UUID NOT NULL REFERENCES media_assets(id) ON DELETE RESTRICT,
  role TEXT NOT NULL DEFAULT 'inline' CHECK (role IN ('cover','inline','gallery','author')),
  sort_order INTEGER NOT NULL DEFAULT 100,
  caption TEXT,
  alt_text TEXT NOT NULL DEFAULT '',
  PRIMARY KEY(blog_post_id, media_asset_id, role)
);
CREATE INDEX IF NOT EXISTS blog_post_media_order_idx
  ON blog_post_media(blog_post_id, role, sort_order);

CREATE TABLE IF NOT EXISTS blog_redirects (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  old_path TEXT NOT NULL UNIQUE,
  new_path TEXT NOT NULL,
  status_code SMALLINT NOT NULL DEFAULT 301 CHECK (status_code IN (301,302,307,308)),
  is_active BOOLEAN NOT NULL DEFAULT TRUE,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  CHECK (old_path <> new_path)
);
CREATE INDEX IF NOT EXISTS blog_redirects_active_idx
  ON blog_redirects(is_active, old_path);
