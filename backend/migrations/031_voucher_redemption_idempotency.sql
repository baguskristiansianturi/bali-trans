-- 031: idempotent service voucher redemption requests.
ALTER TABLE service_voucher_redemptions
  ADD COLUMN IF NOT EXISTS idempotency_key text;
CREATE UNIQUE INDEX IF NOT EXISTS service_voucher_redemptions_idempotency_uidx
  ON service_voucher_redemptions(idempotency_key)
  WHERE idempotency_key IS NOT NULL;
