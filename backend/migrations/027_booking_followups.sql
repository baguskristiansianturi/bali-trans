-- Manual booking follow-up log and reminders. No outbound messages are sent automatically.
CREATE TABLE IF NOT EXISTS booking_followups (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    booking_id UUID NOT NULL REFERENCES bookings(id) ON DELETE RESTRICT,
    channel TEXT NOT NULL DEFAULT 'whatsapp' CHECK (channel IN ('whatsapp','phone','email','other')),
    direction TEXT NOT NULL DEFAULT 'outbound' CHECK (direction IN ('outbound','inbound')),
    note TEXT NOT NULL CHECK (length(note) BETWEEN 1 AND 4000),
    due_at TIMESTAMPTZ,
    status TEXT NOT NULL DEFAULT 'open' CHECK (status IN ('open','completed','cancelled')),
    completed_at TIMESTAMPTZ,
    created_by UUID REFERENCES admin_users(id) ON DELETE SET NULL,
    updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    CHECK ((status='completed' AND completed_at IS NOT NULL) OR (status<>'completed' AND completed_at IS NULL))
);
CREATE INDEX IF NOT EXISTS booking_followups_booking_created_idx ON booking_followups(booking_id,created_at DESC);
CREATE INDEX IF NOT EXISTS booking_followups_due_idx ON booking_followups(due_at) WHERE status='open' AND due_at IS NOT NULL;
