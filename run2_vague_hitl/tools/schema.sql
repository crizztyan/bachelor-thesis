-- Inhaltsdatenbank (schreibgeschützt zur Laufzeit): Kapitel, Lektionen, Fragen, Antworten, Übungen
PRAGMA foreign_keys = ON;

CREATE TABLE meta (
  key   TEXT PRIMARY KEY,
  value TEXT NOT NULL
);

CREATE TABLE chapters (
  id       INTEGER PRIMARY KEY,
  position INTEGER NOT NULL UNIQUE,
  code     TEXT    NOT NULL UNIQUE,      -- z. B. "6.1" (MDN-Curriculum)
  title    TEXT    NOT NULL,
  summary  TEXT    NOT NULL,
  outcomes TEXT    NOT NULL              -- Lernziele, JSON-Array
);

CREATE TABLE lessons (
  id         INTEGER PRIMARY KEY,
  chapter_id INTEGER NOT NULL REFERENCES chapters(id),
  position   INTEGER NOT NULL,
  title      TEXT    NOT NULL,
  body       TEXT    NOT NULL,           -- Markdown-Teilmenge
  UNIQUE (chapter_id, position)
);

CREATE TABLE questions (
  id          INTEGER PRIMARY KEY,
  chapter_id  INTEGER NOT NULL REFERENCES chapters(id),
  position    INTEGER NOT NULL,
  text        TEXT    NOT NULL,
  explanation TEXT    NOT NULL,
  UNIQUE (chapter_id, position)
);

CREATE TABLE answers (
  id          INTEGER PRIMARY KEY,
  question_id INTEGER NOT NULL REFERENCES questions(id),
  position    INTEGER NOT NULL,
  text        TEXT    NOT NULL,
  is_correct  INTEGER NOT NULL CHECK (is_correct IN (0, 1)),
  UNIQUE (question_id, position)
);

CREATE TABLE exercises (
  id           INTEGER PRIMARY KEY,
  chapter_id   INTEGER NOT NULL REFERENCES chapters(id),
  position     INTEGER NOT NULL,
  title        TEXT    NOT NULL,
  description  TEXT    NOT NULL,
  starter_code TEXT    NOT NULL,
  solution     TEXT    NOT NULL,
  html_fixture TEXT,                     -- optionales HTML für DOM-Übungen
  UNIQUE (chapter_id, position)
);

CREATE TABLE exercise_tests (
  id          INTEGER PRIMARY KEY,
  exercise_id INTEGER NOT NULL REFERENCES exercises(id),
  position    INTEGER NOT NULL,
  description TEXT    NOT NULL,
  expression  TEXT    NOT NULL,          -- JS-Ausdruck (darf await enthalten)
  expected    TEXT    NOT NULL,          -- erwarteter Wert als JSON
  UNIQUE (exercise_id, position)
);

CREATE INDEX idx_lessons_chapter   ON lessons(chapter_id);
CREATE INDEX idx_questions_chapter ON questions(chapter_id);
CREATE INDEX idx_answers_question  ON answers(question_id);
CREATE INDEX idx_exercises_chapter ON exercises(chapter_id);
CREATE INDEX idx_tests_exercise    ON exercise_tests(exercise_id);
