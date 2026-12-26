-- Activate the existing Bedugul public product record so the CMS/API renderer
-- serves the already-public static landing page from its canonical product record.
-- Existing active rates are untouched.
UPDATE catalog_products
SET commercial_group='day_tour',
    status='published',
    updated_at=NOW()
WHERE slug='bedugul-tour-bali';

INSERT INTO catalog_product_seo(
  product_id, meta_title, meta_description, canonical_url, robots_directive, structured_data, updated_at
)
SELECT
  id,
  'Bedugul Tour Bali | Private One Day Tour Pegunungan dan Danau',
  'Jelajahi Bedugul dalam private one day tour Bali dengan tiga kunjungan: Pura Ulun Danu Beratan, Handara Gate, dan Wanagiri Hidden Hills bersama Bali Trans.',
  'https://baguskristiansianturi.github.io/bali-trans/bedugul-tour.html',
  'index,follow',
  '{}'::jsonb,
  NOW()
FROM catalog_products
WHERE slug='bedugul-tour-bali'
ON CONFLICT (product_id) DO UPDATE SET
  meta_title=EXCLUDED.meta_title,
  meta_description=EXCLUDED.meta_description,
  canonical_url=EXCLUDED.canonical_url,
  robots_directive='index,follow',
  updated_at=NOW();
