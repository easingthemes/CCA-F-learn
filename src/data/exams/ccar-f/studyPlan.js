// Progress is stored by item `id`: never change or reuse one, or saved ticks are lost.
export const studyPlan = {
  goal: 'Pass the CCAR-F exam (720/1000 minimum)',
  strategy: 'Theory -> Hands-on -> Scenarios -> Practice Questions',
  advantage: "You've already built production systems covering all 5 domains",
  decisionFramework: [
    { need: 'Guaranteed compliance', solution: 'Hooks, permission rules or application-layer intercepts (NOT prompts)' },
    { need: 'Structured output', solution: 'tool_use + JSON schema (NOT text parsing); in practice add strict: true or use structured outputs' },
    { need: 'Execution ordering', solution: 'tool_choice forced selection (NOT prompt instructions); the newest models reject it, so gate the order in code' },
    { need: 'Independent review', solution: 'Separate Claude instance (NOT self-review)' },
    { need: 'Consistency', solution: 'Few-shot examples (NOT detailed prose instructions)' },
    { need: 'Cost optimization', solution: 'Batch API for async (NOT real-time for everything)' },
    { need: 'Context management', solution: 'Prune/filter tool results (NOT dump everything)' },
  ],
  phases: [
    {
      id: 0,
      name: 'Phase 0: Your Projects as Study Anchors',
      status: 'completed',
      description: 'Before starting theory, skim your project files. Every exam concept maps to something you\'ve built.',
      steps: [
        {
          name: 'Review project-to-domain mappings',
          items: [
            { id: 'p0-dx-plugins', name: 'DX Plugins (76 skills, 4 plugins, 10 AI platforms) — D1, D2, D3', status: 'completed', link: '/my-projects/dx-plugins' },
            { id: 'p0-aem-mcp', name: 'AEM MCP Server (51 tools, 4 MCP resources) — D2, D5', status: 'completed', link: '/my-projects/aem-mcp' },
            { id: 'p0-moltbook-mcp', name: 'MoltBook MCP Server (41 tools, HTTP+stdio) — D2, D4', status: 'completed', link: '/my-projects/aem-mcp' },
            { id: 'p0-ki-project', name: 'KI Project (6 AI agents, Batch API, 19-step loop) — D1, D4, D5', status: 'completed', link: '/my-projects/ki-bundestag' },
          ],
        },
      ],
    },
    {
      id: 1,
      name: 'Phase 1: Foundation (Days 1-3)',
      status: 'in_progress',
      description: 'Build conceptual understanding across all domains.',
      steps: [
        {
          name: 'Step 1.1 — Complete Anthropic Academy Courses',
          items: [
            { id: 'course-claude-101', name: 'Course 1: Claude 101 — Core features, everyday usage', status: 'completed', link: 'https://anthropic.skilljar.com/claude-101' },
            { id: 'course-claude-api', name: 'Course 2: Building with the Claude API — API setup, tool use, RAG, streaming, caching', status: 'in_progress', priority: 'priority', link: 'https://anthropic.skilljar.com/claude-with-the-anthropic-api', watchFor: 'You know tool use, structured output, multi-model via Vercel AI SDK. Watch for: formal API patterns (thinking, RAG) that may differ from SDK abstractions. Prompt caching details and streaming are out of scope for the exam.' },
            { id: 'course-mcp-intro', name: 'Course 3: Introduction to MCP — Architecture, transports, tools/resources/prompts primitives', status: 'completed', link: 'https://anthropic.skilljar.com/introduction-to-model-context-protocol', watchFor: 'Key exam distinction: Tools = model-controlled (Claude decides when to call), Resources = application-controlled (app decides what to expose), Prompts = user-controlled (user selects a pre-built workflow).' },
            { id: 'course-mcp-advanced', name: 'Course 4: MCP Advanced Topics — Sampling, roots, transport mechanisms, scaling', status: 'in_progress', priority: 'priority', link: 'https://anthropic.skilljar.com/model-context-protocol-advanced-topics', watchFor: 'You implemented stdio and HTTP transports + session management in MoltBook. Watch for: formal transport selection criteria. Sampling and Roots are not in the exam guide and are deprecated since MCP spec 2026-07-28, so only know what they are.' },
            { id: 'course-claude-code', name: 'Course 5: Claude Code in Action — Tool use, context management, custom automation, GitHub', status: 'completed', link: 'https://anthropic.skilljar.com/claude-code-in-action' },
            { id: 'course-agent-skills', name: 'Course 6: Introduction to Agent Skills — SKILL.md, frontmatter, distribution, troubleshooting', status: 'in_progress', link: 'https://anthropic.skilljar.com/introduction-to-agent-skills' },
          ],
        },
        {
          name: 'Step 1.2 — Review The Architect\'s Playbook (selective)',
          items: [
            { id: 'playbook-p1', name: 'p1 — Hierarchy of Constraints radar (Latency/Accuracy/Cost/Compliance)', status: 'pending', priority: 'review', link: '/cheatsheets/matrix' },
            { id: 'playbook-p2', name: 'p2 — Resilient Schemas: "other" + detail catch-all', status: 'pending', priority: 'review', link: '/cheatsheets/patterns' },
            { id: 'playbook-p3', name: 'p3 — Schema Redundancy: calculated_total vs stated_total', status: 'pending', priority: 'review', link: '/cheatsheets/patterns' },
            { id: 'playbook-p4', name: 'p4 — Limits of Retry: effective for format errors, ineffective for missing info', status: 'pending', priority: 'review', link: '/cheatsheets/patterns' },
            { id: 'playbook-p5', name: 'p5 — Calibrating Human-in-the-Loop: confidence threshold (90% is an example)', status: 'pending', priority: 'review', link: '/domains/d5' },
            { id: 'playbook-p6', name: 'p6 — Zero-Tolerance Compliance: 3% prompt failure rate, use app-layer intercepts', status: 'pending', priority: 'review', link: '/domains/d1' },
            { id: 'playbook-p7', name: 'p7 — Graceful Tool Failure: isError: true sequence diagram', status: 'pending', priority: 'review', link: '/domains/d2' },
            { id: 'playbook-p8', name: 'p8 — Forcing Execution Order: tool_choice API code example', status: 'pending', priority: 'review', link: '/domains/d2' },
            { id: 'playbook-p9', name: 'p9 — Reference Matrix: constraint x domain solution lookup', status: 'pending', priority: 'review', link: '/cheatsheets/matrix' },
            { id: 'playbook-p10', name: 'p10 — Production Architecture Blueprint: full system diagram', status: 'pending', priority: 'review', link: '/cheatsheets/matrix' },
          ],
        },
        {
          name: 'Step 1.3 — Read the Exam Guide Task Statements',
          items: [
            { id: 'guide-read', name: 'Read Exam Guide v1.2 PDF pages 3-24 and the appendix (in-scope and out-of-scope topics)', status: 'pending' },
            { id: 'guide-map-tasks', name: 'Map each task statement to Academy courses and Playbook pages', status: 'pending' },
          ],
        },
      ],
    },
    {
      id: 2,
      name: 'Phase 2: Deep Dive by Domain (Days 4-8)',
      status: 'pending',
      description: 'One domain per day, weighted by exam importance.',
      steps: [
        {
          name: 'Step 2.1 — Domain 1: Agentic Architecture & Orchestration (27%)',
          items: [
            { id: 'd1-agentic-loop', name: 'Agentic loop lifecycle (stop_reason handling)', status: 'pending', priority: 'priority', link: '/domains/d1' },
            { id: 'd1-coordinator-subagent', name: 'Coordinator-subagent patterns (hub-and-spoke)', status: 'pending', priority: 'priority', link: '/domains/d1' },
            { id: 'd1-subagent-context', name: 'Subagent spawning & context (Task tool, now called Agent; AgentDefinition)', status: 'pending', link: '/domains/d1' },
            { id: 'd1-enforcement-hooks', name: 'Workflow enforcement & hooks (PreToolUse, PostToolUse, prerequisite gates)', status: 'pending', priority: 'priority', link: '/domains/d1' },
            { id: 'd1-task-decomposition', name: 'Task decomposition (prompt chaining vs adaptive)', status: 'pending', link: '/domains/d1' },
            { id: 'd1-sessions', name: 'Session management (--resume, fork_session)', status: 'pending', link: '/domains/d1' },
          ],
        },
        {
          name: 'Step 2.2 — Domain 3: Claude Code Configuration & Workflows (20%)',
          items: [
            { id: 'd3-claude-md', name: 'CLAUDE.md hierarchy (user/project/directory, @import)', status: 'pending', link: '/domains/d3' },
            { id: 'd3-enforced-config', name: 'New in v1.2: CLAUDE.md vs permission rules vs hooks', status: 'pending', link: '/domains/d3#task-3.1' },
            { id: 'd3-commands-skills', name: 'Custom commands & skills (frontmatter, context: fork)', status: 'pending', link: '/domains/d3' },
            { id: 'd3-path-rules', name: 'Path-specific rules (.claude/rules/ with paths frontmatter)', status: 'pending', link: '/domains/d3' },
            { id: 'd3-plan-mode', name: 'Plan mode vs direct execution decisions', status: 'pending', link: '/domains/d3' },
            { id: 'd3-iterative-refinement', name: 'Iterative refinement (test-driven, interview pattern)', status: 'pending', link: '/domains/d3' },
            { id: 'd3-ci-cd', name: 'CI/CD integration (-p flag, --output-format json)', status: 'pending', link: '/domains/d3' },
            { id: 'd3-ci-limits', name: 'New in v1.2: run limits, system prompt flags, REVIEW.md', status: 'pending', link: '/domains/d3#task-3.6' },
          ],
        },
        {
          name: 'Step 2.3 — Domain 4: Prompt Engineering & Structured Output (20%)',
          items: [
            { id: 'd4-explicit-criteria', name: 'Explicit criteria design (categorical, not vague)', status: 'pending', link: '/domains/d4' },
            { id: 'd4-few-shot', name: 'Few-shot prompting (2-4 examples, ambiguous cases)', status: 'pending', link: '/domains/d4' },
            { id: 'd4-json-schema', name: 'JSON schemas & tool_choice (auto/any/forced)', status: 'pending', link: '/domains/d4' },
            { id: 'd4-validation-retry', name: 'Validation & retry loops (retry-with-feedback)', status: 'pending', link: '/domains/d4' },
            { id: 'd4-batch', name: 'Batch processing (50% savings, 24h window, custom_id)', status: 'pending', link: '/domains/d4' },
            { id: 'd4-multi-pass', name: 'Multi-pass review (independent instance, per-file + integration)', status: 'pending', link: '/domains/d4' },
          ],
        },
        {
          name: 'Step 2.4 — Domain 2: Tool Design & MCP Integration (18%)',
          items: [
            { id: 'd2-tool-interface', name: 'Tool interface design (descriptions, boundaries, specificity)', status: 'pending', link: '/domains/d2' },
            { id: 'd2-error-responses', name: 'Structured error responses (isError, errorCategory, isRetryable)', status: 'pending', link: '/domains/d2' },
            { id: 'd2-tool-choice', name: 'Tool distribution & tool_choice (4-5 per agent)', status: 'pending', link: '/domains/d2' },
            { id: 'd2-mcp-servers', name: 'MCP server integration (.mcp.json, env var expansion)', status: 'pending', link: '/domains/d2' },
            { id: 'd2-built-in-tools', name: 'Built-in tool selection (Grep/Glob/Read/Write/Edit)', status: 'pending', link: '/domains/d2' },
          ],
        },
        {
          name: 'Step 2.5 — Domain 5: Context Management & Reliability (15%)',
          items: [
            { id: 'd5-conversation-context', name: 'Conversation context (case facts, trimming tool results, sliding windows)', status: 'pending', link: '/domains/d5#task-5.1' },
            { id: 'd5-escalation', name: 'Escalation & ambiguity (when to hand over, when to ask)', status: 'pending', link: '/domains/d5#task-5.2' },
            { id: 'd5-error-propagation', name: 'Error propagation across agents (structured context, partial results)', status: 'pending', link: '/domains/d5#task-5.3' },
            { id: 'd5-large-codebase', name: 'Large codebases (scratchpad, subagents, manifests, /compact)', status: 'pending', link: '/domains/d5#task-5.4' },
            { id: 'd5-human-in-the-loop', name: 'Human review & confidence calibration (labeled data, stratified sampling)', status: 'pending', link: '/domains/d5#task-5.5' },
            { id: 'd5-provenance', name: 'Provenance & uncertainty (claim-source mappings, conflicts, dates)', status: 'pending', link: '/domains/d5#task-5.6' },
          ],
        },
      ],
    },
    {
      id: 3,
      name: 'Phase 3: Scenario Drill-Down (Days 9-11)',
      status: 'pending',
      description: 'Practice thinking in production contexts — this is how the exam questions are framed.',
      steps: [
        {
          name: 'Step 3.1 — Work Through Each Scenario',
          items: [
            { id: 'scenario-s1', name: 'S1: Customer Support Agent — hooks, escalation, context pruning', status: 'pending', link: '/scenarios/s1' },
            { id: 'scenario-s2', name: 'S2: Code Generation — CLAUDE.md config, plan mode, iterative refinement', status: 'pending', link: '/scenarios/s2' },
            { id: 'scenario-s3', name: 'S3: Multi-Agent Research — coordinator patterns, parallel subagents, shared memory', status: 'pending', link: '/scenarios/s3' },
            { id: 'scenario-s4', name: 'S4: Developer Productivity — built-in tools, MCP specificity, scratchpad', status: 'pending', link: '/scenarios/s4' },
            { id: 'scenario-s5', name: 'S5: CI/CD Integration — CLI flags, review criteria, multi-pass', status: 'pending', link: '/scenarios/s5' },
            { id: 'scenario-s6', name: 'S6: Data Extraction — JSON schemas, batch API, validation, null handling', status: 'pending', link: '/scenarios/s6' },
          ],
        },
        {
          name: 'Step 3.2 — Cross-Scenario Pattern Recognition',
          items: [
            { id: 'patterns-cheatsheet', name: 'Review patterns-vs-antipatterns cheatsheet', status: 'pending', link: '/cheatsheets/patterns' },
            { id: 'patterns-matrix', name: 'Review architect reference matrix', status: 'pending', link: '/cheatsheets/matrix' },
            { id: 'patterns-map-scenarios', name: 'Map each pattern to applicable scenarios', status: 'pending' },
          ],
        },
      ],
    },
    {
      id: 4,
      name: 'Phase 4: Practice & Self-Test (Days 12-14)',
      status: 'pending',
      description: 'Drill scenario-based questions — the Reddit 985-scorer did 60+.',
      steps: [
        {
          name: 'Step 4.1 — Work Through Practice Questions',
          items: [
            { id: 'practice-answer', name: 'Answer 8 provided questions without looking at answers', status: 'pending', link: '/practice' },
            { id: 'practice-check-reasoning', name: 'Check reasoning (not just the letter)', status: 'pending', link: '/practice' },
            { id: 'practice-distractors', name: 'Understand WHY each distractor is wrong', status: 'pending', link: '/practice' },
          ],
        },
        {
          name: 'Step 4.2 — Create Your Own Questions (Target: 60+)',
          items: [
            { id: 'own-questions-write', name: 'Write 10-12 scenario-based questions per domain', status: 'pending' },
            { id: 'own-questions-distractors', name: 'Include 3 plausible-but-wrong distractors each', status: 'pending' },
            { id: 'own-questions-tradeoffs', name: 'Focus on trade-off decisions, not memorization', status: 'pending' },
          ],
        },
        {
          name: 'Step 4.3 — Timed Self-Test',
          items: [
            { id: 'self-test-simulate', name: 'Simulate exam conditions (no notes, no Claude)', status: 'pending', link: '/mock' },
            { id: 'self-test-timed', name: 'Time yourself', status: 'pending', link: '/mock' },
            { id: 'self-test-review', name: 'Review wrong answers against domain notes', status: 'pending' },
          ],
        },
        {
          name: 'Step 4.4 — Final Review',
          items: [
            { id: 'final-configs', name: 'Quick-reference: key-configs-and-flags cheatsheet', status: 'pending', priority: 'review', link: '/cheatsheets/configs' },
            { id: 'final-patterns', name: 'Quick-reference: patterns-vs-antipatterns cheatsheet', status: 'pending', priority: 'review', link: '/cheatsheets/patterns' },
            { id: 'final-matrix', name: 'Quick-reference: architect-reference-matrix cheatsheet', status: 'pending', priority: 'review', link: '/cheatsheets/matrix' },
          ],
        },
      ],
    },
    {
      id: 5,
      name: 'Phase 5: Exam Day',
      status: 'pending',
      description: 'Logistics and what to expect on exam day.',
      steps: [
        {
          name: 'Exam Logistics',
          items: [
            { id: 'exam-proctoring', name: 'Proctored by Pearson VUE — online (OnVUE: webcam, system test before exam day) or at a test center', status: 'pending' },
            { id: 'exam-retakes', name: 'Retakes allowed: wait 14, 30, then 90 days; max 4 attempts in 12 months, full fee each time', status: 'pending' },
            { id: 'exam-format', name: '120 minutes, 60 questions (4 scenarios drawn from 6)', status: 'pending' },
            { id: 'exam-closed-book', name: 'No tabs open, no Claude assistance — strictly proctored', status: 'pending' },
            { id: 'exam-score-report', name: 'Score shown on screen at the end; report has percent correct per domain. A pass is final after a security review', status: 'pending' },
            { id: 'exam-pass-score', name: 'Scaled score 100-1000, minimum 720 to pass', status: 'pending' },
            { id: 'exam-no-guess-penalty', name: 'Unanswered questions scored as incorrect — no penalty for guessing, answer everything', status: 'pending' },
            { id: 'exam-question-type', name: 'All multiple choice: 1 correct answer + 3 distractors', status: 'pending' },
          ],
        },
      ],
    },
  ],
};

export const keyDocsPerPhase = {
  '2.1': [
    { title: 'Agent SDK Documentation', url: 'https://code.claude.com/docs/en/agent-sdk/overview' },
    { title: 'Claude API Tool Use', url: 'https://platform.claude.com/docs/en/agents-and-tools/tool-use/overview' },
  ],
  '2.2': [
    { title: 'Claude Code Overview', url: 'https://code.claude.com/docs/en/overview' },
    { title: 'Claude Code Configuration', url: 'https://code.claude.com/docs/en/settings' },
    { title: 'Claude Code CLI Reference', url: 'https://code.claude.com/docs/en/cli-reference' },
    { title: 'Permission Rules', url: 'https://code.claude.com/docs/en/permissions' },
    { title: 'REVIEW.md', url: 'https://code.claude.com/docs/en/code-review-customize' },
  ],
  '2.3': [
    { title: 'Tool Use Guide', url: 'https://platform.claude.com/docs/en/agents-and-tools/tool-use/overview' },
    { title: 'Prompt Engineering Guide', url: 'https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/overview' },
    { title: 'Structured Outputs', url: 'https://platform.claude.com/docs/en/build-with-claude/structured-outputs' },
  ],
  '2.4': [
    { title: 'MCP Specification', url: 'https://modelcontextprotocol.io/specification/latest' },
    { title: 'MCP Quickstart', url: 'https://modelcontextprotocol.io/docs/develop/build-server' },
    { title: 'Claude Code MCP Integration', url: 'https://code.claude.com/docs/en/mcp' },
  ],
  '2.5': [
    { title: 'Context Window Guide', url: 'https://platform.claude.com/docs/en/build-with-claude/context-windows' },
    { title: 'Context Window in Claude Code', url: 'https://code.claude.com/docs/en/context-window' },
  ],
};
