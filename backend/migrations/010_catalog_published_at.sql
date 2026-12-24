-- 010: publish timestamp for canonical catalogue products.
ALTER TABLE catalog_products
  ADD COLUMN IF NOT EXISTS published_at TIMESTAMPTZ;

UPDATE catalog_products
SET published_at=COALESCE(published_at,updated_at,created_at,NOW())
WHERE status='published' AND published_at IS NULL;

CREATE INDEX IF NOT EXISTS catalog_products_published_idx
  ON catalog_products(published_at DESC,product_type,status);
