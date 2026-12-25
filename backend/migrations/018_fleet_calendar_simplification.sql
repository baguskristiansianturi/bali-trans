-- Vehicle UUID remains an internal database key; staff use vehicle type and optional plate.
ALTER TABLE fleet_units ALTER COLUMN unit_code DROP NOT NULL;
