import { ccarF } from './ccar-f';
import { ccarP, ccdvF, ccdvP, ccaoF } from './overviews';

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

const CHEATSHEETS = [
  { id: 'patterns', field: 'patterns', label: 'Patterns vs Anti-Patterns' },
  { id: 'configs', field: 'configs', label: 'Key Configs & Flags' },
  { id: 'matrix', field: 'matrix', label: 'Reference Matrix' },
  { id: 'tips', field: 'communityTips', label: 'Community Tips' },
];

export function getCheatsheets(exam) {
  return CHEATSHEETS.filter(({ field }) => exam.cheatsheets?.[field]);
}
