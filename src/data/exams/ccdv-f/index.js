import { domains } from './domains';
import { studyPlan } from './studyPlan';
import { quizSections } from './quizSections';
import { cheatsheets } from './cheatsheets';
import { resources } from './resources';

export const ccdvF = {
  id: 'ccdv-f',
  code: 'CCDV-F',
  role: 'Developer',
  level: 'Foundations',
  name: 'Claude Certified Developer – Foundations',
  status: 'ready',
  guide: {
    version: '1.1',
    checked: '2026-12-28',
    url: 'https://cc.sj-cdn.net/instructor/34hhd92iyp94a0gtbr15cy5jk/public/1798161303/Claude_Certified_Developer_-_Foundations_Exam_Guide_Updated_Dec_7.pdf',
  },
  facts: { items: 70, scored: 60, minutes: 120, pass: 720, price: 125, itemType: 'Multiple choice' },
  domains,
  studyPlan,
  quizSections,
  cheatsheets,
  resources,
};
