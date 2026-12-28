import { domains } from './domains';
import { scenarios } from './scenarios';
import { studyPlan } from './studyPlan';
import { questions } from './questions';
import { quizSections } from './quizSections';
import { cheatsheets } from './cheatsheets';

export const ccarF = {
  id: 'ccar-f',
  code: 'CCAR-F',
  name: 'Claude Certified Architect – Foundations',
  status: 'ready',
  guide: { version: '1.2', checked: '2026-12-27' },
  facts: { items: 60, scored: 60, minutes: 120, pass: 720, price: 125 },
  domains,
  scenarios,
  studyPlan,
  questions,
  quizSections,
  cheatsheets,
};
