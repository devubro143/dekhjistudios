CREATE TABLE IF NOT EXISTS enquiries (
 id uuid PRIMARY KEY,
 name text NOT NULL,
 email text NOT NULL,
 project text NOT NULL,
 plan text NOT NULL,
 brief text NOT NULL,
 received timestamptz NOT NULL DEFAULT now()
);
