import { ccarF } from './ccar-f';
import { ccarP, ccdvF, ccdvP, ccaoF } from './overviews';

export const DEFAULT_EXAM_ID = 'ccar-f';

export const exams = [ccarF, ccarP, ccdvF, ccdvP, ccaoF];

export function getExam(id) {
  return exams.find((e) => e.id === id);
}
