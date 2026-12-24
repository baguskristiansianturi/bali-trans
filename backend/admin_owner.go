package main

import (
    "context"

    "github.com/jackc/pgx/v5/pgxpool"
    "golang.org/x/crypto/bcrypt"
)

// ensureInitialOwner creates the Owner account once. An explicitly enabled,
// database-recorded one-time reset can replace the bootstrap password safely.
func ensureInitialOwner(ctx context.Context, db *pgxpool.Pool, password string, forceReset bool) error {
    hash, err := bcrypt.GenerateFromPassword([]byte(password), bcrypt.DefaultCost)
    if err != nil {
        return err
    }

    tx, err := db.Begin(ctx)
    if err != nil {
        return err
    }
    defer tx.Rollback(ctx)

    if _, err = tx.Exec(ctx, `
CREATE TABLE IF NOT EXISTS owner_bootstrap_state (
    state_key TEXT PRIMARY KEY,
    completed_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
)`); err != nil {
        return err
    }

    if _, err = tx.Exec(ctx, `
INSERT INTO admin_users(username, password_hash, role)
VALUES('owner', $1, 'owner')
ON CONFLICT(username) DO UPDATE SET role='owner'`, string(hash)); err != nil {
        return err
    }

    if forceReset {
        tag, err := tx.Exec(ctx, `
INSERT INTO owner_bootstrap_state(state_key)
VALUES('owner-password-reset-v1')
ON CONFLICT(state_key) DO NOTHING`)
        if err != nil {
            return err
        }
        if tag.RowsAffected() == 1 {
            if _, err = tx.Exec(ctx, `
UPDATE admin_users
SET password_hash=$1, role='owner', active=true, updated_at=NOW()
WHERE username='owner'`, string(hash)); err != nil {
                return err
            }
            if _, err = tx.Exec(ctx, `
DELETE FROM admin_sessions
WHERE user_id=(SELECT id FROM admin_users WHERE username='owner')`); err != nil {
                return err
            }
            if _, err = tx.Exec(ctx, "DELETE FROM auth_login_attempts"); err != nil {
                return err
            }
        }
    }

    return tx.Commit(ctx)
}
