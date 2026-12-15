'use strict';

module.exports = `
PRAGMA foreign_keys = ON;

CREATE TABLE IF NOT EXISTS modules (
  id            INTEGER PRIMARY KEY,
  slug          TEXT    NOT NULL UNIQUE,
  position      INTEGER NOT NULL UNIQUE,
  title         TEXT    NOT NULL,
  summary       TEXT    NOT NULL,
  mdn_url       TEXT,
  content_hash  TEXT
);

CREATE TABLE IF NOT EXISTS sections (
  id         INTEGER PRIMARY KEY,
  module_id  INTEGER NOT NULL REFERENCES modules(id) ON DELETE CASCADE,
  position   INTEGER NOT NULL,
  title      TEXT    NOT NULL,
  UNIQUE (module_id, position)
);

CREATE TABLE IF NOT EXISTS content_blocks (
  id          INTEGER PRIMARY KEY,
  section_id  INTEGER NOT NULL REFERENCES sections(id) ON DELETE CASCADE,
  position    INTEGER NOT NULL,
  type        TEXT    NOT NULL CHECK (type IN
              ('text','heading','list','olist','code','example','demo','note','tip','warning','table')),
  lang        TEXT,
  body        TEXT    NOT NULL,
  UNIQUE (section_id, position)
);

CREATE TABLE IF NOT EXISTS questions (
  id               INTEGER PRIMARY KEY,
  module_id        INTEGER NOT NULL REFERENCES modules(id) ON DELETE CASCADE,
  position         INTEGER NOT NULL,
  type             TEXT    NOT NULL CHECK (type IN ('single','multiple','open','code')),
  prompt           TEXT    NOT NULL,
  hint             TEXT,
  explanation      TEXT    NOT NULL,
  sample_solution  TEXT,
  UNIQUE (module_id, position)
);

CREATE TABLE IF NOT EXISTS answer_options (
  id           INTEGER PRIMARY KEY,
  question_id  INTEGER NOT NULL REFERENCES questions(id) ON DELETE CASCADE,
  position     INTEGER NOT NULL,
  text         TEXT    NOT NULL,
  is_correct   INTEGER NOT NULL DEFAULT 0 CHECK (is_correct IN (0,1)),
  UNIQUE (question_id, position)
);

CREATE TABLE IF NOT EXISTS accepted_answers (
  id           INTEGER PRIMARY KEY,
  question_id  INTEGER NOT NULL REFERENCES questions(id) ON DELETE CASCADE,
  match_type   TEXT    NOT NULL CHECK (match_type IN ('exact','regex')),
  value        TEXT    NOT NULL
);

CREATE TABLE IF NOT EXISTS code_exercises (
  question_id    INTEGER PRIMARY KEY REFERENCES questions(id) ON DELETE CASCADE,
  environment    TEXT NOT NULL DEFAULT 'js' CHECK (environment IN ('js','dom')),
  setup_html     TEXT,
  starter_code   TEXT NOT NULL,
  solution_code  TEXT NOT NULL
);

CREATE TABLE IF NOT EXISTS code_tests (
  id           INTEGER PRIMARY KEY,
  question_id  INTEGER NOT NULL REFERENCES code_exercises(question_id) ON DELETE CASCADE,
  position     INTEGER NOT NULL,
  description  TEXT    NOT NULL,
  call_expr    TEXT    NOT NULL,
  expected     TEXT    NOT NULL,
  UNIQUE (question_id, position)
);

CREATE TABLE IF NOT EXISTS users (
  id          TEXT PRIMARY KEY,
  created_at  TEXT NOT NULL DEFAULT (datetime('now')),
  last_seen   TEXT NOT NULL DEFAULT (datetime('now'))
);

CREATE TABLE IF NOT EXISTS section_progress (
  user_id       TEXT    NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  section_id    INTEGER NOT NULL REFERENCES sections(id) ON DELETE CASCADE,
  completed_at  TEXT    NOT NULL DEFAULT (datetime('now')),
  PRIMARY KEY (user_id, section_id)
);

CREATE TABLE IF NOT EXISTS attempts (
  id             INTEGER PRIMARY KEY,
  user_id        TEXT    NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  module_id      INTEGER NOT NULL REFERENCES modules(id) ON DELETE CASCADE,
  started_at     TEXT    NOT NULL DEFAULT (datetime('now')),
  finished_at    TEXT,
  question_ids   TEXT    NOT NULL,
  correct_count  INTEGER,
  total          INTEGER,
  score_percent  REAL,
  passed         INTEGER CHECK (passed IN (0,1))
);

CREATE TABLE IF NOT EXISTS attempt_answers (
  attempt_id   INTEGER NOT NULL REFERENCES attempts(id) ON DELETE CASCADE,
  question_id  INTEGER NOT NULL REFERENCES questions(id) ON DELETE CASCADE,
  response     TEXT,
  is_correct   INTEGER NOT NULL CHECK (is_correct IN (0,1)),
  PRIMARY KEY (attempt_id, question_id)
);

CREATE TABLE IF NOT EXISTS question_results (
  user_id       TEXT    NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  question_id   INTEGER NOT NULL REFERENCES questions(id) ON DELETE CASCADE,
  last_correct  INTEGER NOT NULL CHECK (last_correct IN (0,1)),
  times_correct INTEGER NOT NULL DEFAULT 0,
  times_wrong   INTEGER NOT NULL DEFAULT 0,
  updated_at    TEXT    NOT NULL DEFAULT (datetime('now')),
  PRIMARY KEY (user_id, question_id)
);

CREATE INDEX IF NOT EXISTS idx_attempts_user_module ON attempts(user_id, module_id);
CREATE INDEX IF NOT EXISTS idx_questions_module ON questions(module_id);
CREATE INDEX IF NOT EXISTS idx_sections_module ON sections(module_id);
`;
