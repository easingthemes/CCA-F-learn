// Points where exam guide v1.1 and the current docs use other words or behave differently (checked 2026-12-28).
const API = 'https://platform.claude.com/docs/en';
const CODE = 'https://code.claude.com/docs/en';

export const examNotes = {
  slashCommands: {
    topic: 'Slash commands and Skills',
    exam: 'The guide lists Skill and slash command as two separate extension mechanisms.',
    today: 'Custom commands were merged into skills. Files in .claude/commands/ still work, but a skill can also hold extra files. If both have the same name, the skill runs.',
    url: `${CODE}/skills`,
  },
  headless: {
    topic: 'Headless mode',
    exam: 'The guide says "headless and streaming modes".',
    today: 'The docs call it non-interactive mode: claude -p. Streaming output is --output-format stream-json.',
    url: `${CODE}/headless`,
  },
  sampling: {
    topic: 'Sampling settings',
    exam: 'The guide expects you to know sampling and non-determinism.',
    today: 'temperature, top_p and top_k return a 400 error on every model from API version 2026-10-21. With older versions, Claude 4.7 and later can reject them too. Control variation with the prompt, a schema and evals.',
    url: `${API}/api/versioning`,
  },
  rollingBreakpoint: {
    topic: 'Rolling cache breakpoints',
    exam: 'The guide names single, layered and rolling breakpoints and checkpoint placement.',
    today: 'The docs speak of automatic caching and explicit breakpoints. Automatic caching (cache_control at the top level of the request) is a rolling breakpoint: it moves to the newest block by itself.',
    url: `${API}/build-with-claude/prompt-caching`,
  },
  toolOutputPruning: {
    topic: 'Tool-output pruning',
    exam: 'The guide lists tool-output pruning as a technique for long sessions.',
    today: 'Prune on the server with context editing. If your own code changes old messages, newer models with preserved thinking can return a 400 error. Shorten a tool result before you send it the first time.',
    url: `${API}/build-with-claude/preserved-thinking/prefix-checks`,
  },
  workspaceKeys: {
    topic: 'Workspace-scoped keys',
    exam: 'The guide compares workspace-scoped keys with admin keys.',
    today: 'The scope is still one workspace, but the old "workspace key" type is legacy. New keys belong to a person or a service account. Where possible, use Workload Identity Federation without a key.',
    url: `${API}/manage-claude/api-keys`,
  },
  mcpTransport: {
    topic: 'MCP transports',
    exam: 'The guide asks for the choice between stdio and HTTP.',
    today: 'HTTP means Streamable HTTP. The older HTTP+SSE transport is deprecated. The spec of 2026-07-28 also removed sessions and the start handshake, and deprecated Sampling, Roots and Logging.',
    url: 'https://modelcontextprotocol.io/specification/2026-07-28/changelog',
  },
};
