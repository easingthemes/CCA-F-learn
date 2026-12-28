export const domains = [
  // ---------------------------------------------------------------------------
  // Domain 1: Agentic Architecture & Orchestration (27%)
  // ---------------------------------------------------------------------------
  {
    id: 'd1',
    name: 'Agentic Architecture & Orchestration',
    weight: 27,
    color: '#e88c30',
    taskStatements: [
      {
        id: '1.1',
        title: 'Design and implement agentic loops for autonomous task execution',
        status: 'pending',
        knowledge: [
          'Agentic loop lifecycle: send request -> inspect stop_reason -> execute tools -> return results',
          'stop_reason: "tool_use" = continue loop; stop_reason: "end_turn" = terminate',
          'Tool results appended to conversation history for model reasoning',
          'Model-driven decision-making (Claude picks tools) vs pre-configured decision trees',
        ],
        skills: [],
        antiPatterns: [
          'Parsing natural language to determine loop termination',
          'Setting arbitrary iteration caps as primary stopping mechanism',
          'Checking assistant text content as completion indicator',
        ],
        myProjectRefs: [
          'KI-Bundestag: while(running) { runDay(); checkLimits(); sleep(); } daily loop',
        ],
      },
      {
        id: '1.2',
        title: 'Orchestrate multi-agent systems with coordinator-subagent patterns',
        status: 'pending',
        knowledge: [
          'Hub-and-spoke: coordinator manages ALL inter-subagent communication',
          'Subagents have isolated context — no automatic inheritance',
          'Coordinator role: task decomposition, delegation, result aggregation',
          'Risk: overly narrow decomposition leads to incomplete coverage',
          'Multi-concern request handling: decompose into distinct concerns, investigate in parallel with shared customer context, synthesize unified resolution',
          'Sequential investigation of multi-concern requests causes redundant data fetching — parallelize with shared context instead',
        ],
        skills: [
          'Dynamic subagent selection based on query complexity (not always full pipeline)',
          'Partition research scope to minimize duplication',
          'Iterative refinement loops (evaluate -> re-delegate -> re-invoke)',
          'Route ALL communication through coordinator for observability',
          'Prompt agent to batch related tool requests per turn; return all results together before next API call to reduce round-trips',
        ],
        antiPatterns: [
          'Full pipeline for every query',
          'Step-by-step procedural instructions to subagents',
        ],
        myProjectRefs: [
          'DX Plugins: dx-req-all, dx-step-all, dx-bug-all coordinator skills',
          'KI-Bundestag: Haiku (daily ops) + Sonnet (synthesis) + Grok (alternative) model tiering',
        ],
        quizRefs: [
          { section: 's1', question: 4, label: 'S1:Q4 — Complex request decomposition and parallel investigation' },
          { section: 's3', question: 2, label: 'S3:Q2 — Reducing synthesis agent token input from 155K to 50K' },
          { section: 's3', question: 8, label: 'S3:Q8 — Coordinator delegation to specialized subagents' },
        ],
      },
      {
        id: '1.3',
        title: 'Configure subagent invocation, context passing, and spawning',
        status: 'pending',
        knowledge: [
          'Task tool for spawning subagents; allowedTools must include "Task"',
          'Subagent context must be explicitly provided in prompt (no auto-inherit)',
          'AgentDefinition config: descriptions, system prompts, tool restrictions',
          'fork_session for divergent approaches from shared baseline',
        ],
        skills: [
          'Include complete findings in subagent prompts (not references)',
          'Structured data formats to separate content from metadata',
          'Spawn parallel subagents via multiple Task calls in single response',
          'Goal-oriented delegation > step-by-step procedural instructions',
        ],
        antiPatterns: [
          'Daisy-chain full conversation logs between subagents',
        ],
        myProjectRefs: [
          'DX Plugins: agents require full prefixed names (dx-dev-experience:dx-code-reviewer), short names fail silently',
          'DX Plugins: executor agent has restricted tool access (no MCP, no Task spawning)',
        ],
      },
      {
        id: '1.4',
        title: 'Implement multi-step workflows with enforcement and handoff patterns',
        status: 'pending',
        knowledge: [
          'Programmatic enforcement (hooks, prerequisite gates) vs prompt-based guidance',
          'Deterministic compliance needs -> use hooks, NOT prompts (prompts have non-zero failure rate)',
          'Structured handoff protocols: customer ID, root cause, amount, recommended action',
          'Escalation triggers: policy gaps (guidelines silent on request), information conflicts (contradictory authoritative sources), exceeded authority (actions beyond agent scope)',
        ],
        skills: [
          'Block downstream tools until prerequisites complete (e.g., block process_refund until get_customer returns)',
          'Decompose multi-concern requests -> investigate each -> synthesize unified resolution',
          'Compile structured summaries for human escalation (not raw transcripts)',
          'Design escalation decision framework: policy-based (gap in guidelines → human), request-based (customer asks for a human → human), progress-based (agent is stuck → human). Multi-concern requests → decompose, not escalate',
        ],
        antiPatterns: [
          'Emphatic prompts for compliance ("NEVER do X")',
          'Raw transcript dumps for escalation',
          'Escalating on self-reported confidence or customer sentiment (both are unreliable proxies for case complexity)',
        ],
        myProjectRefs: [
          'DX Plugins: PreToolUse hook blocks commits on main/master, enforces feature/* naming',
          'DX Plugins: Stop hook blocks exit if plan steps abandoned or secrets detected',
        ],
        quizRefs: [
          { section: 's1', question: 15, label: 'S1:Q15 — When to escalate: policy gaps vs available data' },
        ],
      },
      {
        id: '1.5',
        title: 'Apply Agent SDK hooks for tool call interception and data normalization',
        status: 'pending',
        knowledge: [
          'PostToolUse hooks: intercept results for transformation before model processes',
          'Hooks can enforce compliance rules (e.g., block refunds above threshold)',
          'Hooks = deterministic guarantees; Prompts = probabilistic compliance',
        ],
        skills: [
          'PostToolUse hooks to normalize data formats (Unix timestamps, ISO 8601, status codes)',
          'Interception hooks that block policy-violating actions -> redirect to escalation',
          'Choose hooks over prompts when business rules require guaranteed compliance',
        ],
        antiPatterns: [],
        myProjectRefs: [
          'DX Plugins: 8 hooks across 4 types — SessionStart, PreToolUse, PostToolUse, Stop — with three profiles (minimal/standard/strict)',
          'DX Plugins: PostToolUse validates plugin.json edits, prevents corruption',
          'KI-Bundestag: provider circuit breaker with TTL (hooks-equivalent for rate limits)',
        ],
        quizRefs: [
          { section: 's1', question: 9, label: 'S1:Q9 — PostToolUse hook for data format normalization' },
        ],
      },
      {
        id: '1.6',
        title: 'Design task decomposition strategies for complex workflows',
        status: 'pending',
        knowledge: [
          'Fixed sequential pipelines (prompt chaining) vs dynamic adaptive decomposition',
          'Prompt chaining: analyze each file individually -> cross-file integration pass',
          'Adaptive investigation plans: generate subtasks based on discoveries',
        ],
        skills: [
          'Prompt chaining for predictable multi-aspect reviews',
          'Dynamic decomposition for open-ended investigation tasks',
          'Split large code reviews: per-file local analysis + cross-file integration pass',
        ],
        antiPatterns: [],
        myProjectRefs: [
          'KI-Bundestag: 10-stage daily execution (bill pipeline -> party agents -> votes -> economy -> media -> crisis -> elections -> coalitions -> notifications)',
        ],
      },
      {
        id: '1.7',
        title: 'Manage session state, resumption, and forking',
        status: 'pending',
        knowledge: [
          '--resume <session-name> to continue prior conversations',
          'fork_session for parallel exploration branches (A/B testing approaches)',
          'Inform agent about file changes when resuming after modifications',
          'New session with structured summary > resuming with stale tool results',
        ],
        skills: [
          'Named sessions for ongoing investigation work',
          'fork_session for comparing refactoring/testing strategies',
          'When prior context is stale -> start fresh with injected summaries',
          'Inform resumed session about specific file changes for targeted re-analysis',
        ],
        antiPatterns: [],
        myProjectRefs: [],
      },
    ],
    playbookRefs: [
      { page: 5, title: 'Calibrating Human-in-the-Loop: 90% confidence threshold curve', image: '/images/playbook/p5.jpg' },
      { page: 6, title: 'Zero-Tolerance Compliance: 3% prompt failure rate -> app-layer intercepts', image: '/images/playbook/p6.jpg' },
    ],
  },

  // ---------------------------------------------------------------------------
  // Domain 2: Tool Design & MCP Integration (18%)
  // ---------------------------------------------------------------------------
  {
    id: 'd2',
    name: 'Tool Design & MCP Integration',
    weight: 18,
    color: '#1E728C',
    taskStatements: [
      {
        id: '2.1',
        title: 'Design effective tool interfaces with clear descriptions and boundaries',
        status: 'pending',
        knowledge: [
          'Tool descriptions = primary mechanism LLMs use for tool selection',
          'Minimal descriptions -> unreliable selection among similar tools',
          'Ambiguous/overlapping descriptions cause misrouting (e.g., analyze_content vs analyze_document)',
          'System prompt wording can create unintended keyword-sensitive tool associations',
          'Keyword-sensitive instructions in system prompts can override tool descriptions, creating unintended tool selection patterns',
          'Minimal tool descriptions ("Retrieves customer information") leave LLM unable to distinguish similar tools — expand with input formats, example queries, edge cases, and boundaries',
        ],
        skills: [
          'Write descriptions that differentiate purpose, expected inputs/outputs, when to use vs alternatives',
          'Rename tools to eliminate overlap (e.g., analyze_content -> extract_web_results)',
          'Split generic tools into purpose-specific ones (e.g., analyze_document -> extract_data_points, summarize_content, verify_claim_against_source)',
          'Review system prompts for keyword-sensitive instructions overriding tool descriptions',
          'Diagnose tool selection issues: check descriptions first, then system prompt for keyword steering, then few-shot examples for ambiguous cases',
          'Add 4-6 few-shot examples targeting ambiguous scenarios with reasoning for why one tool was chosen over plausible alternatives',
        ],
        antiPatterns: [
          'Broad monolithic tools (analyze_dependencies)',
          'Overlapping tool descriptions',
        ],
        toolDescriptionExamples: [
          { level: 'Simple action', example: 'updateComponent: "Update component properties in AEM"' },
          { level: 'With intelligent behavior', example: 'createPage: "Create a new page in AEM. The resourceType will be automatically extracted from the template structure if not provided."' },
          { level: 'With workflow context + common examples', example: 'startWorkflow: "Start a workflow instance. Common workflows: request_for_activation (publish pages), request_for_deactivation (unpublish pages)."' },
          { level: 'With intelligent fallbacks', example: 'enhancedPageSearch: "Intelligent page search with comprehensive fallback strategies and cross-section search"' },
        ],
        myProjectRefs: [
          'AEM MCP: 51 tools across 10 categories with tool annotations (group, readOnly, complexity) for intelligent agent selection',
          'AEM MCP: 4 MCP resources for upfront catalog discovery (components, sites, templates, workflow models) — resources vs tools distinction',
        ],
        quizRefs: [
          { section: 's1', question: 1, label: 'S1:Q1 — get_customer vs lookup_order tool selection' },
          { section: 's1', question: 6, label: 'S1:Q6 — Keyword steering in system prompts' },
          { section: 's1', question: 8, label: 'S1:Q8 — Few-shot for ambiguous tool selection' },
          { section: 's1', question: 12, label: 'S1:Q12 — Expanding minimal tool descriptions' },
        ],
      },
      {
        id: '2.2',
        title: 'Implement structured error responses for MCP tools',
        status: 'pending',
        knowledge: [
          'MCP isError flag for communicating tool failures to agent',
          'Error types: transient (timeouts), validation (invalid input), business (policy violations), permission',
          'Generic "Operation failed" prevents appropriate recovery decisions',
          'Retryable vs non-retryable — structured metadata prevents wasted retries',
        ],
        skills: [
          'Return structured error metadata: errorCategory, isRetryable, human-readable description',
          'retriable: false + customer-friendly explanations for business rule violations',
          'Local error recovery in subagents for transient failures; propagate only unresolvable errors',
          'Distinguish access failures (need retry) from valid empty results (no matches)',
        ],
        antiPatterns: [
          'Throwing exceptions that crash agent',
          'Returning empty strings on failure',
          'Generic "Operation failed" error responses',
        ],
        myProjectRefs: [
          'AEM MCP: 17 typed error codes with suggestion + alternatives fields for self-healing agent workflows',
          'AEM MCP: recoverable + retryAfter fields, safeExecute() with exponential backoff',
          'AEM MCP: isError: true in MCP response (correct pattern), never throws to crash agent',
          'MoltBook MCP: layered error handling (MCP level, tool level, API level)',
        ],
        quizRefs: [
          { section: 's3', question: 1, label: 'S3:Q1 — Local error recovery vs coordinator escalation' },
          { section: 's3', question: 4, label: 'S3:Q4 — Error propagation with partial results' },
          { section: 's3', question: 5, label: 'S3:Q5 — Timeout and failure metadata in error responses' },
          { section: 's3', question: 7, label: 'S3:Q7 — Distinguishing temporary failures from capability limits' },
        ],
      },
      {
        id: '2.3',
        title: 'Distribute tools appropriately across agents and configure tool choice',
        status: 'pending',
        knowledge: [
          'Too many tools (e.g., 18 instead of 4-5) degrades selection reliability',
          'Agents with out-of-scope tools tend to misuse them',
          'Scoped tool access: only role-relevant tools + limited cross-role tools',
          'tool_choice: "auto", "any", forced ({"type": "tool", "name": "..."})',
        ],
        skills: [
          'Restrict each subagent\'s tools to its role',
          'Replace generic tools with constrained alternatives (e.g., fetch_url -> load_document)',
          'Use tool_choice forced selection to enforce execution order',
          'tool_choice: "any" to guarantee model calls a tool (no conversational text)',
        ],
        antiPatterns: [
          'Too many tools (18+) per agent',
        ],
        myProjectRefs: [
          'DX Plugins: executor agent gets only Read, Write, Edit, Bash, Glob, Grep (NO MCP, NO Task)',
          'DX Plugins: code reviewer (Opus) gets full tool access, file resolver (Haiku) gets minimal tools',
        ],
        quizRefs: [
          { section: 's3', question: 3, label: 'S3:Q3 — Constraining agent tool access to prevent scope creep' },
        ],
      },
      {
        id: '2.4',
        title: 'Integrate MCP servers into Claude Code and agent workflows',
        status: 'pending',
        knowledge: [
          'Project-level .mcp.json for shared team tooling (version controlled)',
          'User-level ~/.claude.json for personal/experimental servers',
          'Environment variable expansion (e.g., ${GITHUB_TOKEN}) for credential management',
          'Tools discovered at connection time, available simultaneously',
          'MCP resources expose content catalogs (issue summaries, schemas) to reduce exploratory calls',
        ],
        skills: [
          'Configure shared MCP servers in project .mcp.json with env var expansion',
          'Personal servers in user-scoped ~/.claude.json',
          'Enhance MCP tool descriptions to prevent agent defaulting to built-in tools',
          'Prefer community MCP servers for standard integrations (e.g., Jira)',
          'Expose content catalogs as MCP resources',
        ],
        antiPatterns: [],
        myProjectRefs: [
          'DX Plugins: multi-level MCP scoping (project .mcp.json + plugin .mcp.json)',
          'DX Plugins: ${AEM_INSTANCES} env var expansion, secrets in settings.local.json (gitignored)',
          'DX Plugins: full tool prefix naming (mcp__plugin_dx-dev-experience_figma__get_screenshot)',
          'MoltBook MCP: per-session API keys via AsyncLocalStorage, API key resolution chain (header -> env var)',
        ],
        quizRefs: [
          { section: 's2', question: 4, label: 'S2:Q4 — MCP server with env var expansion for team credentials' },
        ],
      },
      {
        id: '2.5',
        title: 'Select and apply built-in tools effectively',
        status: 'pending',
        knowledge: [
          'Grep = content search (function names, error messages, import statements)',
          'Glob = file path pattern matching (by name or extension)',
          'Read/Write = full file operations; Edit = targeted modifications (unique text matching)',
          'When Edit fails (non-unique match) -> Read + Write as fallback',
        ],
        skills: [
          'Grep -> find entry points, then Read to follow imports/trace flows',
          'Glob for naming patterns (e.g., **/*.test.tsx)',
          'Build understanding incrementally: Grep first -> Read to trace',
          'Trace function usage: identify exported names -> search across codebase',
        ],
        antiPatterns: [],
        myProjectRefs: [],
      },
    ],
    playbookRefs: [
      { page: 2, title: 'Resilient Schemas: fragile enum expansion vs "other" + detail catch-all', image: '/images/playbook/p2.jpg' },
      { page: 7, title: 'Graceful Tool Failure: isError: true sequence diagram', image: '/images/playbook/p7.jpg' },
      { page: 8, title: 'Forcing Execution Order: tool_choice API code example', image: '/images/playbook/p8.jpg' },
    ],
  },

  // ---------------------------------------------------------------------------
  // Domain 3: Claude Code Configuration & Workflows (20%)
  // ---------------------------------------------------------------------------
  {
    id: 'd3',
    name: 'Claude Code Configuration & Workflows',
    weight: 20,
    color: '#2d308d',
    taskStatements: [
      {
        id: '3.1',
        title: 'Configure CLAUDE.md files with appropriate hierarchy, scoping, and modular organization',
        status: 'pending',
        knowledge: [
          'Hierarchy: user-level (~/.claude/CLAUDE.md), project-level (.claude/CLAUDE.md or root CLAUDE.md), directory-level (subdirectory CLAUDE.md files)',
          'User-level = personal only, not shared via version control',
          'Import external files with @path/to/file to keep CLAUDE.md modular (the exam guide calls this "@import syntax"; there is no literal @import keyword)',
          '.claude/rules/ directory for topic-specific rule files (alternative to monolithic CLAUDE.md)',
        ],
        skills: [
          'Diagnose hierarchy issues (e.g., instructions in user-level instead of project-level)',
          'Use @path/to/file imports to selectively include standards files per package',
          'Split large CLAUDE.md into focused files in .claude/rules/ (e.g., testing.md, api-conventions.md)',
          'Use /memory command to verify loaded memory files',
        ],
        antiPatterns: [],
        myProjectRefs: [
          'DX Plugins: Root CLAUDE.md + Plugin CLAUDE.md + agent memory (.claude/agent-memory/*/MEMORY.md)',
        ],
      },
      {
        id: '3.2',
        title: 'Create and configure custom slash commands and skills',
        status: 'pending',
        knowledge: [
          'Project-scoped commands in .claude/commands/ (shared via VCS)',
          'User-scoped commands in ~/.claude/commands/ (personal)',
          'Skills in .claude/skills/ with SKILL.md files + frontmatter: context: fork, allowed-tools, argument-hint',
          'context: fork isolates skill output from main conversation',
          'Personal skill customization: ~/.claude/skills/ with different names',
        ],
        skills: [
          'Create project commands in .claude/commands/ for team-wide availability',
          'context: fork to isolate verbose/exploratory skill output',
          'allowed-tools in frontmatter — on the exam: "restricts" tool access. In practice: only pre-approves the listed tools; to block tools use disallowed-tools or deny rules',
          'argument-hint to show expected parameters (autocomplete hint only; it does not enforce input)',
          'Choose skills (on-demand) vs CLAUDE.md (always-loaded) based on use case',
        ],
        antiPatterns: [],
        myProjectRefs: [
          'DX Plugins: 76 skills with YAML frontmatter (context: fork, allowed-tools, argument-hint) running across 10 AI platforms',
          'DX Plugins: three-layer override system (rules > config.yaml > plugin defaults), DOT digraph flow control for branching skills',
        ],
        quizRefs: [
          { section: 's2', question: 8, label: 'S2:Q8 — Personal vs project-scoped custom skills' },
          { section: 's2', question: 11, label: 'S2:Q11 — On-demand skill vs always-loaded CLAUDE.md' },
          { section: 's2', question: 12, label: 'S2:Q12 — Project-scoped .claude/commands/ directory' },
          { section: 's2', question: 14, label: 'S2:Q14 — argument-hint, context: fork, allowed-tools frontmatter' },
        ],
      },
      {
        id: '3.3',
        title: 'Apply path-specific rules for conditional convention loading',
        status: 'pending',
        knowledge: [
          '.claude/rules/ files with YAML frontmatter paths field for conditional activation',
          'Path-scoped rules load ONLY when editing matching files (reduces irrelevant context)',
          'Glob-pattern rules > directory-level CLAUDE.md for cross-directory conventions',
        ],
        skills: [
          'Create rules with paths: ["terraform/**/*"] for conditional loading',
          'Use glob patterns for file-type conventions regardless of location (e.g., **/*.test.tsx)',
          'Choose path-specific rules over subdirectory CLAUDE.md when conventions span directories',
        ],
        antiPatterns: [],
        rulePathExamples: [
          { rule: 'accessibility.md', paths: '**/*.html, **/*.scss, **/*.css, **/*.js', enforces: 'WCAG 2.1 AA' },
          { rule: 'fe-javascript.md', paths: '**/frontend/**/*.js', enforces: 'Component lifecycle, no console.log' },
          { rule: 'fe-styles.md', paths: '**/frontend/**/*.scss', enforces: 'Dart Sass, @use/@forward not @import' },
          { rule: 'fe-clientlibs.md', paths: '**/frontend/**, **/clientlibs/**', enforces: 'Build pipeline, Maven deploy' },
          { rule: 'naming.md', paths: '**/*.java, **/*.js, **/*.scss, **/*.html', enforces: 'Cross-stack naming conventions' },
          { rule: 'reuse-first.md', paths: 'All source files', enforces: 'Search commons/utils before creating new' },
          { rule: 'ado-service-hooks.md', paths: '**/*.sh, **/auto-*/**', enforces: 'ADO webhook scoping' },
          { rule: 'audit.md', paths: '**/*.sh, **/scripts/**/*', enforces: 'AWS/Azure audit wrappers' },
          { rule: 'dx-agents.md', paths: 'All files', enforces: 'Agent naming (full prefix required)' },
          { rule: 'qa-basic-auth.md', paths: 'All files', enforces: 'QA/Stage authentication' },
        ],
        myProjectRefs: [
          'DX Plugins: 10 rule files in .claude/rules/ with path-scoped glob patterns',
        ],
      },
      {
        id: '3.4',
        title: 'Determine when to use plan mode vs direct execution',
        status: 'pending',
        knowledge: [
          'Plan mode: complex tasks, large-scale changes, multiple approaches, multi-file modifications',
          'Direct execution: simple, well-scoped changes (single-file bug fix, validation check)',
          'Plan mode enables safe exploration and design before committing',
          'Explore subagent for verbose discovery -> returns summaries -> preserves main context',
        ],
        skills: [
          'Plan mode for: microservice restructuring, library migrations (45+ files), integration approach decisions',
          'Direct execution for: clear-scope bug fixes, single validation additions',
          'Combine plan + direct: plan investigation -> execute the planned approach',
          'Use Explore subagent for verbose discovery to prevent context exhaustion',
        ],
        antiPatterns: [],
        myProjectRefs: [],
      },
      {
        id: '3.5',
        title: 'Apply iterative refinement techniques for progressive improvement',
        status: 'pending',
        knowledge: [
          'Concrete input/output examples beat prose descriptions for consistency',
          'Test-driven iteration: write tests first -> iterate by sharing test failures',
          'Interview pattern: Claude asks clarifying questions before implementing',
          'Provide all interacting issues in one message vs sequential iteration for independent problems',
        ],
        skills: [
          '2-3 concrete I/O examples to clarify transformation requirements',
          'Test suites covering expected behavior, edge cases, performance -> iterate on failures',
          'Interview pattern for unfamiliar domains (cache strategies, failure modes)',
          'Single detailed message for interacting issues; sequential for independent ones',
        ],
        antiPatterns: [],
        myProjectRefs: [],
        quizRefs: [
          { section: 's2', question: 5, label: 'S2:Q5 — Concrete input-output examples for iterative refinement' },
        ],
      },
      {
        id: '3.6',
        title: 'Integrate Claude Code into CI/CD pipelines',
        status: 'pending',
        knowledge: [
          '-p (or --print) flag for non-interactive mode in automated pipelines',
          '--output-format json + --json-schema for structured output in CI',
          'CLAUDE.md provides project context (testing standards, review criteria) to CI-invoked Claude',
          'Session context isolation: separate session for review (generator context biases review)',
          '--output-format json with --json-schema enforces structured findings at CLI level for automated inline PR comment posting',
          'Multi-pass review: per-file analysis for local issues + separate integration-focused pass for cross-file data flow',
        ],
        skills: [
          '-p flag prevents interactive input hangs in CI',
          '--output-format json with --json-schema for machine-parseable findings',
          'Include prior review findings when re-running after new commits (avoid duplicate comments)',
          'Provide existing test files so test generation doesn\'t suggest duplicate scenarios',
          'Document testing standards, criteria, and fixtures in CLAUDE.md for CI runs',
        ],
        antiPatterns: [],
        myProjectRefs: [
          'DX Plugins: dx-automation plugin (11 skills) runs Claude Code agents as ADO pipelines — fully autonomous 24/7 PR review, bug fixing, QA',
        ],
        quizRefs: [
          { section: 's5', question: 6, label: 'S5:Q6 — --output-format json + --json-schema for CI' },
          { section: 's5', question: 8, label: 'S5:Q8 — -p flag for non-interactive pipeline mode' },
          { section: 's5', question: 15, label: 'S5:Q15 — Multi-pass review: per-file + cross-file integration' },
        ],
      },
    ],
    playbookRefs: [],
  },

  // ---------------------------------------------------------------------------
  // Domain 4: Prompt Engineering & Structured Output (20%)
  // ---------------------------------------------------------------------------
  {
    id: 'd4',
    name: 'Prompt Engineering & Structured Output',
    weight: 20,
    color: '#7b1fa2',
    taskStatements: [
      {
        id: '4.1',
        title: 'Design prompts with explicit criteria to improve precision and reduce false positives',
        status: 'pending',
        knowledge: [
          'Explicit criteria > vague instructions ("flag when behavior contradicts code" vs "check that comments are accurate")',
          '"Be conservative" / "only report high-confidence findings" fails -> use specific categorical criteria',
          'High false positive rates undermine confidence even in accurate categories',
        ],
        skills: [
          'Write specific review criteria: which issues to report (bugs, security) vs skip (minor style, local patterns)',
          'Temporarily disable high false-positive categories while improving prompts',
          'Define explicit severity criteria with concrete code examples for each level',
        ],
        antiPatterns: [
          '"Be conservative" / "report high-confidence only" (vague instructions)',
        ],
        myProjectRefs: [
          'KI-Bundestag: 20-rule system prompt with explicit constraint numbers (budget +/-1B, unemployment +/-0.1%)',
        ],
      },
      {
        id: '4.2',
        title: 'Apply few-shot prompting to improve output consistency and quality',
        status: 'pending',
        knowledge: [
          'Few-shot examples are THE most effective technique for consistent formatting',
          'Demonstrate ambiguous-case handling (tool selection, coverage gaps)',
          'Enable model to generalize judgment to novel patterns (not just match pre-specified cases)',
          'Reduce hallucination in extraction tasks (informal measurements, varied document structures)',
          'Few-shot examples are more effective than detailed prose instructions when output format is inconsistent — concrete examples outperform abstract rules for nuanced classification',
          'For severity calibration: include explicit criteria with concrete code examples for each severity level, not just category labels',
        ],
        skills: [
          '2-4 targeted examples for ambiguous scenarios showing reasoning for choices',
          'Examples demonstrating specific output format (location, issue, severity, fix)',
          'Examples distinguishing acceptable patterns from genuine issues',
          'Examples showing correct handling of varied document structures',
          'Examples showing correct extraction from documents with empty/null required fields',
          'Include 3-4 examples showing exact desired format (issue, location, specific fix) when instructions alone produce variable results',
          'For false positive management: disable high-FP categories (style, docs) while improving prompts; keep high-precision categories (security, correctness) active to maintain developer trust',
        ],
        antiPatterns: [
          'Rely on temperature 0 alone for format consistency',
        ],
        myProjectRefs: [
          'KI-Bundestag: system prompt with 20 numbered rules, impact constraint values, action type schemas with example values',
        ],
        quizRefs: [
          { section: 's5', question: 2, label: 'S5:Q2 — Explicit criteria vs vague "check comments"' },
          { section: 's5', question: 9, label: 'S5:Q9 — Few-shot examples for consistent actionable feedback' },
          { section: 's5', question: 11, label: 'S5:Q11 — Inline reasoning to reduce investigation time' },
          { section: 's5', question: 12, label: 'S5:Q12 — Severity calibration with concrete code examples' },
          { section: 's1', question: 14, label: 'S1:Q14 — Escalation criteria with few-shot examples' },
        ],
      },
      {
        id: '4.3',
        title: 'Enforce structured output using tool use and JSON schemas',
        status: 'pending',
        knowledge: [
          'tool_use with JSON schemas = most reliable for guaranteed schema-compliant output',
          'tool_choice: "auto" = may return text; "any" = must call a tool; forced = must call specific tool',
          'Strict schemas eliminate syntax errors but NOT semantic errors (values don\'t sum, wrong fields)',
          'Schema design: required vs optional fields, enum with "other" + detail string',
        ],
        skills: [
          'Define extraction tools with JSON schemas as input parameters',
          'tool_choice: "any" when multiple schemas exist and document type is unknown',
          'Forced tool choice {"type": "tool", "name": "extract_metadata"} for pipeline ordering',
          'Design optional (nullable) fields when source may not contain info (prevents fabrication)',
          'Add "unclear" enum values and "other" + detail fields for extensibility',
          'Include format normalization rules alongside strict schemas',
        ],
        antiPatterns: [
          'Fragile enum expansion (add values as edge cases arise)',
          'Required fields when source may lack info',
        ],
        myProjectRefs: [
          'KI-Bundestag: full JSON schema with all 11 action types in system prompt',
          'AEM MCP: Zod schemas as single source of truth — converted to JSON Schema for MCP protocol, used for runtime validation',
          'MoltBook MCP: required vs optional fields in tool schemas',
        ],
      },
      {
        id: '4.4',
        title: 'Implement validation, retry, and feedback loops for extraction quality',
        status: 'pending',
        knowledge: [
          'Retry-with-error-feedback: append specific validation errors to prompt on retry',
          'Retries are INEFFECTIVE when information is simply absent (not format/structural errors)',
          'detected_pattern field enables systematic analysis of false positive dismissals',
          'Semantic validation errors (values don\'t sum) != syntax errors (eliminated by tool use)',
        ],
        skills: [
          'Follow-up requests include: original document + failed extraction + specific validation errors',
          'Identify when retries won\'t work (info only in external documents) vs when they will (format issues)',
          'detected_pattern fields for tracking false positive patterns',
          'Self-correction: calculated_total alongside stated_total, conflict_detected booleans',
        ],
        antiPatterns: [
          'Retry for missing information',
          'Overwriting original values in amended documents',
        ],
        myProjectRefs: [
          'KI-Bundestag: multi-stage JSON sanitization (stripCodeFences -> JSON.parse -> stripLeadingPlus -> stripTrailingCommas -> retry -> validateActions -> fallback to abstain)',
        ],
      },
      {
        id: '4.5',
        title: 'Design efficient batch processing strategies',
        status: 'pending',
        knowledge: [
          'Message Batches API: 50% cost savings, up to 24-hour processing window, no guaranteed latency SLA',
          'Appropriate for: overnight reports, weekly audits, nightly test generation',
          'NOT appropriate for: blocking workflows (pre-merge checks)',
          'Batch API does NOT support multi-turn tool calling within a single request',
          'custom_id fields for correlating batch request/response pairs',
        ],
        skills: [
          'Synchronous API for blocking pre-merge checks; Batch API for overnight/weekly analysis',
          'Calculate batch frequency from SLA (e.g., 4-hour windows -> 30-hour SLA with 24h batch)',
          'Resubmit only failed documents (identified by custom_id) with modifications',
          'Refine prompts on sample set before batch-processing large volumes',
          'Decision algorithm: blocking workflows (pre-merge checks) → synchronous API; scheduled workflows with flexible timelines (overnight reports, weekly audits, nightly generation) → Message Batches API (50% savings)',
          'Batch API architectural constraint: fire-and-forget model prevents executing tools mid-request — breaks iterative tool-calling workflows',
        ],
        antiPatterns: [
          'Real-time API for async/batch needs',
        ],
        myProjectRefs: [],
        quizRefs: [
          { section: 's5', question: 1, label: 'S5:Q1 — Batch vs sync API matching for CI tasks' },
          { section: 's5', question: 4, label: 'S5:Q4 — Batch API cannot support iterative tool calling' },
          { section: 's5', question: 5, label: 'S5:Q5 — Deep analysis ideal for batch processing' },
          { section: 's5', question: 14, label: 'S5:Q14 — Pre-merge real-time vs overnight batch' },
        ],
      },
      {
        id: '4.6',
        title: 'Design multi-instance and multi-pass review architectures',
        status: 'pending',
        knowledge: [
          'Self-review limitation: model retains reasoning context -> less likely to question own decisions',
          'Independent review instances (no prior context) catch more subtle issues',
          'Multi-pass: per-file local analysis + cross-file integration passes',
          'Self-review fails because the same confirmation bias persists in the same reasoning context — model already rationalized its decisions',
          'Second independent instance without access to generator reasoning eliminates confirmation bias (mirrors human peer review benefit)',
        ],
        skills: [
          'Second independent Claude instance for reviewing generated code',
          'Split large reviews: focused per-file passes + separate integration pass',
          'Verification passes with model self-reported confidence per finding',
        ],
        antiPatterns: [
          'Self-review in same session',
        ],
        myProjectRefs: [],
        quizRefs: [
          { section: 's5', question: 10, label: 'S5:Q10 — Independent instance eliminates confirmation bias' },
          { section: 's1', question: 13, label: 'S1:Q13 — Self-critique step for response completeness' },
        ],
      },
    ],
    playbookRefs: [
      { page: 2, title: 'Resilient Schemas: "other" enum value + detail string field', image: '/images/playbook/p2.jpg' },
      { page: 3, title: 'Schema Redundancy: calculated_total vs stated_total', image: '/images/playbook/p3.jpg' },
      { page: 4, title: 'Limits of Retry: effective for format errors, ineffective for missing info', image: '/images/playbook/p4.jpg' },
    ],
  },

  // ---------------------------------------------------------------------------
  // Domain 5: Context Management & Reliability (15%)
  // ---------------------------------------------------------------------------
  {
    id: 'd5',
    name: 'Context Management & Reliability',
    weight: 15,
    color: '#4caf50',
    taskStatements: [
      {
        id: '5.1',
        title: 'Filter and prune tool results to manage context window usage',
        status: 'pending',
        knowledge: [
          'Application-side filtering: extract only relevant fields from verbose API responses',
          'Summarize resolved issues as narrative; keep full verbatim history only for active/unresolved issue',
          'MCP tool responses often contain excessive data (40+ fields when you need 4)',
          'Primacy/recency effect: models attend more reliably to first and last sections of context; critical findings in the middle may be missed ("lost in the middle")',
          'Case facts extraction: amounts, dates, order numbers, customer-stated expectations should persist in a structured block outside summarized history',
        ],
        skills: [
          'Filter tool responses to task-relevant fields before adding to conversation',
          'Summarize early resolved turns into narrative descriptions',
          'Preserve full message history only for active unresolved issue',
          'Design tool responses that return minimal necessary data',
          'Structure synthesis inputs to mitigate lost-in-the-middle: place key findings summary at start, detailed evidence in middle, action items at end',
          'Extract transactional facts into persistent "case facts" block that survives progressive summarization',
          'Add coverage annotations when input quality is mixed (mark which topic areas have gaps vs complete coverage)',
        ],
        antiPatterns: [
          'Verbose API responses in context (40+ fields)',
          'Keeping full history for all resolved issues',
        ],
        myProjectRefs: [
          'KI-Bundestag: priority-based greedy context loading within ~3000 token budget',
        ],
        quizRefs: [
          { section: 's5', question: 7, label: 'S5:Q7 — Include existing tests in context to prevent duplicates' },
          { section: 's5', question: 13, label: 'S5:Q13 — Prior findings in context to avoid redundant feedback' },
          { section: 's1', question: 10, label: 'S1:Q10 — Case facts extraction from progressive summarization' },
          { section: 's3', question: 11, label: 'S3:Q11 — Lost-in-the-middle: key findings summary placement' },
          { section: 's3', question: 12, label: 'S3:Q12 — Coverage annotations for partial-quality inputs' },
        ],
      },
      {
        id: '5.2',
        title: 'Apply prompt caching to reduce latency and cost',
        status: 'pending',
        knowledge: [
          'Prompt caching reduces cost when shared prefix is large and stable',
          'Effective when follow-up summaries consistently pass 80K+ tokens',
          'Cache-friendly prompt design: stable system prompt + stable few-shot examples first, then variable content',
        ],
        skills: [
          'Enable prompt caching on synthesis subagent with accumulated findings',
          'Structure prompts with cacheable prefix (system prompt, examples) and variable suffix (current input)',
          'Use caching for repeated large-context operations',
        ],
        antiPatterns: [
          'Repeated large context without caching',
        ],
        myProjectRefs: [],
      },
      {
        id: '5.3',
        title: 'Design strategies for managing long conversations',
        status: 'pending',
        knowledge: [
          'Scratchpad pattern: agent maintains a file recording key findings, architectural maps, decisions',
          'Extended sessions (30+ mins) cause token bloat -> inconsistent answers about early discoveries',
          'Resuming sessions with stale tool results -> model states outdated information confidently',
          'Progressive summarization with preservation rules: explicitly preserve all numerical values, percentages, dates, and customer-stated expectations verbatim during summarization',
          'Include prior review findings in context so model can distinguish new issues from already-addressed ones (prevents redundant feedback on fixed code)',
        ],
        skills: [
          'Have agent maintain scratchpad.md for continuous reference',
          'Programmatically remove stale tool calls when resuming async sessions — each tool_use together with its tool_result (an unmatched one makes the API request invalid)',
          'Keep only human/assistant text turns so agent re-fetches current data on resumption',
          'Inform resumed sessions about specific file changes for targeted re-analysis',
        ],
        antiPatterns: [
          'Sequentially reading all files upfront',
          'Resuming sessions with stale tool results',
          'Full re-read on session resumption',
        ],
        myProjectRefs: [],
        quizRefs: [
          { section: 's1', question: 10, label: 'S1:Q10 — Persistent case facts surviving summarization' },
        ],
      },
      {
        id: '5.4',
        title: 'Implement human-in-the-loop workflows',
        status: 'pending',
        knowledge: [
          'Calibrate the automation threshold on a labeled validation set; do not trust a raw self-reported score or a fixed number like 90%',
          'Verify accuracy by document type AND field (not just aggregate) before deploying',
          'Confidence scores are model-generated and must be validated per segment',
        ],
        skills: [
          'Field-level confidence scores for routing automation vs human review',
          'Analyze accuracy across all segments, not just aggregate',
          'Design escalation triggers based on measurable criteria',
        ],
        antiPatterns: [
          'Trusting aggregate confidence scores',
        ],
        myProjectRefs: [
          'KI-Bundestag: MdB vote overrides (humans override AI on individual bills), AI discipline tracking',
        ],
      },
      {
        id: '5.5',
        title: 'Design error handling and escalation patterns',
        status: 'pending',
        knowledge: [
          'Structured error responses with isError, errorCategory, isRetryable',
          'Distinguish transient vs permanent failures for appropriate retry/escalation decisions',
          'Graceful degradation: provide partial results + what was attempted',
        ],
        skills: [
          'Local error recovery in subagents for transient failures',
          'Propagate only unresolvable errors to coordinator with partial results',
          'Structured escalation summaries for human agents',
        ],
        antiPatterns: [],
        myProjectRefs: [
          'AEM MCP: verbosity parameter (summary/standard/full) reduces token consumption, consistent response shape with structured errors',
          'KI-Bundestag: provider circuit breaker (per-provider rate limit tracking with TTL, graceful pause not crash)',
        ],
      },
    ],
    playbookRefs: [
      { page: 5, title: 'Calibrating Human-in-the-Loop: automate >90% confidence', image: '/images/playbook/p5.jpg' },
      { page: 9, title: 'Reference Matrix: constraint x domain solution lookup table', image: '/images/playbook/p9.jpg' },
      { page: 10, title: 'Production Architecture Blueprint: full system diagram', image: '/images/playbook/p10.jpg' },
    ],
  },
];

export function getDomain(id) {
  return domains.find((d) => d.id === id);
}
