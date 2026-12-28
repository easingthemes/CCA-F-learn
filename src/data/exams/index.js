import { ccarF } from './ccar-f';
import { ccdvF } from './ccdv-f';
import { ccarP, ccdvP, ccaoF } from './overviews';

/** The exam that old URLs without an exam and the My Projects mapping belong to. */
export const DEFAULT_EXAM_ID = 'ccar-f';

export const exams = [ccarF, ccarP, ccdvF, ccdvP, ccaoF];

export function findById(list, id) {
  return list?.find((entry) => entry.id === id);
}

export function getExam(id) {
  return findById(exams, id);
}

/** Domains with study content. The others have only a name and a weight. */
export function getStudyDomains(exam) {
  return exam.domains.filter((d) => d.taskStatements);
}

export function getTask(exam, taskId) {
  return findById(getStudyDomains(exam).flatMap((d) => d.taskStatements), taskId);
}

/** Quiz questions that test a task, directly or as a related task: [{ section, question }]. */
export function getTaskQuestions(exam, taskId) {
  return (exam.quizSections ?? []).flatMap((section) =>
    section.questions
      .filter((q) => q.task === taskId || q.relatedTasks?.includes(taskId))
      .map((question) => ({ section, question }))
  );
}

const CHEATSHEETS = [
  { id: 'patterns', field: 'patterns', label: 'Patterns vs Anti-Patterns' },
  { id: 'configs', field: 'configs', label: 'Key Configs & Flags' },
  { id: 'matrix', field: 'matrix', label: 'Reference Matrix' },
  { id: 'tips', field: 'communityTips', label: 'Community Tips' },
];

export function getCheatsheets(exam) {
  return CHEATSHEETS.filter(({ field }) => exam.cheatsheets?.[field]);
}
