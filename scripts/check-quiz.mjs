// Checks the quiz data of every exam: npm run check:quiz
import process from 'node:process';
import { createServer } from 'vite';

const MIN_QUESTIONS = 15;
const LETTERS = 'ABCD';

const server = await createServer({
  appType: 'custom',
  logLevel: 'error',
  optimizeDeps: { noDiscovery: true },
  server: { middlewareMode: true, hmr: false, ws: false },
});
const { exams, getStudyDomains, getTask, getTaskQuestions } =
  await server.ssrLoadModule('/src/data/exams/index.js');
const { drawMock, hasMock } = await server.ssrLoadModule('/src/utils/mockExam.js');

const errors = [];
for (const exam of exams.filter((e) => e.quizSections)) {
  const domainOf = new Map(
    getStudyDomains(exam).flatMap((d) => d.taskStatements.map((t) => [t.id, d.id]))
  );
  const texts = new Set();

  for (const { id } of exam.scenarios ?? []) {
    if (!exam.quizSections.some((s) => s.id === id)) errors.push(`${exam.id} ${id}: no quiz section`);
  }

  for (const section of exam.quizSections) {
    if (section.questions.length < MIN_QUESTIONS) {
      errors.push(`${exam.id} ${section.id}: only ${section.questions.length} questions`);
    }
    section.questions.forEach((q, index) => {
      const check = (ok, message) => {
        if (!ok) errors.push(`${exam.id} ${section.id} Q${q.id}: ${message}`);
      };
      const letters = q.options.map((o) => o.letter);
      check(q.id === index + 1, `id should be ${index + 1}`);
      check(letters.join('') === LETTERS, `options are ${letters.join('')}`);
      check(letters.includes(q.correct), 'correct answer is not an option');
      check(q.topic && q.text && q.explanation, 'topic, text or explanation is missing');
      check(!texts.has(q.text), 'same text as another question');
      texts.add(q.text);
      check(getTask(exam, q.task), `unknown task ${q.task}`);
      check(domainOf.get(q.task) === q.domain, `task ${q.task} is not in domain ${q.domain}`);
      for (const task of q.relatedTasks ?? []) {
        check(domainOf.has(task) && task !== q.task, `wrong related task ${task}`);
      }
      const explained = Object.keys(q.wrongExplanations ?? {}).filter((l) => q.wrongExplanations[l]);
      const wrong = letters.filter((l) => l !== q.correct);
      check(explained.sort().join('') === wrong.join(''), `explains ${explained.join('')}, not ${wrong.join('')}`);
    });
  }

  for (const task of domainOf.keys()) {
    if (getTaskQuestions(exam, task).length === 0) errors.push(`${exam.id}: no question for task ${task}`);
  }

  // The draw is random, so try it several times.
  for (let i = 0; hasMock(exam) && i < 50; i++) {
    const drawn = new Set(drawMock(exam, (key, fallback) => fallback).map((e) => e.ref)).size;
    if (drawn !== exam.facts.items) {
      errors.push(`${exam.id}: a mock exam has ${drawn} questions, not ${exam.facts.items}`);
      break;
    }
  }

  const all = exam.quizSections.flatMap((s) => s.questions);
  console.log(`${exam.code}: ${all.length} questions in ${exam.quizSections.length} sections`);
  for (const { id } of exam.domains) {
    console.log(`  ${id}: ${all.filter((q) => q.domain === id).length}`);
  }
}
await server.close();

if (errors.length > 0) {
  console.error(errors.join('\n'));
  process.exit(1);
}
console.log('Quiz data is complete.');
