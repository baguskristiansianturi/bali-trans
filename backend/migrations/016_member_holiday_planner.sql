-- 016: persistent customer wishlist, cart and holiday planner
CREATE TABLE IF NOT EXISTS customer_wishlist_items (
 id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
 account_id UUID NOT NULL REFERENCES customer_accounts(id) ON DELETE CASCADE,
 item_type TEXT NOT NULL CHECK (item_type IN ('product','activity','destination','package')),
 item_ref TEXT NOT NULL,
 title_snapshot TEXT NOT NULL,
 image_url TEXT NOT NULL DEFAULT '',
 created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
 UNIQUE(account_id,item_type,item_ref)
);
CREATE INDEX IF NOT EXISTS customer_wishlist_account_idx ON customer_wishlist_items(account_id,created_at DESC);

CREATE TABLE IF NOT EXISTS customer_carts (
 id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
 account_id UUID NOT NULL UNIQUE REFERENCES customer_accounts(id) ON DELETE CASCADE,
 currency CHAR(3) NOT NULL DEFAULT 'IDR',
 updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);
CREATE TABLE IF NOT EXISTS customer_cart_items (
 id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
 cart_id UUID NOT NULL REFERENCES customer_carts(id) ON DELETE CASCADE,
 item_type TEXT NOT NULL,
 item_ref TEXT NOT NULL,
 quantity INTEGER NOT NULL DEFAULT 1 CHECK(quantity BETWEEN 1 AND 99),
 created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
 UNIQUE(cart_id,item_type,item_ref)
);

CREATE TABLE IF NOT EXISTS customer_itineraries (
 id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
 account_id UUID NOT NULL REFERENCES customer_accounts(id) ON DELETE CASCADE,
 name TEXT NOT NULL,
 arrival_at TIMESTAMPTZ,
 arrival_place TEXT NOT NULL DEFAULT '',
 departure_at TIMESTAMPTZ,
 departure_place TEXT NOT NULL DEFAULT '',
 party_size INTEGER NOT NULL DEFAULT 1 CHECK(party_size BETWEEN 1 AND 100),
 currency CHAR(3) NOT NULL DEFAULT 'IDR',
 budget_amount NUMERIC(14,2) NOT NULL DEFAULT 0 CHECK(budget_amount>=0),
 notes TEXT NOT NULL DEFAULT '',
 timezone TEXT NOT NULL DEFAULT 'Asia/Makassar',
 status TEXT NOT NULL DEFAULT 'planning' CHECK(status IN ('planning','booked','completed','archived')),
 created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
 updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
 CHECK(departure_at IS NULL OR arrival_at IS NULL OR departure_at>arrival_at)
);
CREATE INDEX IF NOT EXISTS customer_itineraries_account_idx ON customer_itineraries(account_id,updated_at DESC);

CREATE TABLE IF NOT EXISTS customer_itinerary_items (
 id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
 itinerary_id UUID NOT NULL REFERENCES customer_itineraries(id) ON DELETE CASCADE,
 day_date DATE,
 starts_at TIME,
 ends_at TIME,
 item_type TEXT NOT NULL CHECK(item_type IN ('product','activity','destination','package','free_time','note')),
 item_ref TEXT NOT NULL DEFAULT '',
 title TEXT NOT NULL,
 location TEXT NOT NULL DEFAULT '',
 estimated_cost NUMERIC(14,2) NOT NULL DEFAULT 0 CHECK(estimated_cost>=0),
 currency CHAR(3) NOT NULL DEFAULT 'IDR',
 duration_minutes INTEGER CHECK(duration_minutes IS NULL OR duration_minutes BETWEEN 1 AND 1440),
 notes TEXT NOT NULL DEFAULT '',
 sort_order INTEGER NOT NULL DEFAULT 0,
 created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
 updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
 CHECK(ends_at IS NULL OR starts_at IS NULL OR ends_at>starts_at)
);
CREATE INDEX IF NOT EXISTS customer_itinerary_items_order_idx ON customer_itinerary_items(itinerary_id,day_date,sort_order,starts_at);
