CREATE TABLE IF NOT EXISTS admin_ai_conversations (
    id TEXT PRIMARY KEY,
    owner_user_id UUID NOT NULL REFERENCES admin_users(id) ON DELETE CASCADE,
    title TEXT NOT NULL DEFAULT 'Sesi AI Developer',
    previous_response_id TEXT,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);
CREATE INDEX IF NOT EXISTS admin_ai_conversations_owner_updated
    ON admin_ai_conversations(owner_user_id, updated_at DESC);

CREATE TABLE IF NOT EXISTS admin_ai_audit (
    id BIGSERIAL PRIMARY KEY,
    owner_user_id UUID NOT NULL REFERENCES admin_users(id) ON DELETE CASCADE,
    action TEXT NOT NULL,
    resource TEXT NOT NULL,
    outcome TEXT NOT NULL,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);
CREATE INDEX IF NOT EXISTS admin_ai_audit_owner_created
    ON admin_ai_audit(owner_user_id, created_at DESC);
