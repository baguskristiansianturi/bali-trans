-- Canonical commercial grouping for BDM's five sellable product groups.
-- Legacy rows intentionally remain NULL until an owner classifies each product.
ALTER TABLE catalog_products
  ADD COLUMN IF NOT EXISTS commercial_group TEXT;

ALTER TABLE catalog_products
  DROP CONSTRAINT IF EXISTS catalog_products_commercial_group_check;
ALTER TABLE catalog_products
  ADD CONSTRAINT catalog_products_commercial_group_check
  CHECK (
    commercial_group IS NULL OR commercial_group IN (
      'rental_with_driver',
      'rental_self_drive',
      'day_tour',
      'multi_day_tour',
      'experience_ticket'
    )
  );

CREATE INDEX IF NOT EXISTS catalog_products_commercial_group_status_idx
  ON catalog_products(commercial_group, status, updated_at DESC);

CREATE TABLE IF NOT EXISTS catalog_product_classification_history (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  product_id UUID NOT NULL REFERENCES catalog_products(id) ON DELETE CASCADE,
  previous_group TEXT,
  new_group TEXT NOT NULL CHECK (new_group IN (
    'rental_with_driver',
    'rental_self_drive',
    'day_tour',
    'multi_day_tour',
    'experience_ticket'
  )),
  reason TEXT NOT NULL CHECK (length(trim(reason)) BETWEEN 10 AND 500),
  changed_by UUID REFERENCES admin_users(id) ON DELETE SET NULL,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  CHECK (previous_group IS NULL OR previous_group IN (
    'rental_with_driver',
    'rental_self_drive',
    'day_tour',
    'multi_day_tour',
    'experience_ticket'
  ))
);
CREATE INDEX IF NOT EXISTS catalog_product_classification_history_product_idx
  ON catalog_product_classification_history(product_id, created_at DESC);
