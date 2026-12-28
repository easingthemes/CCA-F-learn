import { findById } from '../data/exams';

// Progress keys of the mock exam.
export const CURRENT_KEY = 'mock:current';
export const HISTORY_KEY = 'mock:history';

const DRILL_SIZE = 15;
/** Domains below this percent count as weak. */
export const WEAK_BELOW = 80;

/** Stable name of a quiz question, e.g. `s1:3`. */
export function questionRef(section, question) {
  return `${section.id}:${question.id}`;
}

/** All quiz questions of an exam: [{ ref, section, question }]. */
export function getPool(exam) {
  return (exam.quizSections ?? []).flatMap((section) =>
    section.questions.map((question) => ({ ref: questionRef(section, question), section, question }))
  );
}

/** The pool entries for `refs`, in that order. Questions that no longer exist are left out. */
export function findQuestions(exam, refs) {
  const byRef = new Map(getPool(exam).map((entry) => [entry.ref, entry]));
  return refs.map((ref) => byRef.get(ref)).filter(Boolean);
}

export function hasMock(exam) {
  return getPool(exam).length >= exam.facts.items;
}

/** Not an official formula: no conversion from correct answers to the 100-1000 scale is published. */
export function estimateScore(correct, total) {
  return Math.round(100 + (total > 0 ? correct / total : 0) * 900);
}

export function percentCorrect({ correct, total }) {
  return total > 0 ? Math.round((correct / total) * 100) : 0;
}

export function formatDuration(ms) {
  const seconds = Math.max(0, Math.ceil(ms / 1000));
  const parts = [Math.floor(seconds / 3600), Math.floor(seconds / 60) % 60, seconds % 60];
  return parts.map((n) => String(n).padStart(2, '0')).join(':');
}

// ─── seen questions ─────────────────────────────────────────────────────────

export function seenKey(ref) {
  return `seen:${ref}`;
}

/** True if the user already met this question in the quiz, a drill or a finished mock. */
export function isSeen({ ref, section, question }, getStatus) {
  if (getStatus(seenKey(ref), false)) return true;
  // Sections finished before `seen:` keys were stored. New questions are added at the end.
  const best = getStatus(`quiz:${section.id}:best`, null);
  return best !== null && question.id <= best.total;
}

// ─── drawing questions ──────────────────────────────────────────────────────

function shuffle(list) {
  const result = [...list];
  for (let i = result.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [result[i], result[j]] = [result[j], result[i]];
  }
  return result;
}

/** Splits `count` by weight, but gives no group more than its size. The rest goes to the other groups. */
function allocate(groups, count) {
  const shares = groups.map(() => 0);
  let left = Math.min(count, groups.reduce((sum, g) => sum + g.size, 0));
  while (left > 0) {
    const open = groups.map((_, i) => i).filter((i) => shares[i] < groups[i].size);
    const weight = open.reduce((sum, i) => sum + groups[i].weight, 0);
    const exact = open.map((i) => ({ i, share: (left * groups[i].weight) / weight }));
    const before = left;
    for (const { i, share } of exact) {
      const extra = Math.min(Math.floor(share), groups[i].size - shares[i]);
      shares[i] += extra;
      left -= extra;
    }
    // Only fractions are left: one each, the largest fraction first.
    if (left === before) {
      exact.sort((a, b) => b.share - a.share);
      for (const { i } of exact.slice(0, left)) {
        shares[i] += 1;
        left -= 1;
      }
    }
  }
  return shares;
}

/** Random questions, the ones that the user has not seen first. */
function pick(entries, count, getStatus) {
  const mixed = shuffle(entries);
  const seen = mixed.filter((e) => isSeen(e, getStatus));
  const fresh = mixed.filter((e) => !isSeen(e, getStatus));
  return shuffle([...fresh, ...seen].slice(0, count));
}

/** Random scenarios, the ones with the most unseen questions first. So a second mock is not a full repeat. */
function pickScenarios(exam, pool, getStatus) {
  const { items, scenariosDrawn } = exam.facts;
  // More than its share does not count, else a scenario with more questions would always be drawn.
  const share = Math.ceil(items / scenariosDrawn);
  const groups = shuffle(exam.scenarios).map(({ id }) => {
    const entries = pool.filter((e) => e.section.id === id);
    const unseen = entries.filter((e) => !isSeen(e, getStatus)).length;
    return { weight: 1, entries, fresh: Math.min(unseen, share) };
  });
  return shuffle(groups.sort((a, b) => b.fresh - a.fresh).slice(0, scenariosDrawn));
}

/**
 * Questions of a new mock exam. With scenarios: draws some of them, with an equal number of
 * questions each, one scenario after the other. Without: draws by domain weight, in mixed order.
 */
export function drawMock(exam, getStatus) {
  const pool = getPool(exam);
  const groups = exam.scenarios
    ? pickScenarios(exam, pool, getStatus)
    : exam.domains.map(({ id, weight }) => ({
        weight,
        entries: pool.filter((e) => e.question.domain === id),
      }));
  const shares = allocate(
    groups.map(({ weight, entries }) => ({ weight, size: entries.length })),
    exam.facts.items
  );
  const drawn = groups.flatMap(({ entries }, i) => pick(entries, shares[i], getStatus));
  return exam.scenarios ? drawn : shuffle(drawn);
}

// ─── attempts ───────────────────────────────────────────────────────────────

export function createAttempt(exam, getStatus, startedAt) {
  const drawn = drawMock(exam, getStatus);
  return {
    id: String(startedAt),
    startedAt,
    endsAt: startedAt + exam.facts.minutes * 60000,
    refs: drawn.map((e) => e.ref),
    repeated: drawn.filter((e) => isSeen(e, getStatus)).map((e) => e.ref),
    answers: {},
    flags: {},
    index: 0,
  };
}

function countCorrect(entries, answers) {
  return {
    correct: entries.filter(({ ref, question }) => answers[ref] === question.correct).length,
    total: entries.length,
  };
}

/** The record for the history. The numbers are stored, so later changes in the quiz do not move them. */
export function gradeAttempt(exam, attempt, now) {
  const { id, startedAt, endsAt, refs, repeated, answers } = attempt;
  const entries = findQuestions(exam, refs);
  const domains = exam.domains
    .map((d) => [d.id, entries.filter((e) => e.question.domain === d.id)])
    .filter(([, list]) => list.length > 0)
    .map(([domainId, list]) => [domainId, countCorrect(list, answers)]);
  return {
    id,
    startedAt,
    finishedAt: Math.min(now, endsAt),
    timedOut: now >= endsAt,
    refs,
    repeated,
    answers,
    ...countCorrect(entries, answers),
    firstTime: countCorrect(entries.filter((e) => !repeated.includes(e.ref)), answers),
    domains: Object.fromEntries(domains),
  };
}

/** Moves the running attempt to the history. Does nothing if another tab already did it. */
export function finishAttempt(exam, items, attemptId, now) {
  const { [CURRENT_KEY]: attempt, ...rest } = items;
  if (attempt?.id !== attemptId) return items;
  return {
    ...rest,
    ...Object.fromEntries(attempt.refs.map((ref) => [seenKey(ref), true])),
    [HISTORY_KEY]: [...(items[HISTORY_KEY] ?? []), gradeAttempt(exam, attempt, now)],
  };
}

/** Changes the running attempt, but only before its time is over. */
export function patchAttempt(items, attemptId, now, change) {
  const attempt = items[CURRENT_KEY];
  if (attempt?.id !== attemptId || now >= attempt.endsAt) return items;
  return { ...items, [CURRENT_KEY]: { ...attempt, ...change(attempt) } };
}

// ─── weak areas ─────────────────────────────────────────────────────────────

/** Ids of the domains below `WEAK_BELOW` percent in one attempt, the weakest first. */
export function weakDomains(attempt) {
  return Object.entries(attempt.domains)
    .map(([id, result]) => ({ id, pct: percentCorrect(result) }))
    .filter(({ pct }) => pct < WEAK_BELOW)
    .sort((a, b) => a.pct - b.pct)
    .map(({ id }) => id);
}

/** Questions of the given domains: first those missed in the last mock that had them, then unseen ones. */
export function drawDrill(exam, domainIds, getStatus) {
  const lastCorrect = {};
  for (const { refs, answers } of getStatus(HISTORY_KEY, [])) {
    for (const { ref, question } of findQuestions(exam, refs)) {
      lastCorrect[ref] = answers[ref] === question.correct;
    }
  }
  const entries = getPool(exam).filter((e) => domainIds.includes(e.question.domain));
  const missed = shuffle(entries.filter((e) => lastCorrect[e.ref] === false)).slice(0, DRILL_SIZE);
  const others = entries.filter((e) => lastCorrect[e.ref] !== false);
  return shuffle([...missed, ...pick(others, DRILL_SIZE - missed.length, getStatus)]);
}

export function domainLabel(exam, domainId) {
  return `${domainId.toUpperCase()}: ${findById(exam.domains, domainId)?.name ?? ''}`;
}
