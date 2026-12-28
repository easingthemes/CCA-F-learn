# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

Preparation dashboard for the 5 Claude certification exams. React SPA with exam content, quiz, and progress tracking. CCAR-F (Claude Certified Architect – Foundations) and CCDV-F (Developer – Foundations) are complete; the other 3 have only an overview page.

## CCAR-F Exam Structure

- 5 domains: Agentic Architecture (27%), Tool Design & MCP (18%), Claude Code Config (20%), Prompt Engineering (20%), Context Management (15%)
- 6 scenarios, 4 randomly presented per exam. Pass score: 720/1000

## Commands

```bash
npm run dev              # Start dev server (Vite, hot reload)
npm run build            # Production build to dist/
npm run lint             # ESLint
npm run check:quiz       # Check that the quiz data is complete
npm run preview          # Preview production build locally
```

## Repository Layout

- `src/data/exams/index.js` — Registry of the 5 exams: `exams`, `getExam(id)`, `DEFAULT_EXAM_ID`, and lookup helpers
- `src/data/exams/ccar-f/` — CCAR-F content: domains, scenarios, study plan, practice questions, quiz sections, cheatsheets, resources, exam notes
- `src/data/exams/ccdv-f/` — CCDV-F content: domains (one file per domain), study plan, quiz sections, cheatsheets, resources, exam notes
- `src/data/exams/overviews.js` — The 3 exams without study content yet (facts, domains, weights)
- `src/data/shared/` — Content not tied to one exam: glossary, projects, learnings
- `src/storage/` — localStorage access, progress migrations, export/import
- `src/utils/` — `examPath` (exam URL prefix), `examProgress` (completion numbers) and `mockExam` (mock exam logic)
- `docs/plan/` — Multi-exam update plan and research notes
- `public/images/playbook/` — Architect's Playbook pages as images (p1-p10)

## Architecture

**Stack:** React 19 + React Router 7 + MUI 7 + Vite 7. Plain JSX (no TypeScript). All styling via MUI `sx` props and theme tokens — no CSS modules, no Tailwind.

### Data Flow

Exam pages get their content from `useExam()`, never from an import of one exam's files. Look up entries with `findById(exam.scenarios, id)`. Shared content (`getProject`, `getLearning`, glossary) is imported from `src/data/shared/`. No API calls.

**Routes** (`App.jsx`): `/` (exam picker), `/exams/:examId/...` (inside `ExamLayout`, which provides the exam; unknown exam goes to `/`), and the global `/my-projects` and `/glossary`. Old URLs without an exam redirect to `/exams/ccar-f/...`.

**Links:** use `ExamLink` for exam content. Data and pages keep short paths like `/domains/d3`; `ExamLink` adds the prefix of the current exam (or of its `examId` prop). `/` means the exam's dashboard. Global paths and http links pass through.

**Exam shape:** `id, code, role, level, name, status ('ready' | 'overview'), guide {version, checked, url}, facts {items, scored, minutes, pass, price}, domains`; optional `facts.itemType, facts.scenariosDrawn, scenarios, studyPlan, keyDocsPerPhase, questions, quizSections, cheatsheets, resources`. A `ready` exam needs `studyPlan` and `resources`. The nav and pages hide parts that an exam does not have.

**Task statement:** `id, title, knowledge, skills, antiPatterns`; optional `examNotes, myProjectRefs, summary, tables [{title, columns, rows}], examples [{label, code}], docs [{title, url}]`. An `overview` exam can already have domains with `taskStatements` and cheatsheets; the nav, the home card and `ExamOverview` then show them. Its `studyPlan` stays hidden until the exam is `ready`. CCDV-F task ids are our own, because its guide has named skills without numbers.

**Quiz data** (files in `quiz/`, collected in `quizSections.js`): CCAR-F has one section per scenario with 15 or more questions (`s1` to `s6`, 93 in total), CCDV-F has one per domain (`d1` to `d8`, 92 in total). Section ids are the scenario or domain ids. In an exam without scenarios each domain needs enough questions for its share of a mock, and each question must work without the section context. Every question has one correct answer. Question: `id, topic, domain, task, relatedTasks, text, options, correct, explanation, wrongExplanations` (one for every wrong option). `npm run check:quiz` checks this.

**Mock exam** (`src/utils/mockExam.js`, no React in it): uses the quiz questions; `hasMock(exam)` is true when there are at least `facts.items` of them. With `scenarios` it draws `facts.scenariosDrawn` of them, else it draws by domain weight. Unseen questions, and scenarios with the most of them, come first. A question is named by its ref, `s1:3` (section id, question id), so do not renumber questions. The running attempt is `mock:current` with a fixed `endsAt`; finished ones are in `mock:history` with their results. The 100-1000 score is always labelled as an estimate.

**Progress tracking** uses localStorage, one key per exam: `claude-prep:progress:<examId>` = `{ version, items }`. Item keys: `task:d1:1.1`, `scenario:s1:0`, `plan:<item id>`, `practice:1`, `quiz:s1:best`, `seen:s1:3`, `mock:current`, `mock:history`. `claude-prep:settings` is `{ lastExam }`, used by the "Continue" card on the home page. `useProgress(examId)` (default: the exam of the current page) provides `getStatus(key, fallback)`, `setStatus(key, value)`, `updateItems(change)` (several keys at once), `toggleChecked(key)`, `resetAll()`; `resetAll` clears only that exam. The home page exports and imports the progress of all exams as one JSON file (`ProgressTransfer.jsx`).

**When a stored key changes** (renamed or removed task, plan item, quiz section), append a migration for that exam in `src/storage/migrations.js`. Never edit a released one. Study-plan item ids must stay stable. Scenario checklist keys are index-based, so add new checklist items at the end. The old `ccaf-progress` key is migrated once and kept as a backup.

### Page Types

`Home.jsx` is the exam picker. `Dashboard.jsx` shows the study dashboard, or `ExamOverview.jsx` if the exam is not `ready`.

**Parameterized pages** use `useParams()` + data lookup. Paths without `/my-projects` are under `/exams/:examId`:
- `DomainPage.jsx` — serves `/domains/d1` through `/domains/d5`
- `ScenarioPage.jsx` — serves `/scenarios/s1` through `/scenarios/s6`
- `MyProjectDetail.jsx` — serves `/my-projects/dx-plugins`, `/my-projects/aem-mcp`, `/my-projects/ki-bundestag`
- `CheatsheetPage.jsx` — serves `/cheatsheets/patterns`, `/cheatsheets/configs`, `/cheatsheets/matrix`, `/cheatsheets/tips` (renders different layouts per id; an exam has only the sheets in its data, and `patternImages` is optional)
- `QuizLanding.jsx` — serves `/practice-quiz` (section picker with best scores)
- `QuizQuestion.jsx` — serves `/practice-quiz/:sectionId` (quiz flow in `QuizRunner`: intro → questions → results with accordion review)
- `MockExam.jsx` — serves `/mock` (start page with history, or the running exam in `MockRunner`)
- `MockResults.jsx` — serves `/mock/results/:attemptId`
- `MockDrill.jsx` — serves `/mock/drill?domains=d1,d3` (weak-area drill in `QuizRunner`)

### Component Library

Components in `src/components/`, most of them exported from `index.js`. Key patterns:
- **Page structure:** `PageHero` → `SectionHeading` (full-width band) → `Section` (content wrapper) — repeat for visual rhythm
- **Content:** `ContentCard` (icon + title + body + tags, supports `horizontal` mode), `HighlightBox` (alert/callout), `CommandBlock` (monospace code display, `scroll` for longer code), `DataTable` (text table that scrolls on mobile)
- **Flow:** `FlowSteps` (horizontal step diagram), `PipelineBlock` (command + steps)
- **Interactive:** `QuestionCard` (quiz with answer reveal, persists to localStorage), `ProgressBar` (labeled LinearProgress)

### MUI Grid Syntax

This app uses **MUI v7 Grid** which uses the `size` prop, NOT the old `xs`/`md` props:
```jsx
// Correct (v7):
<Grid size={{ xs: 12, md: 4 }}>

// Wrong (v5/v6):
<Grid xs={12} md={4}>
```

### Theme

Defined in `src/theme/theme.js`. Key colors: `primary.main: '#2d308d'` (indigo), `secondary.main: '#36C0CF'` (cyan), `background.alt: '#f5f5fa'`. Domain colors: d1=`#e88c30`, d2=`#1E728C`, d3=`#2d308d`, d4=`#7b1fa2`, d5=`#4caf50`.

### Navigation

`navItems.js` builds the navigation from the exam data. `Layout.jsx` renders it: desktop uses dropdowns (`NavDropdown`) and an exam switcher, mobile uses a drawer with the switcher on top. Footer, side badge and tab title come from the exam too.

### Cross-References

Each quiz question names its `domain` and `task`, plus optional `relatedTasks`. `DomainPage.jsx` builds the "Tested In Quiz" lists from them (`getTaskQuestions`), and `QuizExplanation` links back to the task anchor (`/domains/dN#task-N.N`). There are no hand-written reference lists. DomainPage has scroll-to-anchor behavior.

### Exam vs. Practice Notes

`examNotes.js` in the exam's folder holds the points where the exam guide and current docs differ: `{ topic, exam, today, url }`. Task statements and scenarios list the ones they need in `examNotes: [examNotes.agentTool]`; the configs cheatsheet shows all. The `ExamNotes` component renders them.

### Playbook Images

10 pages from the Architect's Playbook extracted as JPEGs in `public/images/playbook/p1.jpg` through `p10.jpg`. Domain pages and cheatsheets render them via `ImageLightbox` component (click to zoom). Data references use `image` field in `playbookRefs` arrays.

## Content Updates

- **Study content:** Edit the file for the topic in `src/data/exams/<exam id>/`
- **Quiz questions:** Edit `src/data/exams/<exam id>/quiz/<section id>.js` (add new questions at the end), then run `npm run check:quiz`
- **Projects, learnings, glossary:** Edit the files in `src/data/shared/`
