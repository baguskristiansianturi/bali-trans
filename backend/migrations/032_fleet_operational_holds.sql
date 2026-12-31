-- 032: distinguish external-channel reservations and operational readiness holds.
-- These rows live only in the fleet availability calendar; they do not create
-- bookings, invoices, payments, receipts, or finance ledger entries.
ALTER TABLE fleet_unit_blocks DROP CONSTRAINT IF EXISTS fleet_unit_blocks_reason_check;
ALTER TABLE fleet_unit_blocks
  ADD CONSTRAINT fleet_unit_blocks_reason_check
  CHECK (reason IN (
    'maintenance',
    'personal_use',
    'operational_block',
    'external_booking',
    'driver_unavailable',
    'other'
  ));

COMMENT ON TABLE fleet_unit_blocks IS
  'Non-financial operational calendar holds. Rows block a physical fleet unit but never create a booking or finance transaction.';
COMMENT ON COLUMN fleet_unit_blocks.reason IS
  'maintenance, personal_use, operational_block, external_booking, driver_unavailable, or other; all are non-financial availability holds.';
