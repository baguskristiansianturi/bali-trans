-- Restore the approved five-group taxonomy after the temporary rental_motor extension.
-- Preserve historical classification rows for audit; only current product classification is canonical.
UPDATE catalog_products SET commercial_group=NULL,updated_at=NOW()
WHERE commercial_group='rental_motor';

ALTER TABLE catalog_products
  DROP CONSTRAINT IF EXISTS catalog_products_commercial_group_check;
ALTER TABLE catalog_products
  ADD CONSTRAINT catalog_products_commercial_group_check
  CHECK (
    commercial_group IS NULL OR commercial_group IN (
      'rental_with_driver',
      'rental_self_drive',
      'day_tour',
      'multi_day_tour',
      'experience_ticket'
    )
  );

-- Ticket is a distinct product type. Publication stays blocked until fulfilment exists.
ALTER TABLE catalog_products
  DROP CONSTRAINT IF EXISTS catalog_products_product_type_check;
ALTER TABLE catalog_products
  ADD CONSTRAINT catalog_products_product_type_check
  CHECK (product_type IN (
    'car_rental','airport_transfer','port_transfer','intercity_transfer',
    'private_tour','one_day_tour','multi_day_tour','activity','ticket'
  ));
