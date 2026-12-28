import { examNotes } from './examNotes';

const AGENTS = 'Agents and Workflows';
const APPS = 'Applications and Integration';
const CODE = 'Claude Code';
const EVALS = 'Eval, Testing, and Debugging';
const MODELS = 'Model Selection and Optimization';
const PROMPTS = 'Prompt and Context Engineering';
const SECURITY = 'Security and Safety';
const TOOLS = 'Tools and MCP';

export const cheatsheets = {
  examNotes: Object.values(examNotes),

  patterns: [
    { domain: AGENTS, antiPattern: 'Agent for a process with fixed, known steps', pattern: 'Workflow in code, with an agent only for the open step' },
    { domain: AGENTS, antiPattern: 'Loop ends when text arrives', pattern: 'Loop continues while stop_reason is "tool_use"' },
    { domain: AGENTS, antiPattern: 'Security check in canUseTool for a pre-approved tool', pattern: 'PreToolUse hook, it sees every call' },
    { domain: AGENTS, antiPattern: 'Subagent "knows" what the parent read', pattern: 'Pass the needed facts in the subagent prompt' },
    { domain: AGENTS, antiPattern: 'Higher turn limit for an agent that repeats a failed call', pattern: 'Clear error result, limited retries' },

    { domain: APPS, antiPattern: 'response.content[0].text', pattern: 'Check stop_reason, then read blocks by type' },
    { domain: APPS, antiPattern: 'Retry on every error', pattern: 'Retry 429, 5xx, 529 and connection errors with backoff. Fix 400, 401, 403, 404, 413' },
    { domain: APPS, antiPattern: 'End of the stream at content_block_stop', pattern: 'message_stop ends the message, stop_reason is in message_delta' },
    { domain: APPS, antiPattern: 'Batch for a check that somebody waits for', pattern: 'Batch only for offline work, up to 24 hours' },
    { domain: APPS, antiPattern: 'Prompt changed in production without a version', pattern: 'Prompt in git, evals, then release' },

    { domain: CODE, antiPattern: 'Rule in CLAUDE.md for something that must never happen', pattern: 'Deny rule or PreToolUse hook' },
    { domain: CODE, antiPattern: 'Team rule in settings.local.json or ~/.claude', pattern: '.claude/settings.json in the repo' },
    { domain: CODE, antiPattern: 'Hook exits with 1 to block', pattern: 'Exit code 2 blocks' },
    { domain: CODE, antiPattern: 'Same .claude folder copied into many repos', pattern: 'Plugin in a team marketplace' },

    { domain: EVALS, antiPattern: 'LLM judge without human labels', pattern: 'Compare the judge with people first, then trust it' },
    { domain: EVALS, antiPattern: 'Accuracy for a rare class', pattern: 'Precision and recall for this class' },
    { domain: EVALS, antiPattern: 'New prompt before you saw the raw request', pattern: 'Look at the trace: integration or model?' },
    { domain: EVALS, antiPattern: 'Only the fixed case is tested again', pattern: 'Whole regression set, case by case' },

    { domain: MODELS, antiPattern: 'Low max_tokens to get short answers', pattern: 'Ask for the length in the prompt, keep max_tokens as a safety limit' },
    { domain: MODELS, antiPattern: 'Breakpoint after text that changes', pattern: 'Breakpoint on the last stable block, one per change rhythm' },
    { domain: MODELS, antiPattern: 'Price per token decides', pattern: 'Cost per finished task decides' },
    { domain: MODELS, antiPattern: 'Other model as the first way to save money', pattern: 'Caching, batches and effort first' },
    { domain: MODELS, antiPattern: 'New model ID straight to production', pattern: 'Migration guide, regression evals, rollout in steps' },

    { domain: PROMPTS, antiPattern: 'Capital letters and "IMPORTANT"', pattern: 'Clear rule, reason and examples on both sides of the border' },
    { domain: PROMPTS, antiPattern: 'User input in the system prompt', pattern: 'System for lasting rules, input in tags in the user message' },
    { domain: PROMPTS, antiPattern: 'Repairing cut-off JSON', pattern: 'Check stop_reason, raise the limit, ask again' },
    { domain: PROMPTS, antiPattern: 'Valid schema means correct data', pattern: 'Business rules in code after the schema' },
    { domain: PROMPTS, antiPattern: '"Do not hallucinate"', pattern: 'Only these documents, citations, and a fixed "not found"' },
    { domain: PROMPTS, antiPattern: 'Retrieval system for 30 stable pages', pattern: 'All pages in the context, with caching' },
    { domain: PROMPTS, antiPattern: 'One endless session for all tasks', pattern: 'Fresh session with a short handover' },

    { domain: SECURITY, antiPattern: 'System prompt as the only protection', pattern: 'Layers: input, structure, rights, hook, output, monitoring' },
    { domain: SECURITY, antiPattern: 'Untrusted text in the system prompt', pattern: 'JSON in a tool_result, with the source named' },
    { domain: SECURITY, antiPattern: 'Admin rights plus the rule "only read"', pattern: 'Read-only credential' },
    { domain: SECURITY, antiPattern: 'Guard lets the call pass when it crashes', pattern: 'Fail closed: block when in doubt' },
    { domain: SECURITY, antiPattern: 'API key in the browser or app', pattern: 'Backend with login, limits and fixed prompt' },
    { domain: SECURITY, antiPattern: 'One key for all environments', pattern: 'One workspace and key per environment, or federation without a key' },

    { domain: TOOLS, antiPattern: 'Rule in the system prompt to fix wrong tool arguments', pattern: 'Better description, format and example in the tool' },
    { domain: TOOLS, antiPattern: '"Error" as tool result', pattern: 'is_error: true, what is wrong, what to do next' },
    { domain: TOOLS, antiPattern: 'Raw API response with 60 fields', pattern: 'Only the needed fields, and a hint how to get more' },
    { domain: TOOLS, antiPattern: 'print() in a stdio MCP server', pattern: 'Log to stderr' },
    { domain: TOOLS, antiPattern: 'MCP server for one function of one app', pattern: 'Custom tool. MCP when several clients need it' },
    { domain: TOOLS, antiPattern: 'MCP server for a written process', pattern: 'Skill' },
  ],

  configs: [
    { category: 'Request Options', name: 'max_tokens', purpose: 'Hard limit for the output of one request, with thinking', whenToUse: 'Always. Leave room for thinking' },
    { category: 'Request Options', name: 'output_config.effort', purpose: 'low, medium, high, xhigh, max: how much work Claude puts in', whenToUse: 'First control for quality, speed and cost' },
    { category: 'Request Options', name: 'output_config.format', purpose: 'Answer follows a JSON schema', whenToUse: 'Your code reads the answer. Not with citations' },
    { category: 'Request Options', name: 'output_config.task_budget', purpose: 'Advice for a whole agent loop, 20,000 tokens or more (beta)', whenToUse: 'Long agent runs that should finish in time' },
    { category: 'Request Options', name: 'thinking: {"type": "adaptive"}', purpose: 'Claude decides if and how much it thinks', whenToUse: 'Models that do not think by default. Newer ones do' },
    { category: 'Request Options', name: 'citations: {"enabled": true}', purpose: 'Answer blocks point to the source text', whenToUse: 'Grounded answers. For all documents or none' },
    { category: 'Request Options', name: 'strict: true', purpose: 'Tool input follows the schema', whenToUse: 'Tools that start real actions' },

    { category: 'Stop Reasons', name: 'end_turn', purpose: 'Claude is finished', whenToUse: 'Use the answer' },
    { category: 'Stop Reasons', name: 'tool_use', purpose: 'Claude wants your tool', whenToUse: 'Run it, send all results in one message' },
    { category: 'Stop Reasons', name: 'max_tokens', purpose: 'Output limit reached', whenToUse: 'Raise the limit or continue, never use half a tool call' },
    { category: 'Stop Reasons', name: 'pause_turn', purpose: 'Server tool loop paused', whenToUse: 'Send the content back unchanged' },
    { category: 'Stop Reasons', name: 'refusal', purpose: 'Claude declined, HTTP 200', whenToUse: 'Own path, fallback model, no blind retry' },
    { category: 'Stop Reasons', name: 'model_context_window_exceeded', purpose: 'Context window is full', whenToUse: 'Compact or start fresh' },

    { category: 'Prompt Caching', name: 'cache_control on a block', purpose: 'Breakpoint: caches all before and including this block, up to 4', whenToUse: 'After each part with its own change rhythm' },
    { category: 'Prompt Caching', name: 'cache_control at the top level', purpose: 'Automatic breakpoint that moves with the chat', whenToUse: 'Conversations and agent loops' },
    { category: 'Prompt Caching', name: '"ttl": "1h"', purpose: 'Longer lifetime, write costs 2x instead of 1.25x', whenToUse: 'Pauses between 5 minutes and 1 hour' },
    { category: 'Prompt Caching', name: 'Order: tools, system, messages', purpose: 'A change breaks this level and all after it', whenToUse: 'Stable content first' },
    { category: 'Prompt Caching', name: 'cache_read_input_tokens', purpose: 'Tokens that came from the cache, 0.1x of the input price or less', whenToUse: 'Check in usage if caching works' },
    { category: 'Prompt Caching', name: 'Minimum length', purpose: '512 tokens on the newest models, up to 4,096 on older ones. No error below it', whenToUse: 'Reads and writes are both 0' },

    { category: 'Context Control', name: 'Compaction (beta)', purpose: 'Summary replaces old turns', whenToUse: 'Long conversation, everything is a bit relevant' },
    { category: 'Context Control', name: 'clear_tool_uses_20250919 (beta)', purpose: 'Removes old tool results on the server', whenToUse: 'Agents with many tool calls' },
    { category: 'Context Control', name: 'defer_loading: true', purpose: 'Tool definition loads only when tool search finds it', whenToUse: '10 or more tools' },
    { category: 'Context Control', name: '/context, /compact, /clear', purpose: 'Look, summarize, start fresh in Claude Code', whenToUse: '/clear between tasks, /compact inside one' },

    { category: 'Claude Code in CI', name: 'claude -p', purpose: 'Non-interactive run', whenToUse: 'Scripts and pipelines' },
    { category: 'Claude Code in CI', name: '--bare', purpose: 'Ignores local hooks, skills, MCP servers and CLAUDE.md', whenToUse: 'Same result on every machine' },
    { category: 'Claude Code in CI', name: '--permission-mode dontAsk + --allowedTools', purpose: 'Only listed tools and safe reads, the rest is denied', whenToUse: 'Locked jobs' },
    { category: 'Claude Code in CI', name: '--max-turns, --max-budget-usd', purpose: 'Stop long or expensive runs', whenToUse: 'Every automated run' },
    { category: 'Claude Code in CI', name: '--output-format json, --json-schema', purpose: 'Output for programs', whenToUse: 'A script reads the result' },

    { category: 'Guards', name: 'PreToolUse hook', purpose: 'Your code checks each call before it runs', whenToUse: 'Rules about arguments, amounts, paths' },
    { category: 'Guards', name: 'Exit code 2 / permissionDecision "deny"', purpose: 'Blocks the call', whenToUse: 'In hooks. Exit code 1 does not block' },
    { category: 'Guards', name: 'onFailure: "block"', purpose: 'SDK hook blocks when it crashes', whenToUse: 'All guard hooks in the Agent SDK' },
    { category: 'Guards', name: 'permissions.deny', purpose: 'Blocks in every permission mode', whenToUse: 'Files, tools, domains' },
    { category: 'Guards', name: 'settingSources: []', purpose: 'SDK loads no user, project or local settings', whenToUse: 'Multi-tenant apps, unknown repositories' },

    { category: 'Keys and Login', name: 'Developer API key', purpose: 'Calls Claude. Personal or service account', whenToUse: 'Server without identity provider' },
    { category: 'Keys and Login', name: 'Admin API key (sk-ant-admin01-...)', purpose: 'Manages members, workspaces, keys, usage. Cannot call Claude', whenToUse: 'Admin scripts only' },
    { category: 'Keys and Login', name: 'Workload Identity Federation', purpose: 'Short-lived token instead of a stored key', whenToUse: 'CI and cloud servers' },
    { category: 'Keys and Login', name: 'Workspace', purpose: 'Separates keys, limits, spend and files', whenToUse: 'One per environment or team' },

    { category: 'MCP', name: 'type: "stdio"', purpose: 'Local process, credentials from the environment', whenToUse: 'Local tools, one user' },
    { category: 'MCP', name: 'type: "http"', purpose: 'Streamable HTTP, OAuth or token', whenToUse: 'Shared remote server' },
    { category: 'MCP', name: '.mcp.json', purpose: 'Project scope, in git, secrets as ${VAR}', whenToUse: 'Team servers' },
    { category: 'MCP', name: 'mcp_servers + mcp_toolset', purpose: 'MCP connector of the Messages API (beta)', whenToUse: 'Public HTTPS server, no own client' },
    { category: 'MCP', name: 'mcp__<server>__<tool>', purpose: 'Tool name in Claude Code and the SDK', whenToUse: 'Permission rules and hook matchers' },

    { category: 'Cloud Platforms', name: 'MCP connector', purpose: 'Not on Amazon Bedrock and not on Google Cloud (Google managed)', whenToUse: 'There: your own MCP client' },
    { category: 'Cloud Platforms', name: 'Agent Skills in the API', purpose: 'Not on Amazon Bedrock and not on Google Cloud (Google managed)', whenToUse: 'There: Claude Code or the Agent SDK with skill files' },
    { category: 'Cloud Platforms', name: 'Automatic caching', purpose: 'Not on the older Bedrock API (bedrock-runtime)', whenToUse: 'There: explicit breakpoints' },
    { category: 'Cloud Platforms', name: 'Login', purpose: 'Each platform uses its own credentials, not your Claude API key', whenToUse: 'Plan it when you change the platform' },
  ],
};
