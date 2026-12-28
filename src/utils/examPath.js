// Paths that are the same for every exam.
const GLOBAL_PATH = /^\/(exams|my-projects|glossary)(?=[/?#]|$)/;

/**
 * Adds the exam prefix to a short path: `/domains/d3` -> `/exams/ccar-f/domains/d3`.
 * `/` is the dashboard of the exam. Global paths stay as they are.
 */
export function examPath(examId, path) {
  if (GLOBAL_PATH.test(path)) return path;
  return `/exams/${examId}${path === '/' ? '' : path}`;
}
