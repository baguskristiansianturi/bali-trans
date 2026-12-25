-- Operational terms for chauffeur-driven vehicle rental products.
-- Values are intentionally not seeded: each product's actual commercial policy is owner-entered.
CREATE TABLE IF NOT EXISTS catalog_chauffeur_rental_terms (
  product_id UUID PRIMARY KEY REFERENCES catalog_products(id) ON DELETE RESTRICT,
  included_duration_minutes INTEGER NOT NULL CHECK (included_duration_minutes BETWEEN 1 AND 1440),
  maximum_duration_minutes INTEGER CHECK (
    maximum_duration_minutes IS NULL OR
    (maximum_duration_minutes >= included_duration_minutes AND maximum_duration_minutes <= 10080)
  ),
  operating_start TIME,
  operating_end TIME,
  overtime_amount NUMERIC(14,2) CHECK (overtime_amount IS NULL OR overtime_amount >= 0),
  overtime_unit TEXT CHECK (overtime_unit IS NULL OR overtime_unit IN ('per_30_minutes','per_hour')),
  booking_cutoff_minutes INTEGER NOT NULL DEFAULT 0 CHECK (booking_cutoff_minutes BETWEEN 0 AND 10080),
  service_areas JSONB NOT NULL DEFAULT '[]'::jsonb CHECK (jsonb_typeof(service_areas) = 'array'),
  pickup_policy TEXT NOT NULL CHECK (length(trim(pickup_policy)) BETWEEN 10 AND 2000),
  inclusions JSONB NOT NULL DEFAULT '[]'::jsonb CHECK (jsonb_typeof(inclusions) = 'array'),
  exclusions JSONB NOT NULL DEFAULT '[]'::jsonb CHECK (jsonb_typeof(exclusions) = 'array'),
  fuel_included BOOLEAN,
  parking_included BOOLEAN,
  toll_included BOOLEAN,
  driver_included BOOLEAN NOT NULL DEFAULT TRUE CHECK (driver_included = TRUE),
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  CHECK ((operating_start IS NULL AND operating_end IS NULL) OR
         (operating_start IS NOT NULL AND operating_end IS NOT NULL AND operating_end > operating_start)),
  CHECK ((overtime_amount IS NULL AND overtime_unit IS NULL) OR
         (overtime_amount IS NOT NULL AND overtime_unit IS NOT NULL))
);
