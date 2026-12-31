-- Member identity: WhatsApp phone is the required primary login option; email is optional.
ALTER TABLE customer_accounts ALTER COLUMN email DROP NOT NULL;
ALTER TABLE customer_accounts ADD COLUMN IF NOT EXISTS phone_normalized TEXT;
UPDATE customer_accounts a
SET phone_normalized = c.phone_normalized
FROM customers c
WHERE c.id = a.customer_id
  AND a.phone_normalized IS NULL
  AND c.phone_normalized IS NOT NULL;
CREATE UNIQUE INDEX IF NOT EXISTS customer_accounts_phone_normalized_uidx
  ON customer_accounts(phone_normalized)
  WHERE phone_normalized IS NOT NULL;
