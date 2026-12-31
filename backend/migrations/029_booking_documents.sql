-- 029: order-level itineraries and per-service e-vouchers.
CREATE TABLE IF NOT EXISTS booking_itineraries (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  booking_id uuid NOT NULL UNIQUE REFERENCES bookings(id) ON DELETE RESTRICT,
  customer_id uuid NOT NULL REFERENCES customers(id) ON DELETE RESTRICT,
  itinerary_number text NOT NULL UNIQUE,
  title text NOT NULL DEFAULT 'Itinerary Perjalanan',
  status text NOT NULL DEFAULT 'issued' CHECK (status IN ('issued','amended','void')),
  customer_snapshot jsonb NOT NULL DEFAULT '{}'::jsonb,
  notes text NOT NULL DEFAULT '',
  created_at timestamptz NOT NULL DEFAULT NOW(),
  updated_at timestamptz NOT NULL DEFAULT NOW()
);
CREATE TABLE IF NOT EXISTS booking_itinerary_items (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  itinerary_id uuid NOT NULL REFERENCES booking_itineraries(id) ON DELETE RESTRICT,
  booking_item_id uuid NOT NULL UNIQUE REFERENCES booking_items(id) ON DELETE RESTRICT,
  title_snapshot text NOT NULL,
  product_type text NOT NULL,
  starts_at timestamptz NOT NULL,
  ends_at timestamptz NOT NULL,
  quantity numeric(12,3) NOT NULL DEFAULT 1 CHECK (quantity > 0),
  location text NOT NULL DEFAULT '',
  pickup_details text NOT NULL DEFAULT '',
  meeting_point text NOT NULL DEFAULT '',
  vehicle_details text NOT NULL DEFAULT '',
  driver_details text NOT NULL DEFAULT '',
  notes text NOT NULL DEFAULT '',
  sort_order integer NOT NULL DEFAULT 100,
  created_at timestamptz NOT NULL DEFAULT NOW(),
  updated_at timestamptz NOT NULL DEFAULT NOW(),
  CHECK (ends_at > starts_at)
);
CREATE INDEX IF NOT EXISTS booking_itinerary_items_order_idx
  ON booking_itinerary_items(itinerary_id, starts_at, sort_order);
CREATE TABLE IF NOT EXISTS service_vouchers (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  booking_id uuid NOT NULL REFERENCES bookings(id) ON DELETE RESTRICT,
  booking_item_id uuid NOT NULL UNIQUE REFERENCES booking_items(id) ON DELETE RESTRICT,
  customer_id uuid NOT NULL REFERENCES customers(id) ON DELETE RESTRICT,
  voucher_number text NOT NULL UNIQUE,
  voucher_code text NOT NULL UNIQUE,
  status text NOT NULL DEFAULT 'pending_payment' CHECK (status IN ('pending_payment','issued','redeemed','expired','void')),
  currency char(3) NOT NULL DEFAULT 'IDR',
  quantity numeric(12,3) NOT NULL DEFAULT 1 CHECK (quantity > 0),
  quantity_redeemed numeric(12,3) NOT NULL DEFAULT 0 CHECK (quantity_redeemed >= 0 AND quantity_redeemed <= quantity),
  valid_from timestamptz NOT NULL,
  valid_until timestamptz NOT NULL,
  service_snapshot jsonb NOT NULL DEFAULT '{}'::jsonb,
  terms_snapshot jsonb NOT NULL DEFAULT '{}'::jsonb,
  redemption_instructions text NOT NULL DEFAULT 'Tunjukkan voucher ini kepada petugas layanan.',
  redeemed_at timestamptz,
  created_at timestamptz NOT NULL DEFAULT NOW(),
  updated_at timestamptz NOT NULL DEFAULT NOW(),
  CHECK (valid_until > valid_from)
);
CREATE INDEX IF NOT EXISTS service_vouchers_booking_idx ON service_vouchers(booking_id, created_at);
CREATE INDEX IF NOT EXISTS service_vouchers_customer_idx ON service_vouchers(customer_id, created_at DESC);
CREATE TABLE IF NOT EXISTS service_voucher_redemptions (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  voucher_id uuid NOT NULL REFERENCES service_vouchers(id) ON DELETE RESTRICT,
  quantity numeric(12,3) NOT NULL CHECK (quantity > 0),
  note text NOT NULL DEFAULT '',
  redeemed_by_admin_id uuid REFERENCES admin_users(id) ON DELETE SET NULL,
  created_at timestamptz NOT NULL DEFAULT NOW()
);
CREATE INDEX IF NOT EXISTS service_voucher_redemptions_voucher_idx
  ON service_voucher_redemptions(voucher_id, created_at DESC);
