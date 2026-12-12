PRAGMA foreign_keys = ON;

-- Kurs-Struktur: Modul -> Lektion -> Inhaltsblöcke / Fragen -> Antworten
CREATE TABLE IF NOT EXISTS modules (
  id          INTEGER PRIMARY KEY,
  slug        TEXT NOT NULL UNIQUE,
  title       TEXT NOT NULL,
  description TEXT NOT NULL,
  position    INTEGER NOT NULL
);

CREATE TABLE IF NOT EXISTS lessons (
  id         INTEGER PRIMARY KEY,
  module_id  INTEGER NOT NULL REFERENCES modules(id) ON DELETE CASCADE,
  slug       TEXT NOT NULL UNIQUE,
  title      TEXT NOT NULL,
  summary    TEXT NOT NULL,
  position   INTEGER NOT NULL
);

-- Lerninhalt einer Lektion; type: text | code | note | warning
CREATE TABLE IF NOT EXISTS lesson_blocks (
  id        INTEGER PRIMARY KEY,
  lesson_id INTEGER NOT NULL REFERENCES lessons(id) ON DELETE CASCADE,
  position  INTEGER NOT NULL,
  type      TEXT NOT NULL CHECK (type IN ('heading', 'text', 'code', 'note', 'warning')),
  content   TEXT NOT NULL
);

-- type: single (eine richtige Option) | multiple (mehrere richtige Optionen) | text (Freitext)
CREATE TABLE IF NOT EXISTS questions (
  id          INTEGER PRIMARY KEY,
  lesson_id   INTEGER NOT NULL REFERENCES lessons(id) ON DELETE CASCADE,
  position    INTEGER NOT NULL,
  type        TEXT NOT NULL CHECK (type IN ('single', 'multiple', 'text')),
  prompt      TEXT NOT NULL,
  code        TEXT,
  explanation TEXT NOT NULL
);

-- Bei single/multiple: Antwortoptionen (is_correct markiert die richtigen).
-- Bei text: akzeptierte Antworten (alle mit is_correct = 1).
CREATE TABLE IF NOT EXISTS answers (
  id          INTEGER PRIMARY KEY,
  question_id INTEGER NOT NULL REFERENCES questions(id) ON DELETE CASCADE,
  position    INTEGER NOT NULL,
  text        TEXT NOT NULL,
  is_correct  INTEGER NOT NULL DEFAULT 0 CHECK (is_correct IN (0, 1))
);

-- Lernfortschritt (ein lokaler Lernender)
CREATE TABLE IF NOT EXISTS attempts (
  id          INTEGER PRIMARY KEY,
  question_id INTEGER NOT NULL REFERENCES questions(id) ON DELETE CASCADE,
  given       TEXT NOT NULL,
  is_correct  INTEGER NOT NULL CHECK (is_correct IN (0, 1)),
  created_at  TEXT NOT NULL DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ', 'now'))
);

CREATE TABLE IF NOT EXISTS lesson_progress (
  lesson_id    INTEGER PRIMARY KEY REFERENCES lessons(id) ON DELETE CASCADE,
  completed_at TEXT NOT NULL DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ', 'now'))
);

CREATE INDEX IF NOT EXISTS idx_lessons_module   ON lessons(module_id, position);
CREATE INDEX IF NOT EXISTS idx_blocks_lesson    ON lesson_blocks(lesson_id, position);
CREATE INDEX IF NOT EXISTS idx_questions_lesson ON questions(lesson_id, position);
CREATE INDEX IF NOT EXISTS idx_answers_question ON answers(question_id, position);
CREATE INDEX IF NOT EXISTS idx_attempts_question ON attempts(question_id, id);
