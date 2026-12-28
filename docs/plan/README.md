# Multi-exam update plan

Each step below is one Claude Code session and one PR. Facts, sources and the audit are in
[research.md](research.md). Line numbers refer to commit `69dcedb`; search by text if they moved.

**Start a session with:** `Read docs/plan/README.md and docs/plan/research.md, then do step N.`
Merge the previous step first, because new sessions start from `main`.

| Step | What | Size | Needs | Status |
|---|---|---|---|---|
| 1 | Fix wrong answers, exam facts, links | S | - | done |
| 2 | Data split, per-exam storage, migration | M | 1 | done |
| 3 | Routes, nav, home page with all 5 exams | L | 2 | done |
| 4 | CCAR-F study content to guide v1.2 | L | 3 | done |
| 5 | CCAR-F quiz: missing scenarios, explanations | L | 4 | done |
| 6 | Mock exam and per-domain results | M | 5 | done |
| 7 | CCDV-F study content, domains 1-4 | L | 3 | done |
| 8 | CCDV-F study content, domains 5-8 | L | 7 | done |
| 9 | CCDV-F quiz and mock | L | 6, 8 | done |
| 10+ | CCAR-P, CCDV-P, CCAO-F: same as 7-9 | L each | 9 | optional |

S = a few small edits. M = several files, one topic. L = fills a session; do nothing else in it.
Steps 4-6 and 7-8 are independent, so the order can be swapped after step 3.

## Rules for every step

- Write all questions independently. Never copy live exam questions, dump sites or guide sample questions.
- Check technical claims against current official docs. If the exam guide and current behaviour differ, show both.
- `npm run build` must pass. `npm run lint` already has 22 errors on `69dcedb`; add no new ones.
- Check changed pages in a browser, desktop and mobile width.
- Set the step to `done` in the table above, and update the root README and `.claude/CLAUDE.md` if structure changed.

## Step 1 - Corrections (S)

- [x] `examData.js:1469`: the hook that blocks a refund is PreToolUse, not PostToolUse. Same error at 1123 and 1143.
- [x] `quizData.js:1068`: personal skills override project skills, not the reverse. Keep answer C, rewrite the explanation, reword option A.
- [x] Rest of the "Fix now" list in research.md.
- [x] Rename CCA-F to CCAR-F in visible text (nav, footer, side badge, hero, README, page title). Keep the `/CCA-F-learn/` base path.
- [x] Dashboard subtitle has the wrong exam name. Time is 120 min, not 90 (`examData.js:243`, README).
- [x] Quiz landing says 58 questions; compute the count from data (59 now).
- [x] Replace broken and redirected links.

Done when: no visible "CCA-F" except the repo name/URL, and every item above is checked.

## Step 2 - Data split and storage (M)

No visible change for the user.

- [x] `src/data/exams/index.js`: registry of 5 exams and `getExam(id)`.
- [x] `src/data/exams/ccar-f/`: split of today's `examData.js` and `quizData.js`.
- [x] `src/data/shared/`: glossary, projects, learnings.
- [x] Give every study-plan item a stable `id`. Keys are index-based today (`plan:1:0:2`), so a new item shifts all ticks.
- [x] Rename quiz sections to scenario ids: s1->s5, s2->s1, s3->s2, s4->s3. Update `quizRefs` too.
- [x] Storage, one key per exam, with a version and a chain of migrations:

```
claude-prep:progress:<examId>  { version, items: { "task:d1:1.1": true, ... } }
claude-prep:settings           { lastExam }
```

- [x] One provider holds all exams. `useProgress()` uses the current exam (CCAR-F until step 3), `useProgress(examId)` any exam. Existing `getStatus(key)` calls stay the same.
- [x] Migrate `ccaf-progress` once and keep the old key as a backup. Rename quiz keys in one pass, or s1->s5 and s2->s1 overwrite each other.
- [x] Listen to the `storage` event. Today a stale tab can overwrite another tab's progress.
- [x] Reset clears only one exam and must not run the old migration again.

Exam shape: `id, code, name, status ('ready' | 'overview'), guide {version, checked}, facts {items, scored, minutes, pass, price}, domains`; optional `scenarios, studyPlan, questions, quizSections, cheatsheets`.

Done when: a browser with old progress shows the same ticks and scores after the update, and after a second reload.

## Step 3 - Routes, nav, home (L)

- [x] Routes: `/` (exam picker), `/exams/:examId/...` (dashboard, domains, scenarios, practice, practice-quiz, cheatsheets), global `/my-projects` and `/glossary`.
- [x] `ExamLayout` + `useExam()`. Unknown exam goes to `/`. Pages stop importing exam data directly.
- [x] `ExamLink` adds the exam prefix, so data keeps short links like `/domains/d3`. Global paths and http links pass through.
- [x] Redirect old URLs to `/exams/ccar-f/...`, keeping the `#task-` hash. Old quiz URLs use the new section ids since step 2; `/practice-quiz/s4` has no section until step 5.
- [x] Home: "Continue" card, 5 exam cards grouped by role with progress, comparison table. No automatic redirect.
- [x] Data for the 4 other exams with status `overview`: official guide link. Facts, domains and weights are already in `src/data/exams/overviews.js`.
- [x] Nav built from exam data. Home: Exams, My Projects, Glossary. Exam: exam switcher, Dashboard, Domains, Scenarios, Practice, Cheatsheets, More (My Projects, Glossary). Hide what an exam does not have.
- [x] Mobile drawer has the exam switcher on top. Footer, badge and tab title come from the exam.
- [x] My Projects domain links go to CCAR-F.
- [x] Export/import progress as JSON.

Done when: all 5 exams open, old bookmarks work, deep links work on refresh, and the nav fits at 900 px.

## Step 4 - CCAR-F content to v1.2 (L)

- [x] Rewrite Domain 5 to the guide's six task statements. The app has five that do not match. Prompt caching details are out of scope for this exam, so drop 5.2 as a task.
- [x] Storage migration for D5: carry old 5.4 to new 5.5, reset the other D5 ticks. Update `quizRefs` and `studyAreaLink` to D5.
- [x] Add the v1.2 topics to 3.1, 3.6 and 5.1.
- [x] "On the exam" / "Today in practice" notes for the items listed in research.md.
- [x] Scenario checklist ticks are stored by index: add new items at the end, or migrate.
- [x] Update study plan, cheatsheets, glossary and `COVERAGE.md` to match.

Done when: 30 task statements match the guide's numbering, and no link points to a removed task.

## Step 5 - CCAR-F quiz (L)

- [x] New sections: s4 Developer Productivity and s6 Structured Data Extraction, 15 questions each. Bring s3 from 14 to 15.
- [x] Questions for the v1.2 topics (3.1, 3.6, 5.1), and for task 5.5, which has none.
- [x] `domain` and `task` on every question. Only 24 of 59 have a domain link now.
- [x] Explain every wrong option. No question has all of them now.
- [x] Sharpen s2 Q3 and Q4 (old section id): similar stems, different best answers.

If it is too much for one session, do the new sections first and the explanations in a second one.

`npm run check:quiz` is the script. Task pages list their questions from `task` and `relatedTasks`; the old `quizRefs` and `studyAreaLink` fields are gone.

Done when: 6 sections of 15 or more, and a script confirms every question has a domain, a task and all explanations.

## Step 6 - Mock exam (M)

- [x] `/exams/:examId/mock`: item count and time from `facts`, no feedback until the end, flag and review, survives a refresh.
- [x] CCAR-F draws 4 of 6 scenarios. Exams without scenarios draw by domain weight.
- [x] Results: percent correct by domain, weak-area drill, history.
- [x] Label the 720-style score as an estimate; no official conversion is published.
- [x] Mark repeated questions, because reused pools inflate scores.

The logic is in `src/utils/mockExam.js`. The mock turns on by itself when an exam has at least `facts.items` quiz questions.
For exams without scenarios, `quizSections` can be split in any way: the mock draws by each question's `domain`.

Done when: a full mock can be started, refreshed, finished and reviewed, and the timer ends it at zero.

## Steps 7-9 - CCDV-F (L each)

- [x] 7: domains 1-4.
- [x] 8: domains 5-8, study plan, cheatsheets. Reuse CCAR-F material where it overlaps, and check it for developer depth.
- [x] 9: about 90 questions by domain weight, then turn on the mock.
- [x] Set status to `ready` only after step 9.

Read the current official guide first and check its version. The guide has named skills, not numbered tasks, so the app assigns its own ids.

Steps 7 and 8 use one file per domain in `src/data/exams/ccdv-f/domains/`, and one task per named skill in guide order
(D5: 5.1-5.3, D6: 6.1-6.4, D7: 7.1-7.3, D8: 8.1-8.3). Tasks can have `summary`, `tables`, `examples` and `docs`.

After step 8 all 24 tasks, the cheatsheets, `studyPlan` and `resources` are there. The study plan shows only when the status is `ready`
(tested by switching it for a moment). It links to `/practice-quiz` and `/mock`, so step 9 must add both before it changes the status.

Step 9 added 92 questions in `src/data/exams/ccdv-f/quiz/`, one file and one quiz section per domain.
Each domain has more questions than its share of a mock; `npm run check:quiz` checks this.

Decision: every question has one correct answer. The guide says that each item states how many responses to select,
but calls the items multiple choice, and its 3 sample questions all have one answer.
If candidates report items with more answers, the quiz, mock and check script need support for it.

## Later (not part of any step)

- [ ] CCAR-F has 93 quiz questions and a mock uses 60, so a second mock has at least 27 repeats. D1 has only 12 questions for 27% weight. Add new ones, D1 first.
- [ ] CCDV-F has 92 quiz questions and a mock uses 70, so a second mock has at least 48 repeats. Add new ones in all domains.
- [ ] Playbook images: the images are public. Decide on a clearer source credit and a note that the MIT license covers only this repo's own code and content.
- [ ] `learningsData.js` explains `disable-model-invocation: true` as "coordinator never writes code". It only stops Claude from invoking the skill by itself.
- [ ] Small layout bugs: glossary is 30 px too wide on mobile, and the fixed side badge sits outside the screen.
- [ ] Community Tips cheatsheet and the two Production Blueprint cards show only titles: `CheatsheetPage` passes `body`, but `ContentCard` renders `children`.
- [ ] Domain pages link to `/my-projects/moltbook`, but this project is no longer in `projects.js`.
- [ ] Several older quiz questions are close to the sample questions in the exam guide (same setup and options, other words): s1 Q2, Q12, Q14; s2 Q2, Q12; s3 Q3, Q7, Q14; s5 Q8, Q14, Q15. Write new ones to keep the "independently authored" rule.
- [ ] In the older quiz sections the correct option is the longest one in about two of three questions, and the letters are uneven (s1: 8 x C, s5: 9 x A). Shorten options or mix the order.
