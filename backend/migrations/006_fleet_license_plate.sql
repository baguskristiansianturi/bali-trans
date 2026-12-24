ALTER TABLE fleet_units ADD COLUMN IF NOT EXISTS license_plate TEXT;
CREATE UNIQUE INDEX IF NOT EXISTS fleet_units_license_plate_uidx ON fleet_units(upper(regexp_replace(license_plate, '[^A-Za-z0-9]', '', 'g'))) WHERE license_plate IS NOT NULL AND btrim(license_plate) <> '';
