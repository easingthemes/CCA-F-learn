import { examNotes } from './examNotes';

export const cheatsheets = {
  examNotes: Object.values(examNotes),

  // ---------------------------------------------------------------------------
  // Patterns vs Anti-Patterns
  // ---------------------------------------------------------------------------
  patternImages: [
    { src: '/images/playbook/p2.jpg', alt: 'Designing Resilient Schemas', label: 'p2: Resilient Schemas' },
    { src: '/images/playbook/p3.jpg', alt: 'Enforcing Mathematical Consistency', label: 'p3: Schema Redundancy' },
    { src: '/images/playbook/p4.jpg', alt: 'The Limits of Automated Retry', label: 'p4: Limits of Retry' },
  ],
  patterns: [
    // Agentic Architecture
    { domain: 'Agentic Architecture', antiPattern: 'Parse natural language for loop termination', pattern: 'Use stop_reason ("tool_use" vs "end_turn")' },
    { domain: 'Agentic Architecture', antiPattern: 'Arbitrary iteration caps as primary stop', pattern: 'stop_reason-based control flow' },
    { domain: 'Agentic Architecture', antiPattern: 'Daisy-chain full conversation logs between subagents', pattern: 'Shared vector store + semantic search' },
    { domain: 'Agentic Architecture', antiPattern: 'Step-by-step procedural instructions to subagents', pattern: 'Goal-oriented delegation (goals + quality criteria)' },
    { domain: 'Agentic Architecture', antiPattern: 'Full pipeline for every query', pattern: 'Dynamic subagent selection based on complexity' },
    { domain: 'Agentic Architecture', antiPattern: 'Emphatic prompts for compliance ("NEVER do X")', pattern: 'Application-layer hooks for deterministic enforcement' },
    { domain: 'Agentic Architecture', antiPattern: 'Raw transcript dumps for escalation', pattern: 'Structured handoff summaries (ID, root cause, amount, action)' },
    // Tool Design & MCP
    { domain: 'Tool Design & MCP', antiPattern: 'Broad monolithic tools (analyze_dependencies)', pattern: 'Granular single-purpose tools (list_imports, resolve_transitive_deps)' },
    { domain: 'Tool Design & MCP', antiPattern: 'Generic "Operation failed" error responses', pattern: 'Structured errors: {isError, errorCategory, isRetryable, description}' },
    { domain: 'Tool Design & MCP', antiPattern: 'Throwing exceptions that crash agent', pattern: 'Return error in tool result with isError: true' },
    { domain: 'Tool Design & MCP', antiPattern: 'Overlapping tool descriptions', pattern: 'Rename + differentiate clearly per tool' },
    { domain: 'Tool Design & MCP', antiPattern: 'Too many tools (18+) per agent', pattern: '4-5 role-specific tools + limited cross-role' },
    { domain: 'Tool Design & MCP', antiPattern: 'Returning empty strings on failure', pattern: 'Structured error metadata with actionable info' },
    // Prompt Engineering & Structured Output
    { domain: 'Prompt Engineering', antiPattern: 'Fragile enum expansion (add values as edge cases arise)', pattern: 'Resilient enum with "other" + detail string field' },
    { domain: 'Prompt Engineering', antiPattern: 'Required fields when source may lack info', pattern: 'Optional/nullable fields (prevents fabrication)' },
    { domain: 'Prompt Engineering', antiPattern: 'Rely on temperature 0 for format consistency', pattern: 'Few-shot examples showing standardized format' },
    { domain: 'Prompt Engineering', antiPattern: '"Be conservative" / "report high-confidence only"', pattern: 'Specific categorical criteria with code examples' },
    { domain: 'Prompt Engineering', antiPattern: 'Retry for missing information', pattern: 'Recognize when info is absent -> fail fast' },
    { domain: 'Prompt Engineering', antiPattern: 'Overwriting original values in amended documents', pattern: 'Capture multiple values with source + effective_date' },
    { domain: 'Prompt Engineering', antiPattern: 'Self-review in same session', pattern: 'Independent review instance (no prior reasoning context)' },
    // Context Management
    { domain: 'Context Management', antiPattern: 'Sequentially reading all files upfront', pattern: 'Grep for entry points -> Read to trace flows -> dynamically generate subtasks' },
    { domain: 'Context Management', antiPattern: 'Resuming sessions with stale tool results', pattern: 'Filter out old tool_use/tool_result pairs -> force re-fetch of current data' },
    { domain: 'Context Management', antiPattern: 'Full re-read on session resumption', pattern: 'Inform agent of specific file changes for targeted re-analysis' },
    { domain: 'Context Management', antiPattern: 'Verbose API responses in context (40+ fields)', pattern: 'Application-side filtering to relevant fields only' },
    { domain: 'Context Management', antiPattern: 'Keeping full history for all resolved issues', pattern: 'Summarize resolved issues as narrative; full history only for active issue' },
    { domain: 'Context Management', antiPattern: 'Trusting aggregate confidence scores', pattern: 'Validate accuracy per document type AND per field' },
    { domain: 'Context Management', antiPattern: 'Sliding window that silently drops old turns with key facts', pattern: 'Save facts to a persistent block before the window moves' },
    { domain: 'Context Management', antiPattern: 'Loading every tool definition in every request', pattern: 'Give each agent only the tools it needs; definitions use context too' },
    { domain: 'Context Management', antiPattern: 'Picking the "most likely" customer when a lookup returns several', pattern: 'Ask for one more identifier (email, order number)' },
    { domain: 'Context Management', antiPattern: 'Returning an empty result as success when the source failed', pattern: 'Report failure type, attempted query, partial results and alternatives' },
    { domain: 'Context Management', antiPattern: 'Stopping the whole workflow because one source failed', pattern: 'Continue with partial results and mark the coverage gaps' },
    { domain: 'Context Management', antiPattern: 'Reviewing only low-confidence items', pattern: 'Also review a stratified random sample of high-confidence items' },
    { domain: 'Context Management', antiPattern: 'Silently choosing one of two conflicting statistics', pattern: 'Keep both values with source and date, and mark the conflict' },
    // Claude Code Configuration
    { domain: 'Claude Code Configuration', antiPattern: 'Hard prohibition only in CLAUDE.md', pattern: 'Permission deny rule or PreToolUse hook' },
    { domain: 'Claude Code Configuration', antiPattern: 'Asking in CLAUDE.md for a step that must always run', pattern: 'Hook that runs it every time' },
    { domain: 'Claude Code Configuration', antiPattern: 'CI run without turn or budget limit', pattern: '--max-turns and --max-budget-usd' },
    { domain: 'Claude Code Configuration', antiPattern: '--system-prompt to add one extra rule', pattern: '--append-system-prompt keeps the default instructions' },
    // Cost & Latency
    { domain: 'Cost & Latency', antiPattern: 'Real-time API for async/batch needs', pattern: 'Batch API (50% savings) for non-blocking workloads' },
    { domain: 'Cost & Latency', antiPattern: 'Sequential processing of independent items', pattern: 'Parallel subagents, each handling a subset' },
    { domain: 'Prompt Engineering', antiPattern: 'Require developers to click into each finding to read reasoning', pattern: 'Include confidence + reasoning inline with each finding for fast triage' },
    { domain: 'Context Management', antiPattern: 'Progressive summarization loses precise values (amounts, dates)', pattern: 'Extract case facts into persistent block outside summarized history' },
    { domain: 'Agentic Architecture', antiPattern: 'Escalate based on emotional signals (customer frustration)', pattern: 'Escalate when the customer asks for a human, policy has a gap, or the agent makes no progress' },
  ],

  // ---------------------------------------------------------------------------
  // Key Configurations & Flags
  // ---------------------------------------------------------------------------
  configs: [
    // Claude Code CLI Flags
    { category: 'Claude Code CLI', name: '-p / --print', purpose: 'Non-interactive mode', whenToUse: 'CI/CD pipelines' },
    { category: 'Claude Code CLI', name: '--output-format json', purpose: 'JSON output', whenToUse: 'Machine-parseable CI results' },
    { category: 'Claude Code CLI', name: '--json-schema', purpose: 'Enforce output schema', whenToUse: 'Structured CI findings' },
    { category: 'Claude Code CLI', name: '--resume <name>', purpose: 'Resume named session', whenToUse: 'Continue investigation work' },
    { category: 'Claude Code CLI', name: '--max-turns <n>', purpose: 'Limit the agentic turns (print mode only)', whenToUse: 'Stop CI runs that loop' },
    { category: 'Claude Code CLI', name: '--max-budget-usd <n>', purpose: 'Stop at an estimated spend (print mode only)', whenToUse: 'Cost control of automated runs' },
    { category: 'Claude Code CLI', name: '--append-system-prompt', purpose: 'Add text to the default system prompt', whenToUse: 'Extra rules for one run' },
    { category: 'Claude Code CLI', name: '--system-prompt', purpose: 'Replace the whole default system prompt', whenToUse: 'Claude has a different role than coding assistant' },
    // Enforcement
    { category: 'Guidance vs Enforcement', name: 'CLAUDE.md', purpose: 'Context for the model, not enforced', whenToUse: 'Preferences and conventions' },
    { category: 'Guidance vs Enforcement', name: 'permissions.deny', purpose: 'Claude Code blocks matching calls. Order: deny, ask, allow', whenToUse: 'Prohibitions' },
    { category: 'Guidance vs Enforcement', name: 'hooks', purpose: 'Your code runs on lifecycle events; PreToolUse can block a call', whenToUse: 'Actions that must run every time, or checks with own logic' },
    { category: 'Guidance vs Enforcement', name: 'REVIEW.md', purpose: 'Instructions for code review only', whenToUse: 'Tune what the review flags and skips' },
    // tool_choice Options
    { category: 'tool_choice', name: '"auto" (default)', purpose: 'Model may return text or call tool', whenToUse: 'General conversation' },
    { category: 'tool_choice', name: '"any"', purpose: 'Model MUST call a tool (any)', whenToUse: 'Guarantee structured output (not on the newest models)' },
    { category: 'tool_choice', name: '{"type":"tool","name":"X"}', purpose: 'Model MUST call specific tool', whenToUse: 'Enforce pipeline ordering (not on the newest models)' },
    // stop_reason Values
    { category: 'stop_reason', name: '"tool_use"', purpose: 'Model wants to call a tool', whenToUse: 'Execute tool, return result, continue loop' },
    { category: 'stop_reason', name: '"end_turn"', purpose: 'Model is done', whenToUse: 'Terminate loop, return response' },
    { category: 'stop_reason', name: '"max_tokens"', purpose: 'Answer was cut off', whenToUse: 'Raise the limit or continue the answer' },
    { category: 'stop_reason', name: '"pause_turn"', purpose: 'Server-tool loop paused (beyond the exam guide)', whenToUse: 'Send the content back to continue' },
    { category: 'stop_reason', name: '"refusal"', purpose: 'Claude declined (beyond the exam guide)', whenToUse: 'Handle it; do not retry the same request blindly' },
    // Context
    { category: 'Long Sessions', name: '/compact', purpose: 'Summarize the conversation to free context', whenToUse: 'Context is full of verbose discovery output' },
    { category: 'Long Sessions', name: 'Scratchpad file', purpose: 'Key findings saved outside the context', whenToUse: 'Long exploration over many files' },
    { category: 'Long Sessions', name: 'State manifest', purpose: 'Each agent exports its state; the coordinator loads it on resume', whenToUse: 'Crash recovery of multi-agent runs' },
    // CLAUDE.md Hierarchy
    { category: 'CLAUDE.md Hierarchy', name: '~/.claude/CLAUDE.md', purpose: 'User-level (personal, not version controlled)', whenToUse: 'Personal preferences' },
    { category: 'CLAUDE.md Hierarchy', name: '.claude/CLAUDE.md or root CLAUDE.md', purpose: 'Project-level (shared via VCS)', whenToUse: 'Team conventions and standards' },
    { category: 'CLAUDE.md Hierarchy', name: 'Subdirectory CLAUDE.md', purpose: 'Directory-level (local context)', whenToUse: 'Package-specific instructions' },
    { category: 'CLAUDE.md Hierarchy', name: '.claude/rules/*.md', purpose: 'Path-scoped rules (conditional on paths frontmatter)', whenToUse: 'File-type specific conventions' },
    // MCP Server Scoping
    { category: 'MCP Scoping', name: '.mcp.json', purpose: 'Project-level (shared, version controlled)', whenToUse: 'Team tooling' },
    { category: 'MCP Scoping', name: '~/.claude.json', purpose: 'User-level (personal)', whenToUse: 'Personal/experimental servers' },
    { category: 'MCP Scoping', name: 'local scope (default)', purpose: 'Private, only this project (beyond the exam guide)', whenToUse: 'Experiments and private credentials' },
    // Skill/Command Locations
    { category: 'Skills & Commands', name: '.claude/commands/', purpose: 'Project-scoped commands (shared via VCS)', whenToUse: 'Team-wide slash commands' },
    { category: 'Skills & Commands', name: '~/.claude/commands/', purpose: 'User-scoped commands (personal)', whenToUse: 'Personal slash commands' },
    { category: 'Skills & Commands', name: '.claude/skills/<name>/SKILL.md', purpose: 'Project-scoped skills', whenToUse: 'On-demand specialized tasks' },
    // Skill Frontmatter
    { category: 'Skill Frontmatter', name: 'context: fork', purpose: 'Isolate skill output from main conversation', whenToUse: 'Verbose/exploratory skills' },
    { category: 'Skill Frontmatter', name: 'allowed-tools', purpose: 'Exam wording: restrict tool access. In practice: pre-approve tools (no permission prompt)', whenToUse: 'Skills with known safe tools; to block, use disallowed-tools or deny rules' },
    { category: 'Skill Frontmatter', name: 'argument-hint', purpose: 'Autocomplete hint for expected arguments (not enforced)', whenToUse: 'Skills that take arguments' },
    // MCP Error Response
    { category: 'MCP Error Response', name: 'isError: true', purpose: 'Signal tool failure to agent', whenToUse: 'Any tool error' },
    { category: 'MCP Error Response', name: 'errorCategory', purpose: 'Classify error type (transient|validation|business|permission)', whenToUse: 'Enable appropriate recovery' },
    { category: 'MCP Error Response', name: 'isRetryable', purpose: 'Indicate if retry is appropriate', whenToUse: 'Prevent wasted retries on permanent failures' },
    // Batch API
    { category: 'Batch API', name: 'Message Batches API', purpose: '50% cost savings, up to 24-hour processing window', whenToUse: 'Overnight reports, weekly audits, nightly processing' },
    { category: 'Batch API', name: 'custom_id', purpose: 'Correlate batch request/response pairs', whenToUse: 'Track individual items in batch results' },
    { category: 'CLI Flags', name: '--output-format json + --json-schema', purpose: 'Enforce structured findings output for CI parsing', whenToUse: 'Automated PR review pipelines that post inline comments' },
  ],

  // ---------------------------------------------------------------------------
  // Architect Reference Matrix
  // ---------------------------------------------------------------------------
  matrix: {
    constraints: ['Token Bloat', 'Latency', 'Compliance/Control', 'Accuracy'],
    domains: ['Data Extraction', 'Customer Support', 'Dev Productivity', 'Multi-Agent'],
    cells: {
      'Token Bloat:Data Extraction': '—',
      'Token Bloat:Customer Support': 'Filter Stale Results',
      'Token Bloat:Dev Productivity': 'Scratchpad File',
      'Token Bloat:Multi-Agent': 'Shared Vector Store',
      'Latency:Data Extraction': 'Batch Routing',
      'Latency:Customer Support': '—',
      'Latency:Dev Productivity': '—',
      'Latency:Multi-Agent': 'Parallelization & Caching',
      'Compliance/Control:Data Extraction': '—',
      'Compliance/Control:Customer Support': 'App-Layer Intercepts',
      'Compliance/Control:Dev Productivity': '—',
      'Compliance/Control:Multi-Agent': 'tool_choice Enforcement',
      'Accuracy:Data Extraction': 'Schema Redundancy',
      'Accuracy:Customer Support': '—',
      'Accuracy:Dev Productivity': 'Granular MCP Tools',
      'Accuracy:Multi-Agent': 'Structured Intermediates',
    },
    hierarchyOfConstraints: [
      { constraint: 'Latency', mitigatedBy: 'Parallelization & Caching' },
      { constraint: 'Accuracy', mitigatedBy: 'Structured Intermediates & Few-Shot Prompts' },
      { constraint: 'Cost', mitigatedBy: 'Batch APIs & Context Pruning' },
      { constraint: 'Compliance', mitigatedBy: 'Application-Layer Intercepts (NOT Prompts)' },
    ],
    productionBlueprint: {
      layers: [
        'User -> Pattern Router -> [Real-time | Batch]',
        'Execution Layer: Granular Tools + Application Intercepts (Validation, Policy, Schema)',
        'State Management: Pruning Logic + Shared Vector Store',
        'Synthesis: Result Aggregation, Formatting, Delivery',
      ],
      principles: [
        'Intelligence at the edges (routing)',
        'Strict typing in the middle (schemas)',
        'Application intercepts guarding the core (compliance)',
        'Shared memory sustaining the lifecycle (state)',
      ],
    },
  },

  // ---------------------------------------------------------------------------
  // Community Tips
  // ---------------------------------------------------------------------------
  communityTips: [
    {
      category: 'Exam Nature',
      points: [
        'Exam tests application over memorization — you must know WHY you\'d choose a specific architecture',
        'Questions are scenario-based, testing practical judgment about trade-offs',
        'Strictly proctored (camera, mic, screen sharing) — no tabs open, no Claude assistance',
        'Currently requires Anthropic Partner company access (may change)',
      ],
    },
    {
      category: 'Study Approach That Worked',
      points: [
        '"Spent a few focused days going really deep into the architecture patterns"',
        '"Drilled about 60 highly specific scenario questions to make sure I had all the edge cases down"',
        '"Focused heavily on practical application and architectural patterns"',
        '"Rigorous scenario-based practice questions covering MCP tool use, context window optimization, and Human-in-the-Loop workflows"',
      ],
    },
    {
      category: 'Key Topics Highlighted',
      points: [
        'Prompt engineering for tool use',
        'Managing context windows efficiently',
        'Human-in-the-Loop workflows',
        'Data extraction failure mitigation',
        'Context window limits management without burning through token costs',
        'Cost vs latency design choices',
        'MCP (Model Context Protocol)',
        'API routing for cost/latency',
        'Structuring JSON to prevent hallucinations',
      ],
    },
    {
      category: 'Most Valuable Takeaway',
      points: [
        '"Even if you can\'t take the exam, all the study materials on the Anthropic Academy are FREE and public."',
      ],
    },
    {
      category: 'Study Resources',
      points: [
        'Anthropic Academy (Skilljar) — free courses',
        'The Architect\'s Playbook (diagrams embedded in Domain pages)',
        'Exam Guide (PDF)',
        'Claude Cookbooks (GitHub)',
        'Hands-on building experience with Claude APIs, Agent SDK, Claude Code, and MCP',
      ],
    },
    {
      category: 'What the Exam Forces You to Learn',
      points: [
        'Building reliable, cost-effective, and scalable agentic systems',
        'Edge cases in data extraction and context management',
        'Understanding the difference between prompt-based and programmatic enforcement',
        'Production architecture trade-offs (not just prototyping)',
      ],
    },
  ],
};
