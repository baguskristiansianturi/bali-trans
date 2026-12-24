-- 007: document numbering, immutable issued documents, and manual payment idempotency.
CREATE TABLE IF NOT EXISTS document_number_policies (
  document_type text PRIMARY KEY CHECK (document_type IN ('quotation','commercial_invoice','receipt','credit_note')),
  prefix text NOT NULL CHECK (prefix ~ '^[A-Z]{2,6}$'),
  period_format text NOT NULL DEFAULT 'YYYYMM' CHECK (period_format = 'YYYYMM'),
  updated_at timestamptz NOT NULL DEFAULT NOW()
);

INSERT INTO document_number_policies(document_type,prefix,period_format) VALUES
 ('quotation','QUO','YYYYMM'),
 ('commercial_invoice','INV','YYYYMM'),
 ('receipt','RCT','YYYYMM'),
 ('credit_note','CRN','YYYYMM')
ON CONFLICT (document_type) DO NOTHING;

CREATE TABLE IF NOT EXISTS document_sequences (
  document_type text NOT NULL REFERENCES document_number_policies(document_type) ON DELETE RESTRICT,
  period_key text NOT NULL,
  next_number bigint NOT NULL DEFAULT 1 CHECK (next_number > 0),
  updated_at timestamptz NOT NULL DEFAULT NOW(),
  PRIMARY KEY(document_type,period_key)
);

ALTER TABLE payments ADD COLUMN IF NOT EXISTS idempotency_key text;
CREATE UNIQUE INDEX IF NOT EXISTS payments_idempotency_key_unique
  ON payments(idempotency_key) WHERE idempotency_key IS NOT NULL;

CREATE OR REPLACE FUNCTION protect_issued_invoice_financial_fields()
RETURNS trigger LANGUAGE plpgsql AS $$
BEGIN
  IF TG_OP='DELETE' THEN
    IF OLD.status <> 'draft' THEN
      RAISE EXCEPTION 'issued invoices cannot be deleted' USING ERRCODE='55000';
    END IF;
    RETURN OLD;
  END IF;
  IF OLD.status <> 'draft' AND
    ROW(NEW.invoice_number,NEW.document_type,NEW.booking_id,NEW.customer_id,NEW.currency,
        NEW.issue_date,NEW.due_date,NEW.subtotal_amount,NEW.discount_amount,NEW.tax_amount,
        NEW.total_amount,NEW.bill_to_snapshot,NEW.terms_snapshot,NEW.notes,NEW.issued_at)
    IS DISTINCT FROM
    ROW(OLD.invoice_number,OLD.document_type,OLD.booking_id,OLD.customer_id,OLD.currency,
        OLD.issue_date,OLD.due_date,OLD.subtotal_amount,OLD.discount_amount,OLD.tax_amount,
        OLD.total_amount,OLD.bill_to_snapshot,OLD.terms_snapshot,OLD.notes,OLD.issued_at)
  THEN
    RAISE EXCEPTION 'issued invoice financial fields are immutable' USING ERRCODE='55000';
  END IF;
  RETURN NEW;
END;
$$;

DROP TRIGGER IF EXISTS invoices_protect_issued_fields ON invoices;
CREATE TRIGGER invoices_protect_issued_fields
BEFORE UPDATE OR DELETE ON invoices
FOR EACH ROW EXECUTE FUNCTION protect_issued_invoice_financial_fields();

CREATE OR REPLACE FUNCTION protect_issued_invoice_lines()
RETURNS trigger LANGUAGE plpgsql AS $$
DECLARE
  target_status text;
BEGIN
  IF TG_OP IN ('UPDATE','DELETE') THEN
    SELECT status INTO target_status FROM invoices WHERE id=OLD.invoice_id;
    IF target_status IS DISTINCT FROM 'draft' THEN
      RAISE EXCEPTION 'invoice lines are immutable after issue' USING ERRCODE='55000';
    END IF;
  END IF;
  IF TG_OP IN ('INSERT','UPDATE') THEN
    SELECT status INTO target_status FROM invoices WHERE id=NEW.invoice_id;
    IF target_status IS DISTINCT FROM 'draft' THEN
      RAISE EXCEPTION 'invoice lines are immutable after issue' USING ERRCODE='55000';
    END IF;
  END IF;
  IF TG_OP='DELETE' THEN RETURN OLD; END IF;
  RETURN NEW;
END;
$$;

DROP TRIGGER IF EXISTS invoice_lines_protect_after_issue ON invoice_lines;
CREATE TRIGGER invoice_lines_protect_after_issue
BEFORE INSERT OR UPDATE OR DELETE ON invoice_lines
FOR EACH ROW EXECUTE FUNCTION protect_issued_invoice_lines();
