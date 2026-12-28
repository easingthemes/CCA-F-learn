// Migrations per exam: entry N turns `items` of version N into version N + 1.
// Never edit a released entry, only append. The current version is the list length.

// Keys as they were in the old `ccaf-progress` storage. Frozen: do not derive from the study plan.
const PLAN_KEYS = {
  'plan:0:0:0': 'plan:p0-dx-plugins',
  'plan:0:0:1': 'plan:p0-aem-mcp',
  'plan:0:0:2': 'plan:p0-moltbook-mcp',
  'plan:0:0:3': 'plan:p0-ki-project',
  'plan:1:0:0': 'plan:course-claude-101',
  'plan:1:0:1': 'plan:course-claude-api',
  'plan:1:0:2': 'plan:course-mcp-intro',
  'plan:1:0:3': 'plan:course-mcp-advanced',
  'plan:1:0:4': 'plan:course-claude-code',
  'plan:1:0:5': 'plan:course-agent-skills',
  'plan:1:1:0': 'plan:playbook-p1',
  'plan:1:1:1': 'plan:playbook-p2',
  'plan:1:1:2': 'plan:playbook-p3',
  'plan:1:1:3': 'plan:playbook-p4',
  'plan:1:1:4': 'plan:playbook-p5',
  'plan:1:1:5': 'plan:playbook-p6',
  'plan:1:1:6': 'plan:playbook-p7',
  'plan:1:1:7': 'plan:playbook-p8',
  'plan:1:1:8': 'plan:playbook-p9',
  'plan:1:1:9': 'plan:playbook-p10',
  'plan:1:2:0': 'plan:guide-read',
  'plan:1:2:1': 'plan:guide-map-tasks',
  'plan:2:0:0': 'plan:d1-agentic-loop',
  'plan:2:0:1': 'plan:d1-coordinator-subagent',
  'plan:2:0:2': 'plan:d1-subagent-context',
  'plan:2:0:3': 'plan:d1-enforcement-hooks',
  'plan:2:0:4': 'plan:d1-task-decomposition',
  'plan:2:0:5': 'plan:d1-sessions',
  'plan:2:1:0': 'plan:d3-claude-md',
  'plan:2:1:1': 'plan:d3-commands-skills',
  'plan:2:1:2': 'plan:d3-path-rules',
  'plan:2:1:3': 'plan:d3-plan-mode',
  'plan:2:1:4': 'plan:d3-iterative-refinement',
  'plan:2:1:5': 'plan:d3-ci-cd',
  'plan:2:2:0': 'plan:d4-explicit-criteria',
  'plan:2:2:1': 'plan:d4-few-shot',
  'plan:2:2:2': 'plan:d4-json-schema',
  'plan:2:2:3': 'plan:d4-validation-retry',
  'plan:2:2:4': 'plan:d4-batch',
  'plan:2:2:5': 'plan:d4-multi-pass',
  'plan:2:3:0': 'plan:d2-tool-interface',
  'plan:2:3:1': 'plan:d2-error-responses',
  'plan:2:3:2': 'plan:d2-tool-choice',
  'plan:2:3:3': 'plan:d2-mcp-servers',
  'plan:2:3:4': 'plan:d2-built-in-tools',
  'plan:2:4:0': 'plan:d5-result-pruning',
  'plan:2:4:1': 'plan:d5-prompt-caching',
  'plan:2:4:2': 'plan:d5-long-conversations',
  'plan:2:4:3': 'plan:d5-human-in-the-loop',
  'plan:2:4:4': 'plan:d5-error-escalation',
  'plan:3:0:0': 'plan:scenario-s1',
  'plan:3:0:1': 'plan:scenario-s2',
  'plan:3:0:2': 'plan:scenario-s3',
  'plan:3:0:3': 'plan:scenario-s4',
  'plan:3:0:4': 'plan:scenario-s5',
  'plan:3:0:5': 'plan:scenario-s6',
  'plan:3:1:0': 'plan:patterns-cheatsheet',
  'plan:3:1:1': 'plan:patterns-matrix',
  'plan:3:1:2': 'plan:patterns-map-scenarios',
  'plan:4:0:0': 'plan:practice-answer',
  'plan:4:0:1': 'plan:practice-check-reasoning',
  'plan:4:0:2': 'plan:practice-distractors',
  'plan:4:1:0': 'plan:own-questions-write',
  'plan:4:1:1': 'plan:own-questions-distractors',
  'plan:4:1:2': 'plan:own-questions-tradeoffs',
  'plan:4:2:0': 'plan:self-test-simulate',
  'plan:4:2:1': 'plan:self-test-timed',
  'plan:4:2:2': 'plan:self-test-review',
  'plan:4:3:0': 'plan:final-configs',
  'plan:4:3:1': 'plan:final-patterns',
  'plan:4:3:2': 'plan:final-matrix',
  'plan:5:0:0': 'plan:exam-proctoring',
  'plan:5:0:1': 'plan:exam-retakes',
  'plan:5:0:2': 'plan:exam-format',
  'plan:5:0:3': 'plan:exam-closed-book',
  'plan:5:0:4': 'plan:exam-score-report',
  'plan:5:0:5': 'plan:exam-pass-score',
  'plan:5:0:6': 'plan:exam-no-guess-penalty',
  'plan:5:0:7': 'plan:exam-question-type',
};

const QUIZ_KEYS = {
  'quiz:s1:best': 'quiz:s5:best',
  'quiz:s2:best': 'quiz:s1:best',
  'quiz:s3:best': 'quiz:s2:best',
  'quiz:s4:best': 'quiz:s3:best',
};

// Builds a new object in one pass, so s1->s5 and s2->s1 can not overwrite each other.
function renameKeys(items, names) {
  return Object.fromEntries(
    Object.entries(items).map(([key, value]) => [names[key] ?? key, value])
  );
}

// Domain 5 got the task statements of exam guide v1.2. Only human review (5.4, now 5.5) kept its topic.
function moveToGuide12(items) {
  const removed = /^(task:d5:|plan:d5-(result-pruning|prompt-caching|long-conversations|error-escalation)$)/;
  const next = Object.fromEntries(Object.entries(items).filter(([key]) => !removed.test(key)));
  if ('task:d5:5.4' in items) next['task:d5:5.5'] = items['task:d5:5.4'];
  return next;
}

// Questions that were replaced by new ones under the same id.
const REPLACED_QUESTIONS = [
  's1:2', 's1:12', 's1:14', 's2:1', 's2:2', 's2:12', 's3:3', 's3:7', 's3:14', 's5:8', 's5:14', 's5:15',
];

// Old answers do not belong to the new questions. Finished mocks keep their numbers, but the review
// leaves the old questions out. A running mock shows the new questions without an answer.
function forgetReplacedQuestions(items) {
  const isReplaced = (ref) => REPLACED_QUESTIONS.includes(ref);
  const without = (byRef) =>
    Object.fromEntries(Object.entries(byRef ?? {}).filter(([ref]) => !isReplaced(ref)));
  const next = Object.fromEntries(
    Object.entries(items).filter(([key]) => !(key.startsWith('seen:') && isReplaced(key.slice(5))))
  );
  const current = next['mock:current'];
  if (current) {
    next['mock:current'] = {
      ...current,
      answers: without(current.answers),
      flags: without(current.flags),
      repeated: current.repeated.filter((ref) => !isReplaced(ref)),
    };
  }
  if (next['mock:history']) {
    next['mock:history'] = next['mock:history'].map((attempt) => ({
      ...attempt,
      refs: attempt.refs.filter((ref) => !isReplaced(ref)),
      answers: without(attempt.answers),
    }));
  }
  return next;
}

const MIGRATIONS = {
  'ccar-f': [
    // 0 -> 1: index-based plan keys to item ids, quiz sections to scenario ids
    (items) => renameKeys(items, { ...PLAN_KEYS, ...QUIZ_KEYS }),
    // 1 -> 2: Domain 5 task statements of guide v1.2
    moveToGuide12,
    // 2 -> 3: 12 quiz questions replaced
    forgetReplacedQuestions,
  ],
};

export function currentVersion(examId) {
  return MIGRATIONS[examId]?.length ?? 0;
}

export function migrate(examId, { version, items }) {
  const pending = (MIGRATIONS[examId] ?? []).slice(version);
  return {
    // A newer version (written by a newer tab) stays as it is.
    version: Math.max(version, currentVersion(examId)),
    items: pending.reduce((acc, step) => step(acc), items),
  };
}
