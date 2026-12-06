BEGIN;

CREATE TABLE IF NOT EXISTS veyrase.erip_receipts (
  order_id text PRIMARY KEY REFERENCES veyrase.orders(id) ON DELETE CASCADE,
  mime text NOT NULL CHECK (mime IN ('image/jpeg','image/png','application/pdf')),
  receipt bytea NOT NULL CHECK (octet_length(receipt) BETWEEN 1 AND 3145728)
);
REVOKE ALL ON veyrase.erip_receipts FROM PUBLIC;

COMMIT;
