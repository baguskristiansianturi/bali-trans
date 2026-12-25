-- 017: customer reviews with eligibility and moderation history.
CREATE TABLE IF NOT EXISTS customer_reviews (
 id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
 customer_id UUID NOT NULL REFERENCES customers(id) ON DELETE RESTRICT,
 booking_id UUID NOT NULL REFERENCES bookings(id) ON DELETE RESTRICT,
 booking_item_id UUID NOT NULL UNIQUE REFERENCES booking_items(id) ON DELETE RESTRICT,
 product_id UUID REFERENCES catalog_products(id) ON DELETE SET NULL,
 rating SMALLINT NOT NULL CHECK (rating BETWEEN 1 AND 5),
 title TEXT NOT NULL DEFAULT '',
 body TEXT NOT NULL CHECK (char_length(body) BETWEEN 20 AND 3000),
 status TEXT NOT NULL DEFAULT 'pending' CHECK (status IN ('pending','published','rejected')),
 admin_response TEXT NOT NULL DEFAULT '',
 moderator_note TEXT NOT NULL DEFAULT '',
 moderated_by UUID REFERENCES admin_users(id) ON DELETE SET NULL,
 moderated_at TIMESTAMPTZ,
 created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
 updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);
CREATE INDEX IF NOT EXISTS customer_reviews_customer_idx ON customer_reviews(customer_id,created_at DESC);
CREATE INDEX IF NOT EXISTS customer_reviews_product_public_idx ON customer_reviews(product_id,created_at DESC) WHERE status='published';
CREATE INDEX IF NOT EXISTS customer_reviews_moderation_idx ON customer_reviews(status,created_at DESC);
CREATE TABLE IF NOT EXISTS customer_review_revisions (
 id BIGSERIAL PRIMARY KEY,
 review_id UUID NOT NULL REFERENCES customer_reviews(id) ON DELETE RESTRICT,
 rating SMALLINT NOT NULL,
 title TEXT NOT NULL,
 body TEXT NOT NULL,
 status TEXT NOT NULL,
 changed_by_customer_id UUID REFERENCES customers(id) ON DELETE SET NULL,
 changed_by_admin_id UUID REFERENCES admin_users(id) ON DELETE SET NULL,
 change_note TEXT,
 created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);
