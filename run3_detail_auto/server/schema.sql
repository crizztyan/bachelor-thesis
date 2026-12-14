-- Relationales Schema des JavaScript-Selbstlernkurses (SQLite, Standard-SQL-nah gehalten,
-- so dass eine Portierung nach PostgreSQL nur kleine Anpassungen braucht).
--
-- Bereich 1: Lerninhalte (werden aus server/content/ eingespielt)
-- Bereich 2: Lernfortschritt (je anonymer Lernender, wird zur Laufzeit geschrieben)
-- Bereich 3: Demo-Daten fuer die fetch()-Lektion

PRAGMA foreign_keys = ON;

-- ---------------------------------------------------------------- Inhalte

CREATE TABLE modules (
  id          INTEGER PRIMARY KEY,
  slug        TEXT    NOT NULL UNIQUE,
  position    INTEGER NOT NULL UNIQUE,            -- 0 = Einfuehrung, 1..15 = MDN 6.1 .. 6.15
  title       TEXT    NOT NULL,
  summary     TEXT    NOT NULL,
  minutes     INTEGER NOT NULL DEFAULT 20 CHECK (minutes > 0),
  mdn_url     TEXT
);

CREATE TABLE module_goals (                       -- Lernziele einer Einheit
  id          INTEGER PRIMARY KEY,
  module_id   INTEGER NOT NULL REFERENCES modules(id) ON DELETE CASCADE,
  position    INTEGER NOT NULL,
  text        TEXT    NOT NULL,
  UNIQUE (module_id, position)
);

CREATE TABLE sections (                           -- Lektionsabschnitte (Markdown-Dialekt)
  id          INTEGER PRIMARY KEY,
  module_id   INTEGER NOT NULL REFERENCES modules(id) ON DELETE CASCADE,
  position    INTEGER NOT NULL,
  title       TEXT    NOT NULL,
  body_md     TEXT    NOT NULL,
  UNIQUE (module_id, position)
);

CREATE TABLE questions (
  id            INTEGER PRIMARY KEY,
  module_id     INTEGER NOT NULL REFERENCES modules(id) ON DELETE CASCADE,
  position      INTEGER NOT NULL,
  key           TEXT    NOT NULL UNIQUE,          -- stabiler Schluessel, z. B. "variablen-q3"
  type          TEXT    NOT NULL CHECK (type IN ('single', 'multiple', 'open', 'code')),
  prompt        TEXT    NOT NULL,
  explanation   TEXT    NOT NULL,
  solution      TEXT,                             -- Musterantwort (open) bzw. Musterloesung (code)
  code_starter  TEXT,                             -- nur type = 'code'
  html_fixture  TEXT,                             -- optional: HTML-Ausgangslage fuer DOM-Aufgaben
  UNIQUE (module_id, position)
);

CREATE TABLE answer_options (                     -- Antwortoptionen fuer single / multiple
  id          INTEGER PRIMARY KEY,
  question_id INTEGER NOT NULL REFERENCES questions(id) ON DELETE CASCADE,
  position    INTEGER NOT NULL,
  text        TEXT    NOT NULL,
  is_correct  INTEGER NOT NULL DEFAULT 0 CHECK (is_correct IN (0, 1)),
  UNIQUE (question_id, position)
);

CREATE TABLE accepted_answers (                   -- akzeptierte Antworten fuer offene Fragen
  id          INTEGER PRIMARY KEY,
  question_id INTEGER NOT NULL REFERENCES questions(id) ON DELETE CASCADE,
  answer      TEXT    NOT NULL,
  is_regex    INTEGER NOT NULL DEFAULT 0 CHECK (is_regex IN (0, 1))
);

CREATE TABLE code_tests (                         -- Tests fuer Programmieraufgaben
  id          INTEGER PRIMARY KEY,
  question_id INTEGER NOT NULL REFERENCES questions(id) ON DELETE CASCADE,
  position    INTEGER NOT NULL,
  description TEXT    NOT NULL,
  test_code   TEXT    NOT NULL,                   -- Funktionsrumpf, gibt true zurueck wenn bestanden
  UNIQUE (question_id, position)
);

CREATE INDEX idx_questions_module ON questions(module_id);
CREATE INDEX idx_options_question ON answer_options(question_id);

-- ------------------------------------------------------------- Fortschritt

CREATE TABLE learners (                           -- anonym: zufaellige ID aus dem Browser
  id            TEXT PRIMARY KEY,
  created_at    TEXT NOT NULL DEFAULT (datetime('now')),
  last_seen_at  TEXT NOT NULL DEFAULT (datetime('now'))
);

CREATE TABLE section_progress (                   -- gelesene Lektionsabschnitte
  learner_id    TEXT    NOT NULL REFERENCES learners(id) ON DELETE CASCADE,
  section_id    INTEGER NOT NULL REFERENCES sections(id) ON DELETE CASCADE,
  completed_at  TEXT    NOT NULL DEFAULT (datetime('now')),
  PRIMARY KEY (learner_id, section_id)
);

CREATE TABLE attempts (                           -- ein Quiz- oder Uebungsdurchlauf
  id             INTEGER PRIMARY KEY,
  learner_id     TEXT    NOT NULL REFERENCES learners(id) ON DELETE CASCADE,
  module_id      INTEGER NOT NULL REFERENCES modules(id) ON DELETE CASCADE,
  mode           TEXT    NOT NULL CHECK (mode IN ('quiz', 'practice')),
  started_at     TEXT    NOT NULL DEFAULT (datetime('now')),
  finished_at    TEXT,
  total_count    INTEGER NOT NULL DEFAULT 0,
  correct_count  INTEGER,
  score_percent  INTEGER,
  passed         INTEGER CHECK (passed IN (0, 1))  -- nur bei mode = 'quiz'
);

CREATE TABLE attempt_questions (                  -- welche Fragen gehoeren zum Durchlauf
  attempt_id   INTEGER NOT NULL REFERENCES attempts(id) ON DELETE CASCADE,
  question_id  INTEGER NOT NULL REFERENCES questions(id) ON DELETE CASCADE,
  position     INTEGER NOT NULL,
  PRIMARY KEY (attempt_id, question_id)
);

CREATE TABLE attempt_answers (
  attempt_id   INTEGER NOT NULL REFERENCES attempts(id) ON DELETE CASCADE,
  question_id  INTEGER NOT NULL REFERENCES questions(id) ON DELETE CASCADE,
  answer_json  TEXT    NOT NULL,
  is_correct   INTEGER NOT NULL CHECK (is_correct IN (0, 1)),
  answered_at  TEXT    NOT NULL DEFAULT (datetime('now')),
  PRIMARY KEY (attempt_id, question_id)
);

CREATE INDEX idx_attempts_learner_module ON attempts(learner_id, module_id);

-- Letztes Ergebnis je Lernendem und Frage (aus abgeschlossenen Durchlaeufen).
-- Grundlage fuer "falsch beantwortete Fragen ueben".
CREATE VIEW v_latest_answers AS
SELECT a.learner_id, aa.question_id, aa.is_correct, aa.attempt_id
FROM attempt_answers aa
JOIN attempts a ON a.id = aa.attempt_id AND a.finished_at IS NOT NULL
WHERE aa.attempt_id = (
  SELECT MAX(aa2.attempt_id)
  FROM attempt_answers aa2
  JOIN attempts a2 ON a2.id = aa2.attempt_id AND a2.finished_at IS NOT NULL
  WHERE a2.learner_id = a.learner_id AND aa2.question_id = aa.question_id
);

-- ---------------------------------------------------------------- Demodaten

CREATE TABLE demo_todos (
  id     INTEGER PRIMARY KEY,
  title  TEXT    NOT NULL,
  done   INTEGER NOT NULL DEFAULT 0 CHECK (done IN (0, 1)),
  user_id INTEGER NOT NULL
);

CREATE TABLE demo_users (
  id     INTEGER PRIMARY KEY,
  name   TEXT NOT NULL,
  city   TEXT NOT NULL,
  email  TEXT NOT NULL
);
