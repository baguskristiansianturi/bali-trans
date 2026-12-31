-- 028: one immutable receipt per successful payment.
CREATE TABLE IF NOT EXISTS payment_receipts (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  payment_id uuid NOT NULL UNIQUE REFERENCES payments(id) ON DELETE RESTRICT,
  invoice_id uuid NOT NULL REFERENCES invoices(id) ON DELETE RESTRICT,
  invoice_number text NOT NULL,
  booking_id uuid NOT NULL REFERENCES bookings(id) ON DELETE RESTRICT,
  customer_id uuid NOT NULL REFERENCES customers(id) ON DELETE RESTRICT,
  receipt_number text NOT NULL UNIQUE,
  currency char(3) NOT NULL,
  amount numeric(14,2) NOT NULL CHECK (amount > 0),
  payment_method text NOT NULL,
  paid_at timestamptz NOT NULL,
  balance_after numeric(14,2) NOT NULL CHECK (balance_after >= 0),
  bill_to_snapshot jsonb NOT NULL DEFAULT '{}'::jsonb,
  reference_snapshot jsonb NOT NULL DEFAULT '{}'::jsonb,
  created_at timestamptz NOT NULL DEFAULT NOW()
);
CREATE INDEX IF NOT EXISTS payment_receipts_invoice_created_idx
  ON payment_receipts(invoice_id, created_at, id);
CREATE INDEX IF NOT EXISTS payment_receipts_customer_created_idx
  ON payment_receipts(customer_id, created_at DESC);
