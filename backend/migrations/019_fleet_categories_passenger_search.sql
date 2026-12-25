-- 019: configurable fleet categories and passenger-first availability search.
-- Categories/models are master data only. No physical units or availability are fabricated.

CREATE TABLE IF NOT EXISTS fleet_vehicle_categories (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name TEXT NOT NULL UNIQUE,
  slug TEXT NOT NULL UNIQUE,
  description TEXT NOT NULL DEFAULT '',
  sort_order SMALLINT NOT NULL DEFAULT 100,
  status TEXT NOT NULL DEFAULT 'active' CHECK (status IN ('active','archived')),
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

ALTER TABLE fleet_vehicle_models
  ADD COLUMN IF NOT EXISTS category_id UUID REFERENCES fleet_vehicle_categories(id) ON DELETE RESTRICT;

CREATE INDEX IF NOT EXISTS fleet_vehicle_models_category_status_idx
  ON fleet_vehicle_models(category_id, status, make, model);

INSERT INTO fleet_vehicle_categories(name,slug,sort_order) VALUES
 ('Reguler','reguler',10),
 ('Premium','premium',20),
 ('Luxury','luxury',30),
 ('Minivan','minivan',40),
 ('Bus','bus',50),
 ('Super Bus','super-bus',60)
ON CONFLICT (slug) DO NOTHING;

-- These are model master entries only. Capacity is intentionally NULL until verified;
-- status stays draft and no physical fleet_units are created.
INSERT INTO fleet_vehicle_models(make,model,status,category_id)
SELECT seed.make,seed.model,'draft',c.id
FROM (VALUES
 ('Toyota','Avanza','reguler'),
 ('Toyota','Rush','reguler'),
 ('Mitsubishi','Xpander','premium'),
 ('Toyota','Innova Reborn','premium')
) AS seed(make,model,category_slug)
JOIN fleet_vehicle_categories c ON c.slug=seed.category_slug
WHERE NOT EXISTS (
 SELECT 1 FROM fleet_vehicle_models m
 WHERE lower(m.make)=lower(seed.make) AND lower(m.model)=lower(seed.model)
);

-- Attach category to pre-existing matching master records without changing their
-- verified capacity, status, physical units, or operational metadata.
UPDATE fleet_vehicle_models m
SET category_id=c.id, updated_at=NOW()
FROM fleet_vehicle_categories c
WHERE lower(m.make)=lower(CASE c.slug
  WHEN 'reguler' THEN 'Toyota' WHEN 'premium' THEN 'Mitsubishi' ELSE '' END)
  AND (
    (c.slug='reguler' AND lower(m.model) IN ('avanza','rush'))
    OR (c.slug='premium' AND lower(m.model)='xpander')
  )
  AND m.category_id IS NULL;

UPDATE fleet_vehicle_models m
SET category_id=c.id, updated_at=NOW()
FROM fleet_vehicle_categories c
WHERE c.slug='premium' AND lower(m.make)='toyota'
  AND lower(m.model)='innova reborn' AND m.category_id IS NULL;
