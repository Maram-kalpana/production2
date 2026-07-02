-- Payment category for rent vs advance vs other (idempotent via runMigrations)

ALTER TABLE monthly_payment_splits
  ADD COLUMN IF NOT EXISTS payment_category ENUM('RENT', 'ADVANCE', 'PARTIAL_RENT', 'SECURITY', 'OTHER') NOT NULL DEFAULT 'RENT';

ALTER TABLE booking_payments
  ADD COLUMN IF NOT EXISTS payment_category ENUM('RENT', 'ADVANCE', 'PARTIAL_RENT', 'SECURITY', 'OTHER') NOT NULL DEFAULT 'RENT';
