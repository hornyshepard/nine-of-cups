import { DatabaseSync } from 'node:sqlite';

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
CREATE TABLE IF NOT EXISTS events (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  user_id TEXT NOT NULL,
  brand TEXT NOT NULL,
  type TEXT NOT NULL,
  payload TEXT NOT NULL,
  created_at INTEGER NOT NULL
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
];

export function openDb(path = ':memory:') {
  const db = new DatabaseSync(path);
  db.exec('PRAGMA journal_mode = WAL;');
  db.exec(SCHEMA);
  for (const [table, column, type] of ADDED) {
    const has = db.prepare(`PRAGMA table_info(${table})`).all().some((c) => c.name === column);
    if (!has) db.exec(`ALTER TABLE ${table} ADD COLUMN ${column} ${type}`);
  }
  return db;
}
