import { exams, getCheatsheets, getStudyDomains } from '../data/exams';
import { examPath } from '../utils/examPath';
import { hasMock } from '../utils/mockExam';

const GLOBAL_ITEMS = [
  { label: 'My Projects', path: '/my-projects' },
  { label: 'Glossary', path: '/glossary' },
];

export const examItems = exams.map((e) => ({
  label: `${e.code}: ${e.role}, ${e.level}`,
  path: examPath(e.id, '/'),
}));

/** Nav entries of an exam, without the parts it does not have. Without an exam: the home nav. */
export function getNavItems(exam) {
  if (!exam) return [{ label: 'Exams', path: '/' }, ...GLOBAL_ITEMS];

  const to = (path) => examPath(exam.id, path);
  const groups = [
    {
      label: 'Domains',
      children: getStudyDomains(exam).map((d) => ({
        label: `${d.id.toUpperCase()}: ${d.name} (${d.weight}%)`,
        path: to(`/domains/${d.id}`),
      })),
    },
    {
      label: 'Scenarios',
      children: (exam.scenarios ?? []).map((s) => ({
        label: `${s.id.toUpperCase()}: ${s.name}`,
        path: to(`/scenarios/${s.id}`),
      })),
    },
    {
      label: 'Practice',
      children: [
        exam.questions && { label: 'Practice Questions', path: to('/practice') },
        exam.quizSections && { label: 'Practice Quiz', path: to('/practice-quiz') },
        hasMock(exam) && { label: 'Mock Exam', path: to('/mock') },
      ].filter(Boolean),
    },
    {
      label: 'Cheatsheets',
      children: getCheatsheets(exam).map((c) => ({
        label: c.label,
        path: to(`/cheatsheets/${c.id}`),
      })),
    },
    { label: 'More', children: GLOBAL_ITEMS },
  ];

  return [
    { label: 'Dashboard', path: to('/') },
    ...groups.filter((group) => group.children.length > 0),
  ];
}
