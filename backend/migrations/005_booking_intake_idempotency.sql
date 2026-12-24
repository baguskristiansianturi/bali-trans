-- Reservation ledger hardening: repeat-safe booking intake and query indexes.
ALTER TABLE bookings
    ADD COLUMN IF NOT EXISTS idempotency_key TEXT,
    ADD COLUMN IF NOT EXISTS idempotency_fingerprint TEXT;
CREATE UNIQUE INDEX IF NOT EXISTS bookings_idempotency_key_uidx
    ON bookings(idempotency_key) WHERE idempotency_key IS NOT NULL;
CREATE INDEX IF NOT EXISTS bookings_external_reference_idx
    ON bookings(source_channel, external_reference) WHERE external_reference IS NOT NULL;
