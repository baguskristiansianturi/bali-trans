-- Shared commercial catalog, fleet inventory, availability, pricing and homepage offers.
-- This migration creates foundations only; it does not invent physical fleet units,
-- commercial prices, active promotions, or bookings.

CREATE EXTENSION IF NOT EXISTS btree_gist;

CREATE TABLE IF NOT EXISTS fleet_vehicle_models (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    make TEXT NOT NULL,
    model TEXT NOT NULL,
    variant TEXT,
    model_year SMALLINT,
    passenger_capacity SMALLINT,
    seat_count SMALLINT,
    driver_included_in_seat_count BOOLEAN,
    luggage_capacity JSONB NOT NULL DEFAULT '{}'::jsonb,
    public_features JSONB NOT NULL DEFAULT '[]'::jsonb,
    status TEXT NOT NULL DEFAULT 'draft'
        CHECK (status IN ('draft', 'active', 'archived')),
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    CHECK (passenger_capacity IS NULL OR passenger_capacity >= 1),
    CHECK (seat_count IS NULL OR seat_count >= 1)
);
CREATE INDEX IF NOT EXISTS fleet_vehicle_models_status_idx
    ON fleet_vehicle_models(status, make, model);

CREATE TABLE IF NOT EXISTS fleet_model_tags (
    vehicle_model_id UUID NOT NULL REFERENCES fleet_vehicle_models(id) ON DELETE CASCADE,
    tag TEXT NOT NULL,
    PRIMARY KEY (vehicle_model_id, tag)
);

CREATE TABLE IF NOT EXISTS fleet_units (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    vehicle_model_id UUID NOT NULL REFERENCES fleet_vehicle_models(id) ON DELETE RESTRICT,
    unit_code TEXT NOT NULL UNIQUE,
    ownership_type TEXT NOT NULL
        CHECK (ownership_type IN ('owned', 'partner', 'on_demand')),
    operational_status TEXT NOT NULL DEFAULT 'active'
        CHECK (operational_status IN ('active', 'maintenance', 'inactive', 'retired')),
    internal_notes TEXT,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);
CREATE INDEX IF NOT EXISTS fleet_units_model_status_idx
    ON fleet_units(vehicle_model_id, operational_status);

CREATE TABLE IF NOT EXISTS catalog_products (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    product_type TEXT NOT NULL CHECK (product_type IN (
        'car_rental',
        'airport_transfer',
        'port_transfer',
        'intercity_transfer',
        'private_tour',
        'one_day_tour',
        'multi_day_tour'
    )),
    slug TEXT NOT NULL UNIQUE,
    name TEXT NOT NULL,
    status TEXT NOT NULL DEFAULT 'draft'
        CHECK (status IN ('draft', 'review', 'published', 'archived')),
    summary TEXT NOT NULL DEFAULT '',
    content JSONB NOT NULL DEFAULT '{}'::jsonb,
    fleet_vehicle_model_id UUID REFERENCES fleet_vehicle_models(id) ON DELETE RESTRICT,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    CHECK ((product_type = 'car_rental') OR fleet_vehicle_model_id IS NULL)
);
CREATE INDEX IF NOT EXISTS catalog_products_type_status_idx
    ON catalog_products(product_type, status, updated_at DESC);

-- Tour content remains in the existing tour_packages table. This nullable link
-- lets the API migrate each package into the shared sellable catalog safely.
ALTER TABLE tour_packages
    ADD COLUMN IF NOT EXISTS catalog_product_id UUID
    REFERENCES catalog_products(id) ON DELETE RESTRICT;
CREATE UNIQUE INDEX IF NOT EXISTS tour_packages_catalog_product_uidx
    ON tour_packages(catalog_product_id) WHERE catalog_product_id IS NOT NULL;

CREATE TABLE IF NOT EXISTS catalog_product_vehicle_models (
    product_id UUID NOT NULL REFERENCES catalog_products(id) ON DELETE CASCADE,
    vehicle_model_id UUID NOT NULL REFERENCES fleet_vehicle_models(id) ON DELETE RESTRICT,
    minimum_units SMALLINT NOT NULL DEFAULT 1 CHECK (minimum_units >= 1),
    is_default BOOLEAN NOT NULL DEFAULT FALSE,
    PRIMARY KEY (product_id, vehicle_model_id)
);
CREATE INDEX IF NOT EXISTS catalog_product_vehicle_models_model_idx
    ON catalog_product_vehicle_models(vehicle_model_id, product_id);

CREATE TABLE IF NOT EXISTS fleet_unit_blocks (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    fleet_unit_id UUID NOT NULL REFERENCES fleet_units(id) ON DELETE RESTRICT,
    starts_at TIMESTAMPTZ NOT NULL,
    ends_at TIMESTAMPTZ NOT NULL,
    period TSTZRANGE GENERATED ALWAYS AS (tstzrange(starts_at, ends_at, '[)')) STORED,
    status TEXT NOT NULL DEFAULT 'active' CHECK (status IN ('active', 'cancelled')),
    reason TEXT NOT NULL CHECK (reason IN (
        'maintenance', 'personal_use', 'operational_block', 'other'
    )),
    notes TEXT,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    CHECK (ends_at > starts_at),
    EXCLUDE USING gist (fleet_unit_id WITH =, period WITH &&) WHERE (status = 'active')
);
CREATE INDEX IF NOT EXISTS fleet_unit_blocks_period_idx
    ON fleet_unit_blocks USING gist(period);

CREATE TABLE IF NOT EXISTS bookings (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    booking_code TEXT NOT NULL UNIQUE,
    status TEXT NOT NULL DEFAULT 'inquiry' CHECK (status IN (
        'inquiry', 'pending_confirmation', 'pending_payment',
        'confirmed', 'cancelled', 'completed'
    )),
    customer_name TEXT,
    customer_email TEXT,
    customer_phone TEXT,
    customer_notes TEXT,
    currency CHAR(3) NOT NULL DEFAULT 'IDR',
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);
CREATE INDEX IF NOT EXISTS bookings_status_created_idx
    ON bookings(status, created_at DESC);

CREATE TABLE IF NOT EXISTS booking_items (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    booking_id UUID NOT NULL REFERENCES bookings(id) ON DELETE RESTRICT,
    product_id UUID NOT NULL REFERENCES catalog_products(id) ON DELETE RESTRICT,
    starts_at TIMESTAMPTZ NOT NULL,
    ends_at TIMESTAMPTZ NOT NULL,
    passenger_count SMALLINT NOT NULL DEFAULT 1 CHECK (passenger_count >= 1),
    item_details JSONB NOT NULL DEFAULT '{}'::jsonb,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    CHECK (ends_at > starts_at)
);
CREATE INDEX IF NOT EXISTS booking_items_product_period_idx
    ON booking_items(product_id, starts_at, ends_at);

-- Only explicit held/confirmed allocations block a real vehicle.
-- Inquiry records alone never consume inventory.
CREATE TABLE IF NOT EXISTS booking_vehicle_allocations (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    booking_item_id UUID NOT NULL REFERENCES booking_items(id) ON DELETE RESTRICT,
    fleet_unit_id UUID NOT NULL REFERENCES fleet_units(id) ON DELETE RESTRICT,
    starts_at TIMESTAMPTZ NOT NULL,
    ends_at TIMESTAMPTZ NOT NULL,
    period TSTZRANGE GENERATED ALWAYS AS (tstzrange(starts_at, ends_at, '[)')) STORED,
    status TEXT NOT NULL DEFAULT 'held' CHECK (status IN ('held', 'confirmed', 'released')),
    hold_expires_at TIMESTAMPTZ,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    CHECK (ends_at > starts_at),
    EXCLUDE USING gist (fleet_unit_id WITH =, period WITH &&)
        WHERE (status IN ('held', 'confirmed'))
);
CREATE INDEX IF NOT EXISTS booking_vehicle_allocations_item_idx
    ON booking_vehicle_allocations(booking_item_id);
CREATE INDEX IF NOT EXISTS booking_vehicle_allocations_period_idx
    ON booking_vehicle_allocations USING gist(period);

CREATE TABLE IF NOT EXISTS pricing_rates (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    product_id UUID NOT NULL REFERENCES catalog_products(id) ON DELETE RESTRICT,
    label TEXT NOT NULL,
    amount NUMERIC(14,2) NOT NULL CHECK (amount >= 0),
    currency CHAR(3) NOT NULL DEFAULT 'IDR',
    rate_unit TEXT NOT NULL CHECK (rate_unit IN (
        'per_vehicle', 'per_person', 'per_day', 'per_trip', 'per_package'
    )),
    valid_from DATE,
    valid_until DATE,
    status TEXT NOT NULL DEFAULT 'draft' CHECK (status IN ('draft', 'active', 'archived')),
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    CHECK (valid_until IS NULL OR valid_from IS NULL OR valid_until >= valid_from)
);
CREATE INDEX IF NOT EXISTS pricing_rates_product_status_idx
    ON pricing_rates(product_id, status, valid_from, valid_until);

CREATE TABLE IF NOT EXISTS promotions (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    name TEXT NOT NULL,
    code TEXT UNIQUE,
    discount_type TEXT NOT NULL CHECK (discount_type IN (
        'percentage', 'fixed_amount', 'override_price'
    )),
    discount_value NUMERIC(14,2) NOT NULL CHECK (discount_value > 0),
    currency CHAR(3) NOT NULL DEFAULT 'IDR',
    starts_at TIMESTAMPTZ NOT NULL,
    ends_at TIMESTAMPTZ NOT NULL,
    status TEXT NOT NULL DEFAULT 'draft'
        CHECK (status IN ('draft', 'scheduled', 'active', 'paused', 'ended', 'archived')),
    stackable BOOLEAN NOT NULL DEFAULT FALSE,
    usage_limit INTEGER CHECK (usage_limit IS NULL OR usage_limit > 0),
    usage_count INTEGER NOT NULL DEFAULT 0 CHECK (usage_count >= 0),
    terms JSONB NOT NULL DEFAULT '{}'::jsonb,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    CHECK (ends_at > starts_at),
    CHECK (discount_type <> 'percentage' OR discount_value <= 100)
);
CREATE INDEX IF NOT EXISTS promotions_status_period_idx
    ON promotions(status, starts_at, ends_at);

CREATE TABLE IF NOT EXISTS promotion_targets (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    promotion_id UUID NOT NULL REFERENCES promotions(id) ON DELETE CASCADE,
    product_id UUID NOT NULL REFERENCES catalog_products(id) ON DELETE RESTRICT,
    pricing_rate_id UUID REFERENCES pricing_rates(id) ON DELETE RESTRICT,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);
CREATE UNIQUE INDEX IF NOT EXISTS promotion_targets_scope_uidx
    ON promotion_targets(promotion_id, product_id, COALESCE(pricing_rate_id, '00000000-0000-0000-0000-000000000000'::uuid));

-- Homepage merchandising is intentionally independent of price discounts.
-- A placement may feature a product with no promotion attached.
CREATE TABLE IF NOT EXISTS homepage_offers (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    product_id UUID NOT NULL REFERENCES catalog_products(id) ON DELETE RESTRICT,
    promotion_id UUID REFERENCES promotions(id) ON DELETE SET NULL,
    placement_key TEXT NOT NULL DEFAULT 'homepage_offers_carousel',
    title_override TEXT,
    subtitle_override TEXT,
    badge_label TEXT,
    image_media_id UUID,
    cta_label TEXT,
    sort_order INTEGER NOT NULL DEFAULT 100,
    starts_at TIMESTAMPTZ,
    ends_at TIMESTAMPTZ,
    status TEXT NOT NULL DEFAULT 'draft'
        CHECK (status IN ('draft', 'scheduled', 'active', 'paused', 'ended', 'archived')),
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    CHECK (ends_at IS NULL OR starts_at IS NULL OR ends_at > starts_at)
);
CREATE INDEX IF NOT EXISTS homepage_offers_active_order_idx
    ON homepage_offers(placement_key, status, sort_order, starts_at, ends_at);
