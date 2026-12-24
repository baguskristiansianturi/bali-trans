-- Product economics and reusable hierarchical catalogue taxonomy.
ALTER TABLE pricing_rates
  ADD COLUMN IF NOT EXISTS cost_amount NUMERIC(14,2) CHECK (cost_amount IS NULL OR cost_amount >= 0),
  ADD COLUMN IF NOT EXISTS operational_cost_amount NUMERIC(14,2) CHECK (operational_cost_amount IS NULL OR operational_cost_amount >= 0),
  ADD COLUMN IF NOT EXISTS compare_at_amount NUMERIC(14,2) CHECK (compare_at_amount IS NULL OR compare_at_amount >= amount);

ALTER TABLE catalog_products DROP CONSTRAINT IF EXISTS catalog_products_product_type_check;
ALTER TABLE catalog_products ADD CONSTRAINT catalog_products_product_type_check
  CHECK (product_type IN ('car_rental','airport_transfer','port_transfer','intercity_transfer','private_tour','one_day_tour','multi_day_tour','activity'));

CREATE TABLE IF NOT EXISTS catalog_categories (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  parent_id UUID REFERENCES catalog_categories(id) ON DELETE RESTRICT,
  name TEXT NOT NULL,
  slug TEXT NOT NULL,
  description TEXT NOT NULL DEFAULT '',
  sort_order INTEGER NOT NULL DEFAULT 100,
  status TEXT NOT NULL DEFAULT 'active' CHECK (status IN ('active','archived')),
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  UNIQUE(parent_id,slug)
);
CREATE INDEX IF NOT EXISTS catalog_categories_parent_idx ON catalog_categories(parent_id,status,sort_order);
CREATE UNIQUE INDEX IF NOT EXISTS catalog_categories_root_slug_unique ON catalog_categories(slug) WHERE parent_id IS NULL;
CREATE TABLE IF NOT EXISTS catalog_product_categories (
  product_id UUID NOT NULL REFERENCES catalog_products(id) ON DELETE CASCADE,
  category_id UUID NOT NULL REFERENCES catalog_categories(id) ON DELETE RESTRICT,
  PRIMARY KEY(product_id,category_id)
);
CREATE INDEX IF NOT EXISTS catalog_product_categories_category_idx ON catalog_product_categories(category_id,product_id);

INSERT INTO catalog_categories(parent_id,name,slug,description,sort_order,status)
SELECT NULL,'Activity','activity','Aktivitas dan pengalaman wisata',10,'active'
WHERE NOT EXISTS (SELECT 1 FROM catalog_categories WHERE parent_id IS NULL AND slug='activity');
INSERT INTO catalog_categories(parent_id,name,slug,description,sort_order,status)
SELECT p.id,'Watersport','watersport','Aktivitas olahraga air dan permainan laut',10,'active'
FROM catalog_categories p
WHERE p.parent_id IS NULL AND p.slug='activity'
AND NOT EXISTS (SELECT 1 FROM catalog_categories c WHERE c.parent_id=p.id AND c.slug='watersport');
