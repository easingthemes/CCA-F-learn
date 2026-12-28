const API = 'https://platform.claude.com/docs/en';
const CODE = 'https://code.claude.com/docs/en';

export const d1 = {
  id: 'd1',
  name: 'Agents and Workflows',
  weight: 17,
  color: '#e88c30',
  taskStatements: [
    {
      id: '1.1',
      title: 'Architecture and Runtime Selection',
      summary: 'Decide between a workflow and an agent, split the work between orchestrator and subagents, and choose where the agent runs.',
      knowledge: [
        'Workflow: your code fixes the steps, and Claude fills them in. Agent: Claude picks the next step and the tools itself',
        'A workflow fits known steps, low error tolerance and strict audit rules, because every run takes the same path',
        'An agent fits open tasks where you cannot know the steps before, and where the result can be checked (tests, a query, a reviewer)',
        'Agents cost more tokens and time, and errors can add up over many turns. Start with the simplest design that works, often one good API call',
        'Common workflow patterns: prompt chaining, routing, parallelization, orchestrator-workers, evaluator-optimizer',
        'Orchestrator-workers: the orchestrator decides the subtasks at run time. Parallelization: your code knows them before',
        'A subagent has its own context. By default only its final message goes back to the parent',
        'Claude Managed Agents (beta) has four parts: agent (model, prompt, tools), environment (where tools run), session (one running instance), events (messages in and out)',
        'Managed Agents store the session on the server, so they are not eligible for HIPAA. Zero data retention is also out, except when you self-host the service',
      ],
      skills: [
        'Read the requirements for hard limits first: audit trail, data location, error cost, latency. They often rule out one option',
        'Mix both: a fixed workflow outside, with one agent step where the path is really open',
        'Give each subagent one clear job, its own minimum tools and all context it needs in the prompt',
        'Do not split work that shares a lot of state or must run in order. One agent is simpler there',
        'Choose a self-hosted sandbox when tools must reach a private network. Remember that tool results still go to the Managed Agents service',
      ],
      tables: [
        {
          title: 'Where to run the agent',
          columns: ['Option', 'Who runs the loop', 'Choose it when'],
          rows: [
            ['Messages API with your own loop', 'Your code', 'You need full control of each request, or only a small loop'],
            ['Client SDK tool runner (beta)', 'The SDK in your process', 'You want simple custom tools without writing the loop'],
            ['Claude Agent SDK', 'Claude Code engine in your process', 'You want built-in file and shell tools, hooks, permissions and sessions on your own servers'],
            ['Managed Agents, cloud environment', 'Anthropic, tools in an Anthropic sandbox', 'Long or async tasks, and you do not want to run infrastructure'],
            ['Managed Agents, self-hosted sandbox', 'Anthropic, tools on your machines', 'Files and processes must stay in your network'],
          ],
        },
        {
          title: 'Workflow patterns',
          columns: ['Pattern', 'How it works', 'Example'],
          rows: [
            ['Prompt chaining', 'Fixed steps, each uses the output of the last one, with checks between', 'Outline, check, then write'],
            ['Routing', 'Classify the input, then send it to a special prompt or model', 'Refund, technical or general ticket'],
            ['Parallelization', 'Run independent parts, or the same task several times, at once', 'Security, style and test review'],
            ['Orchestrator-workers', 'One model splits the task at run time and joins the results', 'A code change over unknown files'],
            ['Evaluator-optimizer', 'One call writes, another one reviews, in a loop', 'Translation with clear quality rules'],
          ],
        },
      ],
      antiPatterns: [
        'Building a multi-agent system for a task with five known steps',
        'Using an autonomous agent for an irreversible action without a check in code',
        'Choosing Managed Agents when the rules require zero data retention on the hosted service',
      ],
      docs: [
        { title: 'Building effective agents', url: 'https://www.anthropic.com/engineering/building-effective-agents' },
        { title: 'Agent SDK overview and comparison', url: `${CODE}/agent-sdk/overview` },
        { title: 'Managed Agents overview', url: `${API}/managed-agents/overview` },
        { title: 'Choosing an environment', url: `${API}/managed-agents/choosing-an-environment` },
      ],
      myProjectRefs: [
        'DX Plugins: dx-req-all, dx-step-all, dx-bug-all coordinator skills',
        'KI-Bundestag: 10-stage daily execution (bill pipeline -> party agents -> votes -> economy -> media -> crisis -> elections -> coalitions -> notifications)',
      ],
    },
    {
      id: '1.2',
      title: 'Agent SDK Construction and Hooks',
      summary: 'Build and fix agent definitions, loops and hooks, so that required actions always run and do not depend on the model.',
      knowledge: [
        'The SDK runs the Claude Code engine as a subprocess. Packages: claude-agent-sdk (Python) and @anthropic-ai/claude-agent-sdk (TypeScript)',
        'Without a systemPrompt you get a minimal prompt, not the Claude Code one. Use the claude_code preset, with append, for coding agents',
        'Without settingSources the SDK loads user, project and local settings, like the CLI. Pass an empty list for isolation. Managed settings and auto memory are still read',
        'allowed_tools only pre-approves tools. It does not remove the others. Use disallowed_tools to block, or tools to limit a subagent',
        'Permission order: hooks, deny rules, ask rules, permission mode, allow rules, canUseTool. A deny rule wins even in bypassPermissions mode',
        'Auto-approved calls never reach canUseTool. A check that must see every call belongs in a PreToolUse hook',
        'When several PreToolUse hooks answer, the strictest wins: deny, then defer, ask, allow',
        'Hooks for the same event run in parallel, so one hook must not depend on another',
        'If a hook callback crashes, the action goes ahead by default. Set onFailure: "block" (on_failure in Python) on a guard. A PreToolUse timeout blocks the call',
        'AgentDefinition needs description and prompt. Optional: tools, model, skills, mcpServers, maxTurns, effort and more',
        'A normal subagent does not get the parent conversation or system prompt. It gets its own prompt, the Agent tool prompt and, by default, CLAUDE.md',
        'SessionStart and SessionEnd callbacks exist only in the TypeScript SDK. In Python use a shell hook in a settings file',
      ],
      skills: [
        'Turn each "must" in the requirements into a hook, a deny rule or your own code. Leave only preferences in the prompt',
        'Block before the action with PreToolUse. PostToolUse is too late, but it can change the result (updatedToolOutput) or add context',
        'Use a matcher for the tool name, and check paths or arguments inside the hook. Matchers do not see arguments',
        'Set max_turns and max_budget_usd as safety limits, and handle error_max_turns and error_max_budget_usd',
        'Check subtype and is_error on the ResultMessage. A failed API request can still have the subtype "success"',
        'In your own loop: add the assistant content unchanged, run all tool calls, return all tool_result blocks in one user message',
      ],
      tables: [
        {
          title: 'Hooks you should know',
          columns: ['Hook', 'When', 'Can it block?', 'Use it for'],
          rows: [
            ['PreToolUse', 'Before a tool runs', 'Yes, deny or change the input', 'Policy checks, approval, safe paths'],
            ['PostToolUse', 'After a tool succeeded', 'No, the tool already ran', 'Audit, format the result, run a linter'],
            ['UserPromptSubmit', 'When a prompt is sent', 'Yes', 'Add context, reject a prompt'],
            ['Stop / SubagentStop', 'When the agent wants to end', 'Yes, it must continue', 'Check that tests ran'],
            ['PreCompact', 'Before compaction', 'Yes', 'Save the full transcript'],
          ],
        },
      ],
      examples: [
        {
          label: 'Python: a guard that always runs',
          code: `async def limit_refund(input_data, tool_use_id, context):
    amount = input_data["tool_input"].get("amount", 0)
    if amount > 500:
        return {"hookSpecificOutput": {
            "hookEventName": "PreToolUse",
            "permissionDecision": "deny",
            "permissionDecisionReason": "Over 500: call escalate_to_human instead.",
        }}
    return {}  # no decision, normal permissions apply

options = ClaudeAgentOptions(
    max_turns=20,
    hooks={"PreToolUse": [HookMatcher(
        matcher="mcp__billing__refund",
        hooks=[limit_refund],
        on_failure="block",
    )]},
)`,
        },
      ],
      antiPatterns: [
        'Writing "ALWAYS verify the customer first" in the prompt, when a skipped check costs money',
        'Putting security checks in canUseTool while the same tool is in allowed_tools',
        'Expecting allowed_tools to work as a list of the only tools the agent has',
        'A guard hook that catches its own error and returns {}',
      ],
      docs: [
        { title: 'How the agent loop works', url: `${CODE}/agent-sdk/agent-loop` },
        { title: 'Hooks in the SDK', url: `${CODE}/agent-sdk/hooks` },
        { title: 'Permissions in the SDK', url: `${CODE}/agent-sdk/permissions` },
        { title: 'Subagents in the SDK', url: `${CODE}/agent-sdk/subagents` },
        { title: 'System prompts in the SDK', url: `${CODE}/agent-sdk/modifying-system-prompts` },
      ],
      myProjectRefs: [
        'DX Plugins: PreToolUse hook blocks commits on main/master, enforces feature/* naming',
        'DX Plugins: Stop hook blocks exit if plan steps abandoned or secrets detected',
      ],
    },
    {
      id: '1.3',
      title: 'Agent Pattern Diagnosis',
      summary: 'Read a trace of an agent that behaves badly, name the missing or wrong pattern, and pick the fix.',
      knowledge: [
        'Loop control: continue on stop_reason "tool_use", and check the other stop reasons before you call the task done',
        'pause_turn is not the end. Send the content back unchanged, without a new user message, and the server tool continues',
        'Text next to a tool call is normal. Text alone does not show that the task is finished',
        'Isolation: big search or log output belongs in a subagent, so that the main context gets only a summary',
        'Memory: the context ends with the session. What must survive goes to a file, a database or the memory tool',
        'The memory tool runs on your side: Claude asks for file operations under /memories, and your code runs them',
        'Context editing can clear old tool results on the server (beta). Compaction replaces old messages with a summary',
        'Compaction can lose early instructions. In Claude Code and the SDK, put lasting rules in the project-root CLAUDE.md, which is loaded again',
      ],
      skills: [
        'Find the first turn where the trace goes wrong. Later errors are often only a result of it',
        'Ask what Claude could see at that turn: was the fact in the context, cut off, or never passed to the subagent?',
        'Pick the fix that removes the cause. A higher turn limit or a stronger prompt often only hides it',
        'Test the fix on the same trace, then add the case to your regression evals',
      ],
      tables: [
        {
          title: 'Symptom to pattern',
          columns: ['What you see in the trace', 'Likely cause', 'Fix'],
          rows: [
            ['Agent stops after the first text, tools never ran', 'Loop ends on text, not on stop_reason', 'Continue while stop_reason is "tool_use"'],
            ['Same tool call again and again', 'Error text says nothing useful, or the result is not in the history', 'Return a clear tool_result with is_error, and limit retries'],
            ['Subagent asks for facts the parent knows', 'Subagent starts with a fresh context', 'Put the facts in the Agent tool prompt'],
            ['Quality drops after many file reads', 'Context full of old tool output', 'Subagent for the search, clear old tool results, or compact'],
            ['Rule from the start is ignored late', 'Rule was lost in compaction', 'Move the rule to CLAUDE.md or the system prompt'],
            ['Starts from zero each day', 'No memory between sessions', 'Resume the session, or save notes with the memory tool'],
            ['Two subagents changed the same file', 'Work was split with shared state', 'Give each one its own files or worktree, or run them in order'],
            ['Agent says "done", but nothing changed', 'No check of the real result', 'Verify the outcome in code or with a Stop hook'],
          ],
        },
      ],
      antiPatterns: [
        'Raising max_turns for an agent that repeats the same failed call',
        'Adding more agents to fix a context problem of one agent',
        'Changing the model before you have read the trace',
      ],
      docs: [
        { title: 'Stop reasons', url: `${API}/build-with-claude/handling-stop-reasons` },
        { title: 'Context editing', url: `${API}/build-with-claude/context-editing` },
        { title: 'Memory tool', url: `${API}/agents-and-tools/tool-use/memory-tool` },
        { title: 'Effective context engineering', url: 'https://www.anthropic.com/engineering/effective-context-engineering-for-ai-agents' },
      ],
      myProjectRefs: [
        'DX Plugins: agents require full prefixed names (dx-dev-experience:dx-code-reviewer), short names fail silently',
      ],
    },
  ],
};
