CREATE TABLE IF NOT EXISTS admin_dashboard_preferences (
  admin_user_id UUID PRIMARY KEY REFERENCES admin_users(id) ON DELETE CASCADE,
  preferences JSONB NOT NULL DEFAULT '{"visible_kpis":["revenue","bookings","action","customers","receivables","leads"],"show_operations":true,"show_quick_links":true,"show_modules":true,"density":"comfortable"}'::jsonb,
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  CHECK (jsonb_typeof(preferences)='object')
);
