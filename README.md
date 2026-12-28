# Claude Certification Exam Prep

> **Disclaimer:** This is an independent, unofficial study aid. It is not affiliated with, endorsed by, or sponsored by Anthropic, PBC. "Claude", "Anthropic", and "CCAR-F" are trademarks of Anthropic, PBC. Practice quiz questions are independently authored and do not reproduce official exam content.

Interactive study dashboard for the 5 Claude certification exams. Claude Certified Architect – Foundations (CCAR-F) and Claude Certified Developer – Foundations (CCDV-F) have full study content, a practice quiz and a mock exam. CCAR-P, CCDV-P and CCAO-F have an overview with facts, domain weights and the official guide.

## CCAR-F Overview

- **Format:** Multiple choice (1 correct + 3 distractors), no penalty for guessing
- **Scoring:** 100–1000 scaled score, **720 to pass**
- **Scenarios:** 6 total, 4 randomly presented per exam
- **Questions:** 60 total
- **Time:** 120 minutes
- **Target:** Solution architects with 6+ months hands-on Claude experience

## Domain Weights

| # | Domain | Weight |
|---|--------|--------|
| 1 | Agentic Architecture & Orchestration | 27% |
| 2 | Tool Design & MCP Integration | 18% |
| 3 | Claude Code Configuration & Workflows | 20% |
| 4 | Prompt Engineering & Structured Output | 20% |
| 5 | Context Management & Reliability | 15% |

## Getting Started

```bash
npm install && npm run dev
```

Open `http://localhost:5173` in your browser.

## Scripts

| Command             | Description                        |
| ------------------- | ---------------------------------- |
| `npm run dev`       | Start dev server                   |
| `npm run build`     | Production build to `dist/`        |
| `npm run preview`   | Preview production build locally   |
| `npm run lint`      | Run ESLint                         |

## What's Inside

- **Home** — All 5 exams with progress, a comparison table, and export/import of your progress as JSON
- **Dashboard** — Study plan progress, domain readiness cards, resource links
- **5 Domain pages** — The 30 task statements of exam guide v1.2 with knowledge points, skills, anti-patterns, project implementation examples, and embedded Architect's Playbook diagrams
- **CCDV-F domain pages** — All 8 domains of exam guide v1.1 (24 skills) with knowledge points, reference tables, code examples, and links to the official docs
- **Exam vs. Practice notes** — Where the exam guide and the current Claude docs differ, both versions are shown
- **6 Scenario pages** — Real-world scenario analysis with key concepts and study checklists
- **Practice Quiz** — 93 questions across the 6 scenarios of CCAR-F and 92 across the 8 domains of CCDV-F, with immediate feedback, score tracking, and an explanation for every option
- **Mock Exam** — 120 minutes, CCAR-F with 60 questions from 4 random scenarios, CCDV-F with 70 questions by domain weight, with flags, results by domain, a drill for weak areas, and a history
- **Practice Questions** — 8 hand-crafted conceptual questions with domain tags
- **Cheatsheets** — Patterns vs anti-patterns, key configs & flags, reference matrix, community tips
- **My Projects** — 3 real-world projects mapped to exam domains with implementation examples

## Key Features

- **Bidirectional cross-references** — Quiz questions link to domain task statements; domain pages link back to relevant quiz questions
- **Progress tracking** — localStorage-based progress, stored per exam, for study plan, domain reviews, quiz best scores, mock exams
- **Playbook diagrams** — All 10 pages from the Architect's Playbook embedded as clickable images with lightbox zoom
- **Source links** — Each project section links directly to implementation files on GitHub

## Tech Stack

React 19 + React Router 7 + MUI 7 + Vite 7. Plain JSX (no TypeScript). All styling via MUI `sx` props.

## Study Resources

- [Anthropic Academy (Skilljar)](https://anthropic.skilljar.com/)
- [Claude Cookbooks (GitHub)](https://github.com/anthropics/claude-cookbooks)
- [Anthropic API Documentation](https://platform.claude.com/docs/en/home)
- [Claude Code Documentation](https://code.claude.com/docs/en/overview)
- [Agent SDK Documentation](https://code.claude.com/docs/en/agent-sdk/overview)
- [MCP Specification](https://modelcontextprotocol.io/specification/latest)
