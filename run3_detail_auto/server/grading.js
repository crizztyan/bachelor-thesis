// Auswertung einzelner Antworten. Reine Funktionen ohne Datenbankzugriff.

export function normalizeText(value) {
  return String(value ?? '')
    .normalize('NFC')
    .replace(/[\u2018\u2019\u201A\u2032]/g, "'")
    .replace(/[\u201C\u201D\u201E\u2033]/g, '"')
    .replace(/\s+/g, ' ')
    .trim()
    .replace(/;+$/, '')
    .toLowerCase();
}

/**
 * @param {{type: string, options?: Array, accepted?: Array, tests?: Array}} question
 *   Frage inkl. Loesungsdaten (options[].is_correct, accepted[].answer/is_regex)
 * @param {unknown} answer  Antwort des Lernenden (Format haengt vom Fragetyp ab)
 * @returns {boolean}
 */
export function gradeAnswer(question, answer) {
  switch (question.type) {
    case 'single': {
      const chosen = Number(answer);
      return question.options.some((o) => o.id === chosen && o.is_correct === 1);
    }
    case 'multiple': {
      if (!Array.isArray(answer)) return false;
      const chosen = new Set(answer.map(Number));
      const correct = question.options.filter((o) => o.is_correct === 1).map((o) => o.id);
      return chosen.size === correct.length && correct.every((id) => chosen.has(id));
    }
    case 'open': {
      if (typeof answer !== 'string' || answer.length > 500) return false;
      const given = normalizeText(answer);
      if (!given) return false;
      return question.accepted.some((a) => {
        if (a.is_regex === 1) {
          try { return new RegExp(a.answer, 'i').test(answer.trim()); } catch { return false; }
        }
        return normalizeText(a.answer) === given;
      });
    }
    case 'code': {
      // Der Code wird aus Sicherheitsgruenden im Browser (Web Worker / Sandbox-iframe) ausgefuehrt;
      // der Server erhaelt das Ergebnis je Test und prueft es auf Vollstaendigkeit.
      if (!answer || typeof answer !== 'object') return false;
      const { code, results } = answer;
      if (typeof code !== 'string' || !code.trim() || code.length > 20000) return false;
      if (!Array.isArray(results) || results.length !== question.tests.length) return false;
      return results.every((r) => r === true);
    }
    default:
      return false;
  }
}

// Bestanden = mindestens `passPercent` Prozent richtig (ohne Rundung gerechnet).
export function isPassed(correct, total, passPercent) {
  return total > 0 && correct * 100 >= passPercent * total;
}

export function percent(correct, total) {
  return total > 0 ? Math.round((correct * 100) / total) : 0;
}
