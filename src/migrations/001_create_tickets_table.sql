CREATE EXTENSION IF NOT EXISTS "pgcrypto";

CREATE TABLE tickets (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  title TEXT NOT NULL,
  description TEXT,
  created_at TIMESTAMPTZ DEFAULT now(),
  event_date DATE,
  base_price NUMERIC(10,2),
  adjusted_price NUMERIC(10,2),
  weather_info JSONB,
  meta JSONB
);
