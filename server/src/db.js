import { DatabaseSync } from 'node:sqlite';
import { createHash } from 'node:crypto';

// Login tokens are stored as a SHA-256 hash (audit 25 Nov 2026): a copy of the database
// does not let anyone sign in. The app keeps the token itself.
export const hashToken = (token) => createHash('sha256').update(token).digest('hex');

const SCHEMA = `
CREATE TABLE IF NOT EXISTS users (
  id TEXT PRIMARY KEY,
  token TEXT NOT NULL UNIQUE,
  name TEXT NOT NULL,
  created_at INTEGER NOT NULL,
  joined_day TEXT NOT NULL
);
CREATE TABLE IF NOT EXISTS draws (
  id TEXT PRIMARY KEY,
  user_id TEXT NOT NULL,
  brand TEXT NOT NULL,
  situation TEXT NOT NULL,
  topic TEXT,
  demo INTEGER NOT NULL DEFAULT 0,
  created_at INTEGER NOT NULL,
  expires_at INTEGER NOT NULL,
  used INTEGER NOT NULL DEFAULT 0
);
CREATE TABLE IF NOT EXISTS readings (
  id TEXT PRIMARY KEY,
  user_id TEXT NOT NULL,
  brand TEXT NOT NULL,
  draw_id TEXT NOT NULL,
  day TEXT NOT NULL,
  local_hour INTEGER NOT NULL,
  created_at INTEGER NOT NULL,
  demo INTEGER NOT NULL DEFAULT 0,
  situation TEXT NOT NULL,
  topic TEXT,
  cards TEXT NOT NULL,
  fields TEXT NOT NULL DEFAULT '{}',
  status TEXT NOT NULL DEFAULT 'streaming',
  do_accepted INTEGER NOT NULL DEFAULT 0,
  do_accepted_at INTEGER,
  mood TEXT,
  landed INTEGER,
  checked_in_at INTEGER
);
CREATE INDEX IF NOT EXISTS readings_user ON readings (user_id, brand, day);
CREATE TABLE IF NOT EXISTS reading_events (
  reading_id TEXT NOT NULL,
  seq INTEGER NOT NULL,
  event TEXT NOT NULL,
  data TEXT NOT NULL,
  PRIMARY KEY (reading_id, seq)
);
CREATE TABLE IF NOT EXISTS titles (
  user_id TEXT NOT NULL,
  brand TEXT NOT NULL,
  title_id TEXT NOT NULL,
  earned_at INTEGER NOT NULL,
  PRIMARY KEY (user_id, brand, title_id)
);
CREATE TABLE IF NOT EXISTS user_prompts (
  id TEXT PRIMARY KEY,
  user_id TEXT NOT NULL,
  brand TEXT NOT NULL,
  type TEXT NOT NULL,
  data TEXT NOT NULL DEFAULT '{}',
  shown_at INTEGER NOT NULL,
  shown_day TEXT NOT NULL,
  answer TEXT,
  answered_at INTEGER
);
CREATE INDEX IF NOT EXISTS user_prompts_user ON user_prompts (user_id, brand, type);
CREATE TABLE IF NOT EXISTS devices (
  user_id TEXT NOT NULL,
  platform TEXT NOT NULL,
  token TEXT NOT NULL,
  created_at INTEGER NOT NULL,
  PRIMARY KEY (user_id, token)
);
CREATE TABLE IF NOT EXISTS notifications (
  id TEXT PRIMARY KEY,
  user_id TEXT NOT NULL,
  brand TEXT NOT NULL,
  kind TEXT NOT NULL,
  day TEXT NOT NULL,
  body TEXT NOT NULL,
  sent_at INTEGER NOT NULL,
  opened_at INTEGER
);
CREATE INDEX IF NOT EXISTS notifications_user ON notifications (user_id, brand, sent_at);
CREATE TABLE IF NOT EXISTS events (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  user_id TEXT NOT NULL,
  brand TEXT NOT NULL,
  type TEXT NOT NULL,
  payload TEXT NOT NULL,
  created_at INTEGER NOT NULL
);
-- Store events already applied, so a repeated delivery changes nothing (audit 25 Nov 2026).
CREATE TABLE IF NOT EXISTS billing_events (
  id TEXT PRIMARY KEY,
  user_id TEXT NOT NULL,
  received_at INTEGER NOT NULL
);
`;

// Columns added after v1. Adding them to an older file is safe to repeat.
const ADDED = [
  ['users', 'birth_date', 'TEXT'],
  ['users', 'areas', "TEXT NOT NULL DEFAULT '[]'"],
  ['users', 'tone', "TEXT NOT NULL DEFAULT 'gentle'"],
  ['users', 'reversals', 'INTEGER NOT NULL DEFAULT 1'],
  ['users', 'onboarded_at', 'INTEGER'],
  ['draws', 'mode', 'TEXT'],
  ['draws', 'spread', 'TEXT'],
  ['draws', 'areas', "TEXT NOT NULL DEFAULT '[]'"],
  ['draws', 'period', 'TEXT'],
  ['readings', 'mode', 'TEXT'],
  ['readings', 'spread', 'TEXT'],
  ['readings', 'areas', "TEXT NOT NULL DEFAULT '[]'"],
  ['readings', 'period', 'TEXT'],
  ['readings', 'profile', 'TEXT'],
  ['readings', 'parent_id', 'TEXT'],
  ['readings', 'neutral', 'TEXT'],
  // v3 (17 Nov 2026): cost per reading, Plus, notifications.
  ['readings', 'model', 'TEXT'],
  ['readings', 'input_tokens', 'INTEGER'],
  ['readings', 'output_tokens', 'INTEGER'],
  ['readings', 'cache_read_tokens', 'INTEGER'],
  ['users', 'tz', 'TEXT'],
  ['users', 'plus_until', 'INTEGER'],
  ['users', 'plus_trial', 'INTEGER NOT NULL DEFAULT 0'],
  ['users', 'plus_product', 'TEXT'],
  ['users', 'plus_renews', 'INTEGER NOT NULL DEFAULT 0'],
  ['users', 'notif_daily', 'TEXT'],
  ['users', 'notif_deep', 'INTEGER NOT NULL DEFAULT 1'],
  ['users', 'notif_planner', 'INTEGER NOT NULL DEFAULT 1'],
  ['users', 'notif_monthly', 'INTEGER NOT NULL DEFAULT 1'],
  ['users', 'notif_quiet', "TEXT NOT NULL DEFAULT '21:00-08:00'"],
  ['users', 'notif_paused', 'INTEGER NOT NULL DEFAULT 0'],
  // App Store review of 18 Nov 2026: price offers by push only after a yes (4.5.4),
  // and when the person agreed that an AI writes the readings (5.1.2).
  ['users', 'notif_offers', 'INTEGER NOT NULL DEFAULT 0'],
  ['users', 'ai_consent_at', 'INTEGER'],
  ['users', 'ai_declined', 'INTEGER NOT NULL DEFAULT 0'],
  // Audit of 17 Nov 2026: the time zone changes at most once a day.
  ['users', 'tz_set_at', 'INTEGER'],
  // Audit of 25 Nov 2026: when the last store event that changed the plan was made, so an older one arriving late is ignored.
  ['users', 'plus_event_at', 'INTEGER'],
];

export function openDb(path = ':memory:') {
  const db = new DatabaseSync(path);
  db.exec('PRAGMA journal_mode = WAL;');
  db.exec(SCHEMA);
  for (const [table, column, type] of ADDED) {
    const has = db.prepare(`PRAGMA table_info(${table})`).all().some((c) => c.name === column);
    if (!has) db.exec(`ALTER TABLE ${table} ADD COLUMN ${column} ${type}`);
  }
  // Tokens from before the hash are 32 characters; a hash is 64. Hash the old ones once.
  const update = db.prepare('UPDATE users SET token = ? WHERE id = ?');
  for (const { id, token } of db.prepare('SELECT id, token FROM users WHERE length(token) <> 64').all()) update.run(hashToken(token), id);
  return db;
}
