CREATE TABLE IF NOT EXISTS auth_login_attempts (
    bucket_key BYTEA PRIMARY KEY CHECK (octet_length(bucket_key) = 32),
    attempts INTEGER NOT NULL DEFAULT 0 CHECK (attempts >= 0),
    window_started_at TIMESTAMPTZ NOT NULL,
    blocked_until TIMESTAMPTZ,
    updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS auth_login_attempts_updated_at_idx
    ON auth_login_attempts(updated_at);
