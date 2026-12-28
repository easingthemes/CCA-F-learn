import { domains } from './domains';
import { scenarios } from './scenarios';
import { studyPlan, keyDocsPerPhase } from './studyPlan';
import { questions } from './questions';
import { quizSections } from './quizSections';
import { cheatsheets } from './cheatsheets';
import { resources } from './resources';

export const ccarF = {
  id: 'ccar-f',
  code: 'CCAR-F',
  role: 'Architect',
  level: 'Foundations',
  name: 'Claude Certified Architect – Foundations',
  status: 'ready',
  guide: {
    version: '1.2',
    checked: '2026-12-27',
    url: 'https://cc.sj-cdn.net/instructor/34hhd92iyp94a0gtbr15cy5jk/public/1798161298/Claude_Certified_Architect_-_Foundations_Exam_Guide_v1.2.pdf',
  },
  facts: {
    items: 60,
    scored: 60,
    minutes: 120,
    pass: 720,
    price: 125,
    itemType: 'Multiple choice',
    scenariosDrawn: 4,
  },
  domains,
  scenarios,
  studyPlan,
  keyDocsPerPhase,
  questions,
  quizSections,
  cheatsheets,
  resources,
};
