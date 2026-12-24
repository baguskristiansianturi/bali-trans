package main

import (
    "context"

    "github.com/jackc/pgx/v5/pgxpool"
    "golang.org/x/crypto/bcrypt"
)

// ensureInitialOwner creates the single initial Owner account exactly once.
// The configured ADMIN_PASSWORD is only a bootstrap secret; it never overwrites
// a password changed later through the authenticated account settings screen.
func ensureInitialOwner(ctx context.Context, db *pgxpool.Pool, password string) error {
    hash, err := bcrypt.GenerateFromPassword([]byte(password), bcrypt.DefaultCost)
    if err != nil {
        return err
    }
    _, err = db.Exec(ctx, `
INSERT INTO admin_users(username, password_hash, role)
VALUES('owner', $1, 'owner')
ON CONFLICT(username) DO UPDATE SET role='owner'`, string(hash))
    return err
}
