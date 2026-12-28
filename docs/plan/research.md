# Research notes (checked 2026-12-27)

Sources: official exam guides, Pearson VUE, Anthropic Partner Academy, current product docs, and public candidate reports.
Recheck versions and links before relying on them.

## The five exams

All: 120 minutes, pass 720 on a 100-1000 scale, valid 12 months, no required prerequisites, closed book.

| Code | Claude Certified ... | Items | USD | Guide |
|---|---|---|---|---|
| CCAR-F | Architect - Foundations (was "CCA-F") | 60 | 125 | [v1.2, Dec 2026][af] |
| CCAR-P | Architect - Professional | 70 (60 scored) | 175 | [v1.1, 7 Dec 2026][ap] |
| CCDV-F | Developer - Foundations | 70 (60 scored) | 125 | [v1.1, 7 Dec 2026][df] |
| CCDV-P | Developer - Professional | 70 (60 scored) | 175 | [v1.0, Nov 2026][dp] |
| CCAO-F | Associate - Foundations | 70 (60 scored) | 99 | [v1.1, 7 Dec 2026][as] |

[af]: https://cc.sj-cdn.net/instructor/34hhd92iyp94a0gtbr15cy5jk/public/1798161298/Claude_Certified_Architect_-_Foundations_Exam_Guide_v1.2.pdf
[ap]: https://cc.sj-cdn.net/instructor/34hhd92iyp94a0gtbr15cy5jk/public/1798161304/Claude_Certified_Architect_-_Professional_Exam_Guide_Updated_Dec_7.pdf
[df]: https://cc.sj-cdn.net/instructor/34hhd92iyp94a0gtbr15cy5jk/public/1798161303/Claude_Certified_Developer_-_Foundations_Exam_Guide_Updated_Dec_7.pdf
[dp]: https://cc.sj-cdn.net/instructor/34hhd92iyp94a0gtbr15cy5jk/public/1798161300/Claude_Certified_Developer-Professional_Exam_Guide.pdf
[as]: https://cc.sj-cdn.net/instructor/34hhd92iyp94a0gtbr15cy5jk/public/1798161305/Claude_Certified_Associate_-_Foundations_Exam_Guide_Updated_Dec_7.pdf

- Delivery: [Pearson VUE](https://www.pearsonvue.com/us/en/anthropic.html), online or test center. English and Japanese.
- Only people at Claude Partner Network organizations can register ([FAQ](https://anthropic-partners.skilljar.com/page/faq-certifications)). Joining is free for firms.
- Retakes: wait 14, 30, then 90 days; at most 4 attempts in 12 months.
- Item type: CCAR-F v1.2 says scenario-based multiple choice. Official pages disagree on whether the other exams have multiple-response items. The CCDV-F guide v1.1 says "multiple-choice items; each item states how many responses to select" (read again 2026-12-28).
- There is no separate Claude Code exam. A free partner badge for Claude Code exists.
- No official practice exam at the moment.
- Many third-party sites still show old weights and say CCAR-F is on v1.1.

## Domains and weights

- **CCAR-F:** Agentic Architecture & Orchestration 27, Tool Design & MCP Integration 18, Claude Code Configuration & Workflows 20, Prompt Engineering & Structured Output 20, Context Management & Reliability 15. Six scenarios, 4 drawn.
- **CCAR-P:** Solution Design and Architecture 18; Claude Models, Prompting, and Context Engineering 13; Integration 21; Evaluation, Testing, and Optimization 17; Governance, Safety, and Risk Management 16; Stakeholder Communication and Lifecycle Management 7; Developer Productivity and Operational Enablement 8.
- **CCDV-F:** Agents and Workflows 17; Applications and Integration 20; Claude Code 8; Eval, Testing, and Debugging 10; Model Selection and Optimization 12; Prompt and Context Engineering 15; Security and Safety 8; Tools and MCP 10.
- **CCDV-P:** Advanced Agent Architecture and Orchestration 17; Production Integration, Reliability, and Knowledge Grounding 20; Observability and Production Monitoring 12; Advanced Debugging and Incident Response 10; Evaluation Engineering and Quality Assurance 12; Cost and Latency Optimization at Scale 8; Runtime Guardrails and Production Security 11; Agent Fleet Operations for Software Delivery 10.
- **CCAO-F:** Task Definition and Prompting 15; Output Evaluation and Quality Control 20; Capability, Model, and Context Selection 15; Workflow Design and Integration 18; Configuration and Knowledge Management 15; Responsible Use, Data Protection, and Governance 17.

## CCAR-F v1.2 changes

Weights, scenarios and task titles did not change. New topics:

- **3.1:** permission rules and hooks as enforced configuration; choosing between CLAUDE.md, permission rules and hooks.
- **3.6:** `--max-turns`, `--max-budget-usd`, `--system-prompt`, `--append-system-prompt`; `REVIEW.md` for code review.
- **5.1:** sliding windows over history and results; context used by tool definitions.

Domain 5 tasks in the guide: 5.1 conversation context, 5.2 escalation and ambiguity, 5.3 error propagation across agents, 5.4 large codebases, 5.5 human review and confidence calibration, 5.6 provenance and uncertainty. Domains 1-4 in the app already match.

## App audit

E = `src/data/examData.js`, Q = `src/data/quizData.js`, at commit `69dcedb`. Compared with current docs by a research agent; E:1469 and Q:1068 were also checked by hand in the code. Confirm each item in the docs before editing. Step 2 split both files into `src/data/exams/ccar-f/` and `src/data/shared/`; search by text.

### Fix now (step 1)

| Where | Problem |
|---|---|
| E:1469, 1123, 1143 | PostToolUse cannot block a call; use PreToolUse with deny |
| Q:1068 | Skill precedence is enterprise > personal > project |
| E:655, 1645, 1866, Q:1224 | `allowed-tools` pre-approves, it does not restrict; use `disallowed-tools` or deny rules |
| E:1553, 1924 | Removing only `tool_result` makes an invalid request; remove the `tool_use` pair too |
| E:1859 | Subdirectory CLAUDE.md files load on demand, not always |
| E:1860 | Claude can load skills by itself unless `disable-model-invocation: true` |
| E:1642 | Path is `.claude/skills/<name>/SKILL.md` |
| E:627, 632, 1870 | Import syntax is `@path/to/file`, not a literal `@import` |
| E:656, 1646, 1867 | `argument-hint` is only a hint; it does not require input |
| E:1854 | Temperature 0 is not fully deterministic |
| E:361, 1051 | Self-reported confidence is not a reliable escalation trigger; calibrate on labelled data |

### Show both (step 4)

| Where | On the exam (guide wording) | Today in practice |
|---|---|---|
| E:115, 328, 336, 1226 | `Task` tool | Renamed `Agent`; `Task` is an alias |
| E:39, 541, 847, 1541, 1626 | Forced `tool_choice` guarantees a call | Returns 400 on the newest models; use `auto`, strict tools or structured outputs |
| E:38, 846, 1392, 1905 | `tool_use` + JSON schema | Guarantee needs `strict: true` or `output_config.format` |
| E:276, 1485, 1577, 1629 | `tool_use` / `end_turn` | More stop reasons: `max_tokens`, `pause_turn`, `refusal`, ... |
| E:634 | `/memory` | `/context all` verifies what is loaded |
| E:561, 1638 | Project and user MCP scope | Also local, which is the default |
| E:589, 1286 | Grep and Glob tools | Off by default on macOS, Linux and WSL |
| E:73, 1812, 1889 | Extended thinking | Adaptive thinking plus `effort` |
| E:75, 1814, 1878 | MCP Sampling and Roots | Deprecated in spec 2026-07-28 |
| E:1849-1856 | Older model family and context sizes | See the models overview in the docs |

Step 4 checked these against the v1.2 PDF and the docs on 2026-12-28. They are now in `src/data/exams/ccar-f/examNotes.js` and the glossary. The guide does not mention MCP Sampling, Roots, `pause_turn` or context sizes.

### Links

- Broken: `docs.anthropic.com/en/docs/agents` (E:1784, 1819) -> `code.claude.com/docs/en/agent-sdk/overview`.
- Broken anchor: `tool-use#json-mode` (E:1789, 1830) -> `platform.claude.com/docs/en/build-with-claude/structured-outputs`.
- Moved: other `docs.anthropic.com` links -> `platform.claude.com/docs/en/...` or `code.claude.com/docs/en/...`.
- Moved: Skilljar access request (E:1774) -> `anthropic-partners.skilljar.com/claude-certified-architect-foundations-certification`.
- The old docs site returns 200 for missing pages, so check page content, not only the status.

## Candidate reports

Self-reported and a small sample. Reddit could not be opened, and no report clearly describes sitting v1.2.

- Often two options look right, and one constraint in the text decides.
- Code-enforced answers beat prompt wording.
- CI/CD and headless Claude Code come up often. Claude Code configuration is a common weak spot.
- Reusing the same mock pool inflates scores: one person had about 930 in practice and 738 on the exam.
- Two people who passed all four earlier exams called CCAR-F the hardest.
