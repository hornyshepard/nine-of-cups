-- Nine of Cups waitlist (Cloudflare D1). No IP addresses, no names.
CREATE TABLE IF NOT EXISTS waitlist (
  email      TEXT PRIMARY KEY,           -- lower-cased
  arm        TEXT NOT NULL DEFAULT 'none', -- the ad link letter (?a=A / ?a=B), 'none' when direct
  consent    TEXT NOT NULL,              -- the exact text of the box they ticked
  created_at TEXT NOT NULL               -- ISO time, UTC
);
-- Plain totals per day (Europe/Amsterdam) and arm: view, draw, join.
CREATE TABLE IF NOT EXISTS counts (
  day  TEXT NOT NULL,
  arm  TEXT NOT NULL,
  kind TEXT NOT NULL,
  n    INTEGER NOT NULL DEFAULT 0,
  PRIMARY KEY (day, arm, kind)
);
