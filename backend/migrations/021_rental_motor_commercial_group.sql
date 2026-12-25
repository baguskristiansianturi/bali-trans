-- Add the sixth canonical BDM commercial group without rewriting applied migrations.
-- Rental motor products share the existing vehicle product type but remain a distinct
-- commercial group for pricing, operations, and customer-facing catalogue behavior.
ALTER TABLE catalog_products
  DROP CONSTRAINT IF EXISTS catalog_products_commercial_group_check;
ALTER TABLE catalog_products
  ADD CONSTRAINT catalog_products_commercial_group_check
  CHECK (
    commercial_group IS NULL OR commercial_group IN (
      'rental_with_driver',
      'rental_self_drive',
      'rental_motor',
      'day_tour',
      'multi_day_tour',
      'experience_ticket'
    )
  );

ALTER TABLE catalog_product_classification_history
  DROP CONSTRAINT IF EXISTS catalog_product_classification_history_new_group_check;
ALTER TABLE catalog_product_classification_history
  ADD CONSTRAINT catalog_product_classification_history_new_group_check
  CHECK (new_group IN (
    'rental_with_driver',
    'rental_self_drive',
    'rental_motor',
    'day_tour',
    'multi_day_tour',
    'experience_ticket'
  ));

ALTER TABLE catalog_product_classification_history
  DROP CONSTRAINT IF EXISTS catalog_product_classification_history_previous_group_check;
ALTER TABLE catalog_product_classification_history
  ADD CONSTRAINT catalog_product_classification_history_previous_group_check
  CHECK (previous_group IS NULL OR previous_group IN (
    'rental_with_driver',
    'rental_self_drive',
    'rental_motor',
    'day_tour',
    'multi_day_tour',
    'experience_ticket'
  ));
