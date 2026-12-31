-- 033: the initial Bali Trans operational inventory tracks one physical unit
-- per vehicle model. Retired units may be replaced; other statuses reserve
-- that model's single operational unit slot.
CREATE UNIQUE INDEX IF NOT EXISTS fleet_units_one_nonretired_unit_per_model
  ON fleet_units(vehicle_model_id)
  WHERE operational_status <> 'retired';
