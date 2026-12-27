# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

CCAR-F (Claude Certified Architect – Foundations) exam preparation dashboard. React SPA with all exam content, quiz, and progress tracking.

## Exam Structure

- 5 domains: Agentic Architecture (27%), Tool Design & MCP (18%), Claude Code Config (20%), Prompt Engineering (20%), Context Management (15%)
- 6 scenarios, 4 randomly presented per exam. Pass score: 720/1000

## Commands

```bash
npm run dev              # Start dev server (Vite, hot reload)
npm run build            # Production build to dist/
npm run lint             # ESLint
npm run preview          # Preview production build locally
```

## Repository Layout

- `src/data/exams/index.js` — Registry of the 5 exams: `exams`, `getExam(id)`, `DEFAULT_EXAM_ID`
- `src/data/exams/ccar-f/` — CCAR-F content: domains, scenarios, study plan, practice questions, quiz sections, cheatsheets, resources
- `src/data/exams/overviews.js` — The 4 exams without study content yet (facts, domains, weights)
- `src/data/shared/` — Content not tied to one exam: glossary, projects, learnings
- `src/storage/` — localStorage access and progress migrations
- `docs/plan/` — Multi-exam update plan and research notes
- `public/images/playbook/` — Architect's Playbook pages as images (p1-p10)

## Architecture

**Stack:** React 19 + React Router 7 + MUI 7 + Vite 7. Plain JSX (no TypeScript). All styling via MUI `sx` props and theme tokens — no CSS modules, no Tailwind.

### Data Flow

Pages import content directly from the files in `src/data/exams/ccar-f/` and `src/data/shared/` — no API calls, no markdown parsing. Lookup helpers sit next to their data (`getDomain`, `getScenario`, `getQuizSection`, `getProject`, `getLearning`).

**Exam shape:** `id, code, name, status ('ready' | 'overview'), guide {version, checked}, facts {items, scored, minutes, pass, price}, domains`; optional `scenarios, studyPlan, questions, quizSections, cheatsheets`.

**Quiz data** (`quizSections.js`): 4 sections with 59 independently authored questions. Section ids are the scenario ids (`s1`, `s2`, `s3`, `s5`; no `s4` and `s6` yet).

**Progress tracking** uses localStorage, one key per exam: `claude-prep:progress:<examId>` = `{ version, items }`. Item keys: `task:d1:1.1`, `scenario:s1:0`, `plan:<item id>`, `practice:1`, `quiz:s1:best`. `claude-prep:settings` is for `{ lastExam }` (not used by the UI yet). `useProgress(examId)` (default: CCAR-F) provides `getStatus(key, fallback)`, `setStatus(key, value)`, `toggleChecked(key)`, `resetAll()`; `resetAll` clears only that exam.

**When a stored key changes** (renamed or removed task, plan item, quiz section), append a migration for that exam in `src/storage/migrations.js`. Never edit a released one. Study-plan item ids must stay stable. Scenario checklist keys are index-based, so add new checklist items at the end. The old `ccaf-progress` key is migrated once and kept as a backup.

### Page Types

**Parameterized pages** use `useParams()` + data lookup:
- `DomainPage.jsx` — serves `/domains/d1` through `/domains/d5`
- `ScenarioPage.jsx` — serves `/scenarios/s1` through `/scenarios/s6`
- `MyProjectDetail.jsx` — serves `/my-projects/dx-plugins`, `/my-projects/aem-mcp`, `/my-projects/ki-bundestag`
- `CheatsheetPage.jsx` — serves `/cheatsheets/patterns`, `/cheatsheets/configs`, `/cheatsheets/matrix`, `/cheatsheets/tips` (renders different layouts per id)
- `QuizLanding.jsx` — serves `/practice-quiz` (section picker with best scores)
- `QuizQuestion.jsx` — serves `/practice-quiz/:sectionId` (quiz flow: intro → questions → results with accordion review)

### Component Library

16 files in `src/components/` (14 barrel-exported from `index.js`, plus `Layout.jsx` and `index.js`). Key patterns:
- **Page structure:** `PageHero` → `SectionHeading` (full-width band) → `Section` (content wrapper) — repeat for visual rhythm
- **Content:** `ContentCard` (icon + title + body + tags, supports `horizontal` mode), `HighlightBox` (alert/callout), `CommandBlock` (monospace code display)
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

`Layout.jsx` has a `navItems` array defining all navigation. Desktop uses hover dropdowns (`NavDropdown`), mobile uses a drawer.

### Cross-References

Domain task statements have `quizRefs` arrays linking to quiz questions that test that concept. Quiz questions have `studyAreaLink` fields pointing back to domain task anchors (`/domains/dN#task-N.N`). DomainPage.jsx renders "Tested In Quiz" sections and has scroll-to-anchor behavior.

### Playbook Images

10 pages from the Architect's Playbook extracted as JPEGs in `public/images/playbook/p1.jpg` through `p10.jpg`. Domain pages and cheatsheets render them via `ImageLightbox` component (click to zoom). Data references use `image` field in `playbookRefs` arrays.

## Content Updates

- **Study content:** Edit the file for the topic in `src/data/exams/ccar-f/`
- **Quiz questions:** Edit `src/data/exams/ccar-f/quizSections.js` — add questions to existing sections or add new sections
- **Projects, learnings, glossary:** Edit the files in `src/data/shared/`
