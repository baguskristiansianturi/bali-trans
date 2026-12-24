-- Bali Trans business-management foundation.
-- Additive schema only: no fabricated customers, vendors, prices, vehicles, invoices,
-- payments, accounting entries, or operational bookings are inserted by this migration.
-- Authorization/approval policies are intentionally deferred to a later phase.

CREATE TABLE IF NOT EXISTS customers (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    customer_code TEXT UNIQUE,
    full_name TEXT NOT NULL,
    email TEXT,
    phone TEXT,
    phone_normalized TEXT,
    country_code CHAR(2),
    preferred_language TEXT NOT NULL DEFAULT 'id',
    notes TEXT,
    status TEXT NOT NULL DEFAULT 'active' CHECK (status IN ('active','inactive','merged')),
    merged_into_customer_id UUID REFERENCES customers(id) ON DELETE RESTRICT,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    CHECK (merged_into_customer_id IS NULL OR merged_into_customer_id <> id)
);
CREATE INDEX IF NOT EXISTS customers_name_idx ON customers (lower(full_name));
CREATE INDEX IF NOT EXISTS customers_email_idx ON customers (lower(email)) WHERE email IS NOT NULL;
CREATE INDEX IF NOT EXISTS customers_phone_normalized_idx ON customers (phone_normalized) WHERE phone_normalized IS NOT NULL;

CREATE TABLE IF NOT EXISTS customer_consents (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    customer_id UUID NOT NULL REFERENCES customers(id) ON DELETE RESTRICT,
    purpose TEXT NOT NULL CHECK (purpose IN ('transactional','marketing','service_updates')),
    channel TEXT NOT NULL CHECK (channel IN ('email','whatsapp','sms','phone')),
    status TEXT NOT NULL CHECK (status IN ('granted','revoked')),
    source TEXT NOT NULL,
    policy_version TEXT,
    captured_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    revoked_at TIMESTAMPTZ,
    evidence JSONB NOT NULL DEFAULT '{}'::jsonb,
    CHECK ((status = 'revoked' AND revoked_at IS NOT NULL) OR status = 'granted')
);
CREATE INDEX IF NOT EXISTS customer_consents_lookup_idx ON customer_consents(customer_id, purpose, channel, captured_at DESC);

CREATE TABLE IF NOT EXISTS leads (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    customer_id UUID REFERENCES customers(id) ON DELETE RESTRICT,
    source_channel TEXT NOT NULL CHECK (source_channel IN ('website','whatsapp','instagram','phone','walk_in','agent','referral','other')),
    external_reference TEXT,
    stage TEXT NOT NULL DEFAULT 'new' CHECK (stage IN ('new','contacted','qualified','quotation_sent','negotiating','won','lost')),
    subject TEXT NOT NULL,
    requested_service TEXT,
    requested_start_at TIMESTAMPTZ,
    requested_end_at TIMESTAMPTZ,
    passenger_count INTEGER CHECK (passenger_count IS NULL OR passenger_count > 0),
    estimated_value NUMERIC(14,2) CHECK (estimated_value IS NULL OR estimated_value >= 0),
    currency CHAR(3) NOT NULL DEFAULT 'IDR',
    lost_reason TEXT,
    owner_admin_id UUID REFERENCES admin_users(id) ON DELETE SET NULL,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    CHECK (requested_end_at IS NULL OR requested_start_at IS NULL OR requested_end_at > requested_start_at)
);
CREATE INDEX IF NOT EXISTS leads_stage_updated_idx ON leads(stage, updated_at DESC);
CREATE INDEX IF NOT EXISTS leads_owner_stage_idx ON leads(owner_admin_id, stage);

CREATE TABLE IF NOT EXISTS follow_up_tasks (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    customer_id UUID REFERENCES customers(id) ON DELETE RESTRICT,
    lead_id UUID REFERENCES leads(id) ON DELETE RESTRICT,
    booking_id UUID REFERENCES bookings(id) ON DELETE RESTRICT,
    title TEXT NOT NULL,
    description TEXT,
    task_type TEXT NOT NULL DEFAULT 'follow_up',
    status TEXT NOT NULL DEFAULT 'open' CHECK (status IN ('open','in_progress','completed','cancelled')),
    priority TEXT NOT NULL DEFAULT 'normal' CHECK (priority IN ('low','normal','high','urgent')),
    due_at TIMESTAMPTZ,
    assigned_admin_id UUID REFERENCES admin_users(id) ON DELETE SET NULL,
    completed_at TIMESTAMPTZ,
    outcome TEXT,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    CHECK (num_nonnulls(customer_id, lead_id, booking_id) > 0)
);
CREATE INDEX IF NOT EXISTS follow_up_tasks_due_idx ON follow_up_tasks(status, due_at);
CREATE INDEX IF NOT EXISTS follow_up_tasks_assignee_idx ON follow_up_tasks(assigned_admin_id, status, due_at);

CREATE TABLE IF NOT EXISTS vendors (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    vendor_code TEXT UNIQUE,
    legal_name TEXT NOT NULL,
    display_name TEXT NOT NULL,
    vendor_type TEXT NOT NULL CHECK (vendor_type IN ('hotel','restaurant','transport','driver','guide','activity','ticketing','supplier','other')),
    email TEXT,
    phone TEXT,
    address TEXT,
    tax_identifier TEXT,
    payment_terms TEXT,
    bank_details JSONB NOT NULL DEFAULT '{}'::jsonb,
    notes TEXT,
    status TEXT NOT NULL DEFAULT 'active' CHECK (status IN ('active','inactive','archived')),
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);
CREATE INDEX IF NOT EXISTS vendors_type_status_idx ON vendors(vendor_type, status, display_name);

CREATE TABLE IF NOT EXISTS vendor_contacts (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    vendor_id UUID NOT NULL REFERENCES vendors(id) ON DELETE RESTRICT,
    full_name TEXT NOT NULL,
    role_title TEXT,
    email TEXT,
    phone TEXT,
    is_primary BOOLEAN NOT NULL DEFAULT FALSE,
    notes TEXT,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);
CREATE INDEX IF NOT EXISTS vendor_contacts_vendor_idx ON vendor_contacts(vendor_id);

ALTER TABLE bookings
    ADD COLUMN IF NOT EXISTS customer_id UUID REFERENCES customers(id) ON DELETE RESTRICT,
    ADD COLUMN IF NOT EXISTS source_channel TEXT NOT NULL DEFAULT 'admin'
        CHECK (source_channel IN ('website','whatsapp','instagram','phone','walk_in','agent','referral','admin','other')),
    ADD COLUMN IF NOT EXISTS external_reference TEXT,
    ADD COLUMN IF NOT EXISTS assigned_admin_id UUID REFERENCES admin_users(id) ON DELETE SET NULL,
    ADD COLUMN IF NOT EXISTS service_timezone TEXT NOT NULL DEFAULT 'Asia/Makassar',
    ADD COLUMN IF NOT EXISTS subtotal_amount NUMERIC(14,2) NOT NULL DEFAULT 0 CHECK (subtotal_amount >= 0),
    ADD COLUMN IF NOT EXISTS discount_amount NUMERIC(14,2) NOT NULL DEFAULT 0 CHECK (discount_amount >= 0),
    ADD COLUMN IF NOT EXISTS tax_amount NUMERIC(14,2) NOT NULL DEFAULT 0 CHECK (tax_amount >= 0),
    ADD COLUMN IF NOT EXISTS total_amount NUMERIC(14,2) NOT NULL DEFAULT 0 CHECK (total_amount >= 0),
    ADD COLUMN IF NOT EXISTS price_snapshot JSONB NOT NULL DEFAULT '{}'::jsonb,
    ADD COLUMN IF NOT EXISTS internal_reference TEXT;
CREATE INDEX IF NOT EXISTS bookings_customer_created_idx ON bookings(customer_id, created_at DESC);
CREATE INDEX IF NOT EXISTS bookings_channel_created_idx ON bookings(source_channel, created_at DESC);

CREATE TABLE IF NOT EXISTS booking_status_history (
    id BIGSERIAL PRIMARY KEY,
    booking_id UUID NOT NULL REFERENCES bookings(id) ON DELETE RESTRICT,
    previous_status TEXT,
    new_status TEXT NOT NULL,
    reason TEXT,
    actor_admin_id UUID REFERENCES admin_users(id) ON DELETE SET NULL,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);
CREATE INDEX IF NOT EXISTS booking_status_history_booking_idx ON booking_status_history(booking_id, created_at DESC);

ALTER TABLE booking_items
    ADD COLUMN IF NOT EXISTS title_snapshot TEXT,
    ADD COLUMN IF NOT EXISTS quantity NUMERIC(12,3) NOT NULL DEFAULT 1 CHECK (quantity > 0),
    ADD COLUMN IF NOT EXISTS unit_price NUMERIC(14,2) NOT NULL DEFAULT 0 CHECK (unit_price >= 0),
    ADD COLUMN IF NOT EXISTS line_total NUMERIC(14,2) NOT NULL DEFAULT 0 CHECK (line_total >= 0),
    ADD COLUMN IF NOT EXISTS currency CHAR(3) NOT NULL DEFAULT 'IDR',
    ADD COLUMN IF NOT EXISTS price_snapshot JSONB NOT NULL DEFAULT '{}'::jsonb;

CREATE TABLE IF NOT EXISTS operational_assignments (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    booking_item_id UUID NOT NULL REFERENCES booking_items(id) ON DELETE RESTRICT,
    vendor_id UUID REFERENCES vendors(id) ON DELETE RESTRICT,
    fleet_unit_id UUID REFERENCES fleet_units(id) ON DELETE RESTRICT,
    assignment_type TEXT NOT NULL CHECK (assignment_type IN ('vehicle','driver','guide','hotel','restaurant','activity','ticket','other')),
    assigned_name TEXT,
    starts_at TIMESTAMPTZ NOT NULL,
    ends_at TIMESTAMPTZ NOT NULL,
    status TEXT NOT NULL DEFAULT 'planned' CHECK (status IN ('planned','confirmed','in_progress','completed','cancelled')),
    supplier_cost NUMERIC(14,2) CHECK (supplier_cost IS NULL OR supplier_cost >= 0),
    currency CHAR(3) NOT NULL DEFAULT 'IDR',
    notes TEXT,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    CHECK (ends_at > starts_at),
    CHECK (vendor_id IS NOT NULL OR fleet_unit_id IS NOT NULL OR assigned_name IS NOT NULL)
);
CREATE INDEX IF NOT EXISTS operational_assignments_schedule_idx ON operational_assignments(starts_at, ends_at, status);
CREATE INDEX IF NOT EXISTS operational_assignments_item_idx ON operational_assignments(booking_item_id);

CREATE TABLE IF NOT EXISTS fleet_maintenance_records (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    fleet_unit_id UUID NOT NULL REFERENCES fleet_units(id) ON DELETE RESTRICT,
    maintenance_type TEXT NOT NULL,
    description TEXT NOT NULL,
    scheduled_at TIMESTAMPTZ,
    completed_at TIMESTAMPTZ,
    odometer_km INTEGER CHECK (odometer_km IS NULL OR odometer_km >= 0),
    cost_amount NUMERIC(14,2) CHECK (cost_amount IS NULL OR cost_amount >= 0),
    currency CHAR(3) NOT NULL DEFAULT 'IDR',
    vendor_id UUID REFERENCES vendors(id) ON DELETE RESTRICT,
    status TEXT NOT NULL DEFAULT 'scheduled' CHECK (status IN ('scheduled','in_progress','completed','cancelled')),
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);
CREATE INDEX IF NOT EXISTS fleet_maintenance_unit_date_idx ON fleet_maintenance_records(fleet_unit_id, scheduled_at DESC);

CREATE TABLE IF NOT EXISTS media_assets (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    storage_provider TEXT NOT NULL,
    storage_key TEXT NOT NULL UNIQUE,
    original_filename TEXT NOT NULL,
    mime_type TEXT NOT NULL,
    size_bytes BIGINT NOT NULL CHECK (size_bytes >= 0),
    width INTEGER CHECK (width IS NULL OR width > 0),
    height INTEGER CHECK (height IS NULL OR height > 0),
    alt_text TEXT NOT NULL DEFAULT '',
    visibility TEXT NOT NULL DEFAULT 'public' CHECK (visibility IN ('public','private','restricted')),
    checksum_sha256 TEXT,
    metadata JSONB NOT NULL DEFAULT '{}'::jsonb,
    created_by UUID REFERENCES admin_users(id) ON DELETE SET NULL,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);
CREATE INDEX IF NOT EXISTS media_assets_visibility_created_idx ON media_assets(visibility, created_at DESC);

CREATE TABLE IF NOT EXISTS catalog_product_media (
    product_id UUID NOT NULL REFERENCES catalog_products(id) ON DELETE CASCADE,
    media_id UUID NOT NULL REFERENCES media_assets(id) ON DELETE RESTRICT,
    role TEXT NOT NULL DEFAULT 'gallery' CHECK (role IN ('cover','gallery','itinerary','document')),
    sort_order INTEGER NOT NULL DEFAULT 100,
    alt_text_override TEXT,
    PRIMARY KEY (product_id, media_id)
);

CREATE TABLE IF NOT EXISTS catalog_product_itinerary_days (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    product_id UUID NOT NULL REFERENCES catalog_products(id) ON DELETE CASCADE,
    day_number SMALLINT NOT NULL CHECK (day_number > 0),
    title TEXT NOT NULL,
    description TEXT NOT NULL DEFAULT '',
    sort_order INTEGER NOT NULL DEFAULT 100,
    UNIQUE(product_id, day_number)
);
CREATE TABLE IF NOT EXISTS catalog_product_itinerary_items (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    itinerary_day_id UUID NOT NULL REFERENCES catalog_product_itinerary_days(id) ON DELETE CASCADE,
    title TEXT NOT NULL,
    description TEXT NOT NULL DEFAULT '',
    start_time TIME,
    end_time TIME,
    location_name TEXT,
    sort_order INTEGER NOT NULL DEFAULT 100,
    CHECK (end_time IS NULL OR start_time IS NULL OR end_time > start_time)
);
CREATE TABLE IF NOT EXISTS catalog_product_faqs (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    product_id UUID NOT NULL REFERENCES catalog_products(id) ON DELETE CASCADE,
    question TEXT NOT NULL,
    answer TEXT NOT NULL,
    sort_order INTEGER NOT NULL DEFAULT 100,
    UNIQUE(product_id, sort_order)
);
CREATE TABLE IF NOT EXISTS catalog_product_seo (
    product_id UUID PRIMARY KEY REFERENCES catalog_products(id) ON DELETE CASCADE,
    meta_title TEXT,
    meta_description TEXT,
    canonical_url TEXT,
    robots_directive TEXT NOT NULL DEFAULT 'index,follow',
    structured_data JSONB NOT NULL DEFAULT '{}'::jsonb,
    updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS invoices (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    invoice_number TEXT NOT NULL UNIQUE,
    document_type TEXT NOT NULL CHECK (document_type IN ('quotation','commercial_invoice','receipt','credit_note')),
    booking_id UUID REFERENCES bookings(id) ON DELETE RESTRICT,
    customer_id UUID REFERENCES customers(id) ON DELETE RESTRICT,
    status TEXT NOT NULL DEFAULT 'draft' CHECK (status IN ('draft','issued','partially_paid','paid','overdue','void','cancelled')),
    currency CHAR(3) NOT NULL DEFAULT 'IDR',
    issue_date DATE,
    due_date DATE,
    subtotal_amount NUMERIC(14,2) NOT NULL DEFAULT 0 CHECK (subtotal_amount >= 0),
    discount_amount NUMERIC(14,2) NOT NULL DEFAULT 0 CHECK (discount_amount >= 0),
    tax_amount NUMERIC(14,2) NOT NULL DEFAULT 0 CHECK (tax_amount >= 0),
    total_amount NUMERIC(14,2) NOT NULL DEFAULT 0 CHECK (total_amount >= 0),
    amount_paid NUMERIC(14,2) NOT NULL DEFAULT 0 CHECK (amount_paid >= 0),
    bill_to_snapshot JSONB NOT NULL DEFAULT '{}'::jsonb,
    terms_snapshot JSONB NOT NULL DEFAULT '{}'::jsonb,
    notes TEXT,
    issued_at TIMESTAMPTZ,
    created_by UUID REFERENCES admin_users(id) ON DELETE SET NULL,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    CHECK (due_date IS NULL OR issue_date IS NULL OR due_date >= issue_date),
    CHECK (amount_paid <= total_amount)
);
CREATE INDEX IF NOT EXISTS invoices_booking_idx ON invoices(booking_id, created_at DESC);
CREATE INDEX IF NOT EXISTS invoices_customer_status_due_idx ON invoices(customer_id, status, due_date);

CREATE TABLE IF NOT EXISTS invoice_lines (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    invoice_id UUID NOT NULL REFERENCES invoices(id) ON DELETE RESTRICT,
    booking_item_id UUID REFERENCES booking_items(id) ON DELETE RESTRICT,
    description TEXT NOT NULL,
    quantity NUMERIC(12,3) NOT NULL DEFAULT 1 CHECK (quantity > 0),
    unit_price NUMERIC(14,2) NOT NULL CHECK (unit_price >= 0),
    line_total NUMERIC(14,2) NOT NULL CHECK (line_total >= 0),
    line_snapshot JSONB NOT NULL DEFAULT '{}'::jsonb,
    sort_order INTEGER NOT NULL DEFAULT 100
);
CREATE INDEX IF NOT EXISTS invoice_lines_invoice_idx ON invoice_lines(invoice_id, sort_order);

CREATE TABLE IF NOT EXISTS payment_attempts (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    booking_id UUID REFERENCES bookings(id) ON DELETE RESTRICT,
    invoice_id UUID REFERENCES invoices(id) ON DELETE RESTRICT,
    provider TEXT NOT NULL,
    provider_environment TEXT NOT NULL DEFAULT 'sandbox' CHECK (provider_environment IN ('sandbox','production')),
    idempotency_key TEXT NOT NULL UNIQUE,
    merchant_order_id TEXT NOT NULL UNIQUE,
    requested_amount NUMERIC(14,2) NOT NULL CHECK (requested_amount > 0),
    currency CHAR(3) NOT NULL DEFAULT 'IDR',
    status TEXT NOT NULL DEFAULT 'created' CHECK (status IN ('created','pending','succeeded','failed','expired','cancelled','unknown')),
    checkout_url TEXT,
    provider_transaction_id TEXT,
    expires_at TIMESTAMPTZ,
    request_snapshot JSONB NOT NULL DEFAULT '{}'::jsonb,
    response_snapshot JSONB NOT NULL DEFAULT '{}'::jsonb,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    CHECK (booking_id IS NOT NULL OR invoice_id IS NOT NULL)
);
CREATE INDEX IF NOT EXISTS payment_attempts_status_created_idx ON payment_attempts(status, created_at DESC);

CREATE TABLE IF NOT EXISTS payments (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    payment_attempt_id UUID REFERENCES payment_attempts(id) ON DELETE RESTRICT,
    booking_id UUID REFERENCES bookings(id) ON DELETE RESTRICT,
    invoice_id UUID REFERENCES invoices(id) ON DELETE RESTRICT,
    provider TEXT NOT NULL,
    provider_transaction_id TEXT,
    payment_method TEXT,
    amount NUMERIC(14,2) NOT NULL CHECK (amount > 0),
    provider_fee NUMERIC(14,2) NOT NULL DEFAULT 0 CHECK (provider_fee >= 0),
    currency CHAR(3) NOT NULL DEFAULT 'IDR',
    status TEXT NOT NULL CHECK (status IN ('pending','succeeded','failed','refunded','partially_refunded','chargeback')),
    paid_at TIMESTAMPTZ,
    raw_reference JSONB NOT NULL DEFAULT '{}'::jsonb,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    CHECK (booking_id IS NOT NULL OR invoice_id IS NOT NULL)
);
CREATE UNIQUE INDEX IF NOT EXISTS payments_provider_transaction_uidx ON payments(provider, provider_transaction_id) WHERE provider_transaction_id IS NOT NULL;
CREATE INDEX IF NOT EXISTS payments_booking_idx ON payments(booking_id, created_at DESC);
CREATE INDEX IF NOT EXISTS payments_invoice_idx ON payments(invoice_id, created_at DESC);

CREATE TABLE IF NOT EXISTS provider_webhook_events (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    provider TEXT NOT NULL,
    provider_event_key TEXT NOT NULL,
    event_type TEXT NOT NULL,
    signature_valid BOOLEAN NOT NULL DEFAULT FALSE,
    processing_status TEXT NOT NULL DEFAULT 'received' CHECK (processing_status IN ('received','verified','processed','ignored','failed')),
    payload JSONB NOT NULL,
    received_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    processed_at TIMESTAMPTZ,
    error_message TEXT,
    UNIQUE(provider, provider_event_key)
);
CREATE INDEX IF NOT EXISTS provider_webhook_events_status_idx ON provider_webhook_events(processing_status, received_at);

CREATE TABLE IF NOT EXISTS refunds (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    payment_id UUID NOT NULL REFERENCES payments(id) ON DELETE RESTRICT,
    amount NUMERIC(14,2) NOT NULL CHECK (amount > 0),
    currency CHAR(3) NOT NULL DEFAULT 'IDR',
    reason TEXT NOT NULL,
    status TEXT NOT NULL DEFAULT 'requested' CHECK (status IN ('requested','processing','succeeded','failed','rejected')),
    provider_refund_id TEXT,
    requested_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    completed_at TIMESTAMPTZ,
    metadata JSONB NOT NULL DEFAULT '{}'::jsonb
);
CREATE INDEX IF NOT EXISTS refunds_payment_status_idx ON refunds(payment_id, status);

CREATE TABLE IF NOT EXISTS chart_of_accounts (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    account_code TEXT NOT NULL UNIQUE,
    account_name TEXT NOT NULL,
    account_type TEXT NOT NULL CHECK (account_type IN ('asset','liability','equity','revenue','expense')),
    parent_account_id UUID REFERENCES chart_of_accounts(id) ON DELETE RESTRICT,
    normal_balance TEXT NOT NULL CHECK (normal_balance IN ('debit','credit')),
    is_control_account BOOLEAN NOT NULL DEFAULT FALSE,
    is_active BOOLEAN NOT NULL DEFAULT TRUE,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);
CREATE INDEX IF NOT EXISTS chart_of_accounts_parent_idx ON chart_of_accounts(parent_account_id);

CREATE TABLE IF NOT EXISTS accounting_periods (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    period_name TEXT NOT NULL UNIQUE,
    starts_on DATE NOT NULL,
    ends_on DATE NOT NULL,
    status TEXT NOT NULL DEFAULT 'open' CHECK (status IN ('open','closed')),
    closed_at TIMESTAMPTZ,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    CHECK (ends_on >= starts_on)
);
CREATE TABLE IF NOT EXISTS journal_entries (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    entry_number TEXT NOT NULL UNIQUE,
    accounting_period_id UUID REFERENCES accounting_periods(id) ON DELETE RESTRICT,
    entry_date DATE NOT NULL,
    description TEXT NOT NULL,
    source_type TEXT,
    source_id TEXT,
    status TEXT NOT NULL DEFAULT 'draft' CHECK (status IN ('draft','posted','reversed')),
    reversal_of UUID REFERENCES journal_entries(id) ON DELETE RESTRICT,
    posted_at TIMESTAMPTZ,
    created_by UUID REFERENCES admin_users(id) ON DELETE SET NULL,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    UNIQUE(source_type, source_id)
);
CREATE INDEX IF NOT EXISTS journal_entries_date_status_idx ON journal_entries(entry_date, status);

CREATE TABLE IF NOT EXISTS journal_lines (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    journal_entry_id UUID NOT NULL REFERENCES journal_entries(id) ON DELETE RESTRICT,
    account_id UUID NOT NULL REFERENCES chart_of_accounts(id) ON DELETE RESTRICT,
    description TEXT,
    debit_amount NUMERIC(14,2) NOT NULL DEFAULT 0 CHECK (debit_amount >= 0),
    credit_amount NUMERIC(14,2) NOT NULL DEFAULT 0 CHECK (credit_amount >= 0),
    currency CHAR(3) NOT NULL DEFAULT 'IDR',
    booking_id UUID REFERENCES bookings(id) ON DELETE RESTRICT,
    vendor_id UUID REFERENCES vendors(id) ON DELETE RESTRICT,
    CHECK ((debit_amount > 0 AND credit_amount = 0) OR (credit_amount > 0 AND debit_amount = 0))
);
CREATE INDEX IF NOT EXISTS journal_lines_entry_idx ON journal_lines(journal_entry_id);
CREATE INDEX IF NOT EXISTS journal_lines_account_idx ON journal_lines(account_id);

CREATE TABLE IF NOT EXISTS cash_accounts (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    account_name TEXT NOT NULL,
    account_type TEXT NOT NULL CHECK (account_type IN ('cash','bank','gateway_clearing','other')),
    currency CHAR(3) NOT NULL DEFAULT 'IDR',
    institution_name TEXT,
    account_reference_masked TEXT,
    is_active BOOLEAN NOT NULL DEFAULT TRUE,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS expense_claims (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    expense_number TEXT NOT NULL UNIQUE,
    vendor_id UUID REFERENCES vendors(id) ON DELETE RESTRICT,
    booking_id UUID REFERENCES bookings(id) ON DELETE RESTRICT,
    category TEXT NOT NULL,
    description TEXT NOT NULL,
    amount NUMERIC(14,2) NOT NULL CHECK (amount > 0),
    currency CHAR(3) NOT NULL DEFAULT 'IDR',
    incurred_on DATE NOT NULL,
    payment_status TEXT NOT NULL DEFAULT 'unpaid' CHECK (payment_status IN ('unpaid','paid','reconciled','void')),
    payment_account_id UUID REFERENCES cash_accounts(id) ON DELETE RESTRICT,
    evidence_media_id UUID REFERENCES media_assets(id) ON DELETE RESTRICT,
    created_by UUID REFERENCES admin_users(id) ON DELETE SET NULL,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);
CREATE INDEX IF NOT EXISTS expense_claims_date_status_idx ON expense_claims(incurred_on, payment_status);

CREATE TABLE IF NOT EXISTS vendor_bills (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    vendor_id UUID NOT NULL REFERENCES vendors(id) ON DELETE RESTRICT,
    vendor_reference TEXT,
    bill_date DATE NOT NULL,
    due_date DATE,
    currency CHAR(3) NOT NULL DEFAULT 'IDR',
    total_amount NUMERIC(14,2) NOT NULL CHECK (total_amount >= 0),
    amount_paid NUMERIC(14,2) NOT NULL DEFAULT 0 CHECK (amount_paid >= 0),
    status TEXT NOT NULL DEFAULT 'open' CHECK (status IN ('open','partially_paid','paid','void')),
    document_media_id UUID REFERENCES media_assets(id) ON DELETE RESTRICT,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    CHECK (amount_paid <= total_amount),
    CHECK (due_date IS NULL OR due_date >= bill_date)
);
CREATE INDEX IF NOT EXISTS vendor_bills_vendor_due_idx ON vendor_bills(vendor_id, status, due_date);

CREATE TABLE IF NOT EXISTS notification_templates (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    template_key TEXT NOT NULL,
    channel TEXT NOT NULL CHECK (channel IN ('email','whatsapp','sms')),
    locale TEXT NOT NULL DEFAULT 'id',
    purpose TEXT NOT NULL CHECK (purpose IN ('transactional','marketing','operational')),
    subject_template TEXT,
    body_template TEXT NOT NULL,
    provider_template_id TEXT,
    approval_status TEXT NOT NULL DEFAULT 'draft' CHECK (approval_status IN ('draft','pending','approved','rejected','disabled')),
    version INTEGER NOT NULL DEFAULT 1 CHECK (version > 0),
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    UNIQUE(template_key, channel, locale, version)
);
CREATE TABLE IF NOT EXISTS notification_jobs (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    template_id UUID REFERENCES notification_templates(id) ON DELETE RESTRICT,
    customer_id UUID REFERENCES customers(id) ON DELETE RESTRICT,
    booking_id UUID REFERENCES bookings(id) ON DELETE RESTRICT,
    channel TEXT NOT NULL CHECK (channel IN ('email','whatsapp','sms')),
    recipient TEXT NOT NULL,
    purpose TEXT NOT NULL CHECK (purpose IN ('transactional','marketing','operational')),
    idempotency_key TEXT NOT NULL UNIQUE,
    payload JSONB NOT NULL DEFAULT '{}'::jsonb,
    status TEXT NOT NULL DEFAULT 'queued' CHECK (status IN ('queued','processing','sent','delivered','failed','cancelled','suppressed')),
    scheduled_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    sent_at TIMESTAMPTZ,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);
CREATE INDEX IF NOT EXISTS notification_jobs_queue_idx ON notification_jobs(status, scheduled_at);
CREATE TABLE IF NOT EXISTS notification_attempts (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    notification_job_id UUID NOT NULL REFERENCES notification_jobs(id) ON DELETE RESTRICT,
    provider TEXT NOT NULL,
    provider_message_id TEXT,
    status TEXT NOT NULL CHECK (status IN ('attempted','accepted','delivered','bounced','failed')),
    response_metadata JSONB NOT NULL DEFAULT '{}'::jsonb,
    attempted_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);
CREATE INDEX IF NOT EXISTS notification_attempts_job_idx ON notification_attempts(notification_job_id, attempted_at DESC);

CREATE TABLE IF NOT EXISTS business_settings (
    setting_key TEXT PRIMARY KEY,
    setting_value JSONB NOT NULL,
    description TEXT,
    updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    updated_by UUID REFERENCES admin_users(id) ON DELETE SET NULL
);

CREATE TABLE IF NOT EXISTS document_records (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    document_type TEXT NOT NULL,
    owner_type TEXT NOT NULL,
    owner_id UUID NOT NULL,
    media_asset_id UUID NOT NULL REFERENCES media_assets(id) ON DELETE RESTRICT,
    visibility TEXT NOT NULL DEFAULT 'restricted' CHECK (visibility IN ('private','restricted')),
    expires_at DATE,
    metadata JSONB NOT NULL DEFAULT '{}'::jsonb,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);
CREATE INDEX IF NOT EXISTS document_records_owner_idx ON document_records(owner_type, owner_id);
