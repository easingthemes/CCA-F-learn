import { examNotes } from './examNotes';

export const scenarios = [
  // ---------------------------------------------------------------------------
  // S1: Customer Support Resolution Agent
  // ---------------------------------------------------------------------------
  {
    id: 's1',
    name: 'Customer Support Resolution Agent',
    examNotes: [examNotes.stopReasons],
    domains: ['d1', 'd2', 'd5'],
    context: 'Building a customer support resolution agent using Claude Agent SDK. Handles high-ambiguity requests (returns, billing disputes, account issues) via MCP tools: get_customer, lookup_order, process_refund, escalate_to_human. Target: 80%+ first-contact resolution while knowing when to escalate.',
    keyConcepts: [
      {
        title: 'Escalation Handoff',
        points: [
          '"I want a human NOW" -> honor immediately, don\'t ask for clarification',
          'Complex policy issue -> gather context first (get_customer), then structured handoff',
          'Handoff payload: {customer_id, root_cause, amount, recommended_action} — NOT raw transcripts',
        ],
      },
      {
        title: 'Compliance Enforcement',
        points: [
          'Refund thresholds -> use application-layer hooks, NOT prompt instructions',
          'Emphatic prompts ("NEVER process >$500") still yield ~3% failure rate',
          'PreToolUse hooks (permissionDecision: "deny") for deterministic blocking of policy-violating tool calls; PostToolUse runs after the tool, too late to block',
        ],
      },
      {
        title: 'Context Window Management',
        points: [
          'Filter stale tool_use/tool_result pairs when resuming async sessions',
          'Prune verbose API responses (40+ fields -> only relevant 4-5 fields)',
          'Summarize resolved issues; keep full history only for active issue',
        ],
      },
      {
        title: 'Escalation vs Clarification',
        points: [
          'Escalate: customer asks for a human, policy is silent, or no progress is possible',
          'Do not escalate because of an angry tone or a low self-reported confidence score',
          'Frustrated customer with a simple issue: acknowledge, offer the fix, escalate if they ask again',
          'Several matching customers: ask for another identifier',
        ],
      },
      {
        title: 'Multi-Step Workflow Enforcement',
        points: [
          'Block process_refund until get_customer has returned verified customer ID',
          'Decompose multi-concern requests -> investigate each -> synthesize unified resolution',
        ],
      },
    ],
    checklist: [
      { text: 'Understand PreToolUse hooks for blocking (compliance) vs PostToolUse hooks for transforming results', checked: false },
      { text: 'Know when to use hooks vs prompts for enforcement', checked: false },
      { text: 'Practice structured handoff summary design', checked: false },
      { text: 'Understand context pruning strategies for long support sessions', checked: false },
      { text: 'Know the agentic loop lifecycle (stop_reason handling)', checked: false },
      { text: 'Several matching customers: ask for another identifier, do not guess', checked: false },
      { text: 'Case facts block that survives summaries and sliding windows', checked: false },
    ],
  },

  // ---------------------------------------------------------------------------
  // S2: Code Generation with Claude Code
  // ---------------------------------------------------------------------------
  {
    id: 's2',
    name: 'Code Generation with Claude Code',
    examNotes: [examNotes.memoryCommand, examNotes.allowedTools, examNotes.argumentHint],
    domains: ['d3', 'd5'],
    context: 'Using Claude Code to accelerate software development. Team uses it for code generation, refactoring, debugging, and documentation. Need to integrate into development workflow with custom slash commands, CLAUDE.md configurations, and plan mode vs direct execution decisions.',
    keyConcepts: [
      {
        title: 'CLAUDE.md Configuration',
        points: [
          'Hierarchy: user-level (~/.claude/CLAUDE.md) -> project-level (.claude/CLAUDE.md) -> directory-level',
          '@import for modular standards inclusion',
          '.claude/rules/ with YAML frontmatter paths for conditional loading',
          'Path-scoped rules > directory CLAUDE.md for cross-directory conventions',
        ],
      },
      {
        title: 'Custom Commands & Skills',
        points: [
          '.claude/commands/ (project, shared via VCS) vs ~/.claude/commands/ (personal)',
          'Skills with frontmatter: context: fork, allowed-tools, argument-hint',
          'context: fork isolates verbose output from main session',
        ],
      },
      {
        title: 'Guidance vs Enforcement (new in v1.2)',
        points: [
          'Preference -> CLAUDE.md',
          'Prohibition -> permission deny rule in settings',
          'Must run every time -> hook',
        ],
      },
      {
        title: 'Plan Mode vs Direct Execution',
        points: [
          'Plan mode: architectural decisions, multi-file changes, 45+ files, library migrations',
          'Direct execution: single-file bug fix, add validation check, clear-scope changes',
          'Combine: plan mode for investigation -> direct execution for implementation',
        ],
      },
      {
        title: 'Iterative Refinement',
        points: [
          'Test-driven: write tests first -> iterate sharing failures',
          'Concrete I/O examples > prose descriptions',
          'Interview pattern for unfamiliar domains',
        ],
      },
    ],
    checklist: [
      { text: 'Know CLAUDE.md hierarchy and scoping rules', checked: false },
      { text: 'Understand @import and .claude/rules/ path-scoping', checked: false },
      { text: 'When to use plan mode vs direct execution (clear decision criteria)', checked: false },
      { text: 'Custom commands vs skills (when to use each)', checked: false },
      { text: 'Iterative refinement techniques (test-driven, interview pattern)', checked: false },
      { text: 'CLAUDE.md vs permission rules vs hooks (preference, prohibition, must run every time)', checked: false },
    ],
  },

  // ---------------------------------------------------------------------------
  // S3: Multi-Agent Research System
  // ---------------------------------------------------------------------------
  {
    id: 's3',
    name: 'Multi-Agent Research System',
    examNotes: [examNotes.agentTool],
    domains: ['d1', 'd2', 'd5'],
    context: 'Building a multi-agent research system using Claude Agent SDK. A coordinator delegates to specialized subagents: web search, document analysis, synthesis, and report generation. System produces comprehensive, cited reports.',
    keyConcepts: [
      {
        title: 'Coordinator-Subagent Architecture',
        points: [
          'Hub-and-spoke: coordinator manages ALL communication, error handling, information routing',
          'Subagents operate with isolated context (no automatic inheritance)',
          'Dynamic subagent selection based on query complexity',
          'Iterative refinement loops: evaluate synthesis -> re-delegate with targeted queries',
        ],
      },
      {
        title: 'Context Passing',
        points: [
          'Include COMPLETE findings in subagent prompts (not references to prior conversations)',
          'Structured data formats: separate content from metadata (source URLs, page numbers)',
          'Spawn parallel subagents via multiple Task calls in single coordinator response',
        ],
      },
      {
        title: 'Goal-Oriented Delegation',
        points: [
          'Specify research goals and quality criteria, NOT step-by-step procedures',
          'Let specialized subagents determine their own strategy',
          'Procedural micromanagement -> rigid failures; goal-oriented -> adaptable results',
        ],
      },
      {
        title: 'Shared Memory & Intermediates',
        points: [
          'Anti-pattern: daisy-chaining full conversation logs (exponential token costs)',
          'Pattern: shared vector store for subagent outputs; subsequent agents retrieve via semantic search',
          'Structured intermediate representations: standardize outputs to common format (claim, evidence, source, confidence)',
          'Citation rule: all subagents output structured claim-source mappings',
        ],
      },
      {
        title: 'Errors & Provenance',
        points: [
          'Failed source: return failure type, attempted query, partial results and alternatives',
          'Access failure (maybe retry) is not the same as a valid empty result',
          'Conflicting numbers from good sources: keep both, with source and date',
          'Final report marks well-supported findings, contested findings and coverage gaps',
        ],
      },
      {
        title: 'Parallelization & Caching',
        points: [
          'Parallel subagents for independent data (e.g., 12 legal precedents)',
          'Prompt caching helps when a large prefix repeats (the exam only expects you to know it exists)',
          'Reduces latency from 180s (sequential) to ~30s (parallel)',
        ],
      },
    ],
    checklist: [
      { text: 'Hub-and-spoke architecture principles', checked: false },
      { text: 'Context passing best practices (complete findings, structured formats)', checked: false },
      { text: 'Goal-oriented vs procedural delegation trade-offs', checked: false },
      { text: 'Shared vector store pattern for multi-agent state', checked: false },
      { text: 'Parallelization strategies and when to apply', checked: false },
      { text: 'Prompt caching: know that it exists (details are out of scope)', checked: false },
      { text: 'Error propagation: structured context, local recovery, partial results', checked: false },
      { text: 'Provenance: claim-source mappings, conflicting values, dates', checked: false },
    ],
  },

  // ---------------------------------------------------------------------------
  // S4: Developer Productivity with Claude
  // ---------------------------------------------------------------------------
  {
    id: 's4',
    name: 'Developer Productivity with Claude',
    examNotes: [examNotes.searchTools, examNotes.mcpScopes],
    domains: ['d2', 'd3', 'd1'],
    context: 'Building developer productivity tools using Claude Agent SDK. Agent helps engineers explore unfamiliar codebases, understand legacy systems, generate boilerplate, and automate repetitive tasks. Uses built-in tools (Read, Write, Bash, Grep, Glob) and integrates with MCP servers.',
    keyConcepts: [
      {
        title: 'Directed Codebase Exploration',
        points: [
          'Anti-pattern: sequentially reading all files (context-heavy, inefficient)',
          'Pattern: start broad (Grep for entry points) -> trace specific implementations -> dynamically generate subtasks',
          'For new engineers (800+ files): read CLAUDE.md/README first, ask human for priority files',
          'For intermittent bugs: dynamically generate investigation subtasks based on each step\'s discoveries',
        ],
      },
      {
        title: 'Built-in Tool Selection',
        points: [
          'Grep: content search (function names, error messages, imports)',
          'Glob: file pattern matching (**/*.test.tsx)',
          'Read/Write: full file operations',
          'Edit: targeted modifications with unique text matching',
          'When Edit fails -> Read + Write fallback',
        ],
      },
      {
        title: 'MCP Tool Specificity',
        points: [
          'Broad tools alongside built-in Grep -> agent defaults to Grep',
          'Split: analyze_dependencies -> list_imports, resolve_transitive_deps, detect_circular_deps',
          'Enhance MCP descriptions to explain when to prefer them over built-in tools',
        ],
      },
      {
        title: 'The Scratchpad Pattern',
        points: [
          'Extended sessions (30+ mins) -> token bloat -> inconsistent answers',
          'Agent maintains scratchpad.md: key findings, architectural maps, decisions',
          'References this structured file for subsequent questions',
        ],
      },
    ],
    checklist: [
      { text: 'Know which built-in tool to use for each task type', checked: false },
      { text: 'Understand directed codebase exploration strategy', checked: false },
      { text: 'MCP tool specificity patterns (splitting broad tools)', checked: false },
      { text: 'Scratchpad pattern for extended exploration sessions', checked: false },
      { text: 'Session resumption strategies (when to resume vs start fresh)', checked: false },
      { text: 'Crash recovery with state manifests, and when to use /compact', checked: false },
    ],
  },

  // ---------------------------------------------------------------------------
  // S5: Claude Code for Continuous Integration
  // ---------------------------------------------------------------------------
  {
    id: 's5',
    name: 'Claude Code for Continuous Integration',
    domains: ['d3', 'd4'],
    context: 'Integrating Claude Code into CI/CD pipeline. System runs automated code reviews, generates test cases, and provides feedback on pull requests. Need to design prompts that provide actionable feedback and minimize false positives.',
    keyConcepts: [
      {
        title: 'CI Integration Mechanics',
        points: [
          '-p (or --print) flag: non-interactive mode, prevents input hangs',
          '--output-format json + --json-schema: machine-parseable structured findings',
          'Session context isolation: generator session should NOT review its own code (biased)',
          'Use independent Claude instance for review',
        ],
      },
      {
        title: 'Run Limits & Review Instructions (new in v1.2)',
        points: [
          '--max-turns and --max-budget-usd: Claude Code stops a runaway run itself',
          '--append-system-prompt adds to the default prompt; --system-prompt replaces it',
          'REVIEW.md: what the code review flags and skips; CLAUDE.md: context for every task',
        ],
      },
      {
        title: 'Prompt Design for Reviews',
        points: [
          'Explicit criteria > vague "be conservative" instructions',
          'Define which issues to report (bugs, security) vs skip (minor style, local patterns)',
          'Concrete code examples for each severity level -> consistent classification',
          'Temporarily disable high false-positive categories while improving prompts',
        ],
      },
      {
        title: 'Multi-Pass Review Architecture',
        points: [
          'Per-file local analysis passes + cross-file integration pass',
          'Avoids attention dilution and contradictory findings',
          'Self-review is less effective than independent instance review',
        ],
      },
      {
        title: 'Context Management in CI',
        points: [
          'CLAUDE.md provides testing standards, fixture conventions, review criteria',
          'Include prior review findings when re-running (avoid duplicate comments)',
          'Provide existing test files to avoid suggesting duplicate scenarios',
        ],
      },
      {
        title: 'Few-Shot Prompting for Consistency',
        points: [
          'Include examples demonstrating desired output format (location, issue, severity, fix)',
          'Examples distinguishing acceptable patterns from genuine issues',
          'Examples showing reasoning for ambiguous case handling',
        ],
      },
    ],
    checklist: [
      { text: 'Know CLI flags for CI: -p, --output-format json, --json-schema', checked: false },
      { text: 'Session isolation for code review (why same-session review is biased)', checked: false },
      { text: 'Explicit review criteria design (categories, severity levels, examples)', checked: false },
      { text: 'Multi-pass review architecture (per-file + integration pass)', checked: false },
      { text: 'Feedback loop design for reducing false positives', checked: false },
      { text: 'Run limits (--max-turns, --max-budget-usd) and system prompt flags', checked: false },
      { text: 'REVIEW.md vs CLAUDE.md for review instructions', checked: false },
    ],
  },

  // ---------------------------------------------------------------------------
  // S6: Structured Data Extraction
  // ---------------------------------------------------------------------------
  {
    id: 's6',
    name: 'Structured Data Extraction',
    examNotes: [examNotes.strictSchema, examNotes.forcedToolChoice],
    domains: ['d4', 'd5'],
    context: 'Building a structured data extraction system using Claude. Extracts information from unstructured documents, validates output with JSON schemas, maintains high accuracy. Must handle edge cases gracefully and integrate with downstream systems.',
    keyConcepts: [
      {
        title: 'JSON Schema Design',
        points: [
          'tool_use with JSON schemas = most reliable for guaranteed schema-compliant output',
          'Strict schemas eliminate syntax errors but NOT semantic errors',
          'Required vs optional fields: use optional (nullable) when source may lack info (prevents fabrication)',
          'Enum with "other" + detail string field > fragile enum expansion',
          'Data Evolution Rule: amended fields should capture multiple values with source + effective_date',
        ],
      },
      {
        title: 'Tool Choice Configuration',
        points: [
          'tool_choice: "auto" -> may return text instead of structured output',
          'tool_choice: "any" -> must call a tool, can choose which',
          'Forced: {"type": "tool", "name": "extract_metadata"} -> ensures specific extraction first',
          'Use forced tool choice for pipeline ordering (extract before enrich)',
        ],
      },
      {
        title: 'Validation & Self-Correction',
        points: [
          'Schema redundancy: extract calculated_total alongside stated_total',
          'Flag for human review when calculated_total != stated_total',
          'Retry-with-error-feedback: append specific validation errors on retry',
          'Retries INEFFECTIVE for missing information (only works for format/structural errors)',
          'detected_pattern field for systematic false positive analysis',
        ],
      },
      {
        title: 'Null Handling & Hallucination Prevention',
        points: [
          'Explicit "return null if not directly stated" instructions',
          'Few-shot examples showing correct null extraction',
          'Don\'t rely on temperature 0 alone for format consistency — use few-shot examples',
        ],
      },
      {
        title: 'Human Review & Calibration',
        points: [
          '97% overall accuracy can hide a bad document type or field: measure per segment',
          'Field-level confidence scores, with thresholds set on a labeled validation set',
          'Stratified random samples of high-confidence results find new error patterns',
          'Send low-confidence and contradictory documents to reviewers first',
        ],
      },
      {
        title: 'Batch Processing',
        points: [
          'Batch API: 50% cost savings, 24-hour window, no latency SLA',
          'For: overnight reports, weekly audits, nightly processing',
          'NOT for: blocking pre-merge checks',
          'No multi-turn tool calling in batch API',
          'custom_id for correlating batch request/response pairs',
          'Refine prompts on sample set before full batch processing',
        ],
      },
      {
        title: 'Cost & SLA Routing',
        points: [
          'Never default to real-time for asynchronous needs',
          'Urgent exceptions -> Real-time Messages API (high cost, instant)',
          'Standard workflows -> Message Batches API (50% savings)',
          'Continuous arrival (30h SLA) -> submit batches every 6 hours',
        ],
      },
    ],
    checklist: [
      { text: 'JSON schema design patterns (optional fields, resilient enums, redundancy)', checked: false },
      { text: 'tool_choice options and when to use each', checked: false },
      { text: 'Self-correction validation flows (calculated vs stated totals)', checked: false },
      { text: 'Retry effectiveness: format errors (yes) vs missing info (no)', checked: false },
      { text: 'Batch API constraints and cost optimization', checked: false },
      { text: 'Null handling and hallucination prevention techniques', checked: false },
      { text: 'Human review: field-level confidence, labeled validation set, stratified sampling', checked: false },
    ],
  },
];
