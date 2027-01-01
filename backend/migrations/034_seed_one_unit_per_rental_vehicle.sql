-- 034: initialize one active operational availability slot for each
-- published Bali Trans chauffeur-rental vehicle model, as directed by Owner.
-- Idempotent: existing non-retired units are preserved and never duplicated.
-- Unit codes are internal identifiers; plates and model years remain editable
-- from Admin after operational details are completed.

WITH rental_models AS (
  SELECT DISTINCT ON (m.id)
    m.id AS vehicle_model_id,
    upper(regexp_replace(COALESCE(p.content->>'vehicle_code', m.model), '[^a-zA-Z0-9]', '', 'g')) AS code
  FROM catalog_products p
  JOIN fleet_vehicle_models m ON m.id = p.fleet_vehicle_model_id
  WHERE p.product_type = 'car_rental'
    AND p.commercial_group = 'rental_with_driver'
    AND p.status = 'published'
    AND m.status = 'active'
  ORDER BY m.id, p.created_at, p.id
)
INSERT INTO fleet_units (
  vehicle_model_id,
  unit_code,
  ownership_type,
  operational_status,
  internal_notes
)
SELECT
  r.vehicle_model_id,
  'BT-ARM-' || left(r.code, 24) || '-01',
  'owned',
  'active',
  'Unit ketersediaan awal sesuai arahan Owner Bali Trans. Detail tahun kendaraan dan nomor polisi dapat dilengkapi melalui Dashboard Admin.'
FROM rental_models r
WHERE NOT EXISTS (
  SELECT 1
  FROM fleet_units u
  WHERE u.vehicle_model_id = r.vehicle_model_id
    AND u.operational_status <> 'retired'
)
ON CONFLICT DO NOTHING;
