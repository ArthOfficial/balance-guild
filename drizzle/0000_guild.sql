CREATE TABLE IF NOT EXISTS users (
  id TEXT PRIMARY KEY,
  username TEXT NOT NULL COLLATE NOCASE UNIQUE,
  password TEXT,
  role TEXT NOT NULL DEFAULT 'member',
  created INTEGER NOT NULL
);
--> statement-breakpoint
CREATE TABLE IF NOT EXISTS sessions (
  token TEXT PRIMARY KEY,
  user_id TEXT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  expires INTEGER NOT NULL
);
--> statement-breakpoint
CREATE TABLE IF NOT EXISTS topics (
  id TEXT PRIMARY KEY,
  category TEXT NOT NULL,
  author TEXT NOT NULL REFERENCES users(id),
  title TEXT NOT NULL,
  body TEXT NOT NULL,
  state TEXT NOT NULL DEFAULT 'open',
  created INTEGER NOT NULL
);
--> statement-breakpoint
CREATE TABLE IF NOT EXISTS replies (
  id TEXT PRIMARY KEY,
  topic_id TEXT NOT NULL REFERENCES topics(id) ON DELETE CASCADE,
  author TEXT NOT NULL REFERENCES users(id),
  body TEXT NOT NULL,
  created INTEGER NOT NULL
);
--> statement-breakpoint
CREATE TABLE IF NOT EXISTS polls (
  id TEXT PRIMARY KEY,
  question TEXT NOT NULL,
  options TEXT NOT NULL,
  closed INTEGER NOT NULL DEFAULT 0,
  created INTEGER NOT NULL
);
--> statement-breakpoint
CREATE TABLE IF NOT EXISTS ballots (
  poll_id TEXT NOT NULL REFERENCES polls(id) ON DELETE CASCADE,
  user_id TEXT NOT NULL REFERENCES users(id),
  choice INTEGER NOT NULL,
  PRIMARY KEY (poll_id, user_id)
);
--> statement-breakpoint
CREATE TABLE IF NOT EXISTS service_status (
  id INTEGER PRIMARY KEY CHECK (id = 1),
  state TEXT NOT NULL,
  note TEXT NOT NULL,
  updated INTEGER NOT NULL
);
--> statement-breakpoint
CREATE TABLE IF NOT EXISTS audit (
  id TEXT PRIMARY KEY,
  actor TEXT NOT NULL REFERENCES users(id),
  message TEXT NOT NULL,
  created INTEGER NOT NULL
);
--> statement-breakpoint
CREATE TABLE IF NOT EXISTS auth_limits (
  key TEXT PRIMARY KEY,
  hits INTEGER NOT NULL,
  reset INTEGER NOT NULL
);
--> statement-breakpoint
CREATE INDEX IF NOT EXISTS replies_by_topic ON replies(topic_id, created);
--> statement-breakpoint
CREATE INDEX IF NOT EXISTS topics_by_created ON topics(created DESC);
--> statement-breakpoint
CREATE INDEX IF NOT EXISTS audit_by_created ON audit(created DESC);
--> statement-breakpoint
CREATE INDEX IF NOT EXISTS sessions_by_expiry ON sessions(expires);
--> statement-breakpoint
CREATE INDEX IF NOT EXISTS auth_limits_by_reset ON auth_limits(reset);
--> statement-breakpoint
CREATE UNIQUE INDEX IF NOT EXISTS single_owner ON users(role) WHERE role = 'owner';
