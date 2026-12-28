// Points where the exam guide and the current product differ. `exam` is what guide v1.2 says,
// `today` is what the linked docs say (checked 2026-12-28).
const API = 'https://platform.claude.com/docs/en';
const CODE = 'https://code.claude.com/docs/en';

export const examNotes = {
  agentTool: {
    topic: 'Tool that starts subagents',
    exam: 'The Task tool starts subagents, and allowedTools must include "Task".',
    today: 'The tool is now called Agent. "Task" still works as an alias in settings and agent definitions.',
    url: `${CODE}/sub-agents`,
  },
  stopReasons: {
    topic: 'stop_reason values',
    exam: 'Continue the loop on "tool_use", stop on "end_turn".',
    today: 'More values exist, for example "max_tokens" (cut off), "pause_turn" (send the content back to continue) and "refusal". Production code must handle them too.',
    url: `${API}/build-with-claude/handling-stop-reasons`,
  },
  forcedToolChoice: {
    topic: 'Forced tool_choice',
    exam: '"any" or a named tool guarantees a tool call, and a named tool can fix which step runs first.',
    today: 'The newest models, such as Opus 5.6 and Sonnet 5.6, return a 400 error for both. Use "auto" with a clear request, and strict tools or structured outputs for the format.',
    url: `${API}/agents-and-tools/tool-use/define-tools`,
  },
  strictSchema: {
    topic: 'Schema-compliant output',
    exam: 'tool_use with a JSON schema is the most reliable way to get schema-compliant output.',
    today: 'The guarantee needs strict: true on the tool, or JSON outputs with output_config.format. Without it, types can be wrong or required fields missing. Check stop_reason as well.',
    url: `${API}/build-with-claude/structured-outputs`,
  },
  thinking: {
    topic: 'Extended thinking',
    exam: 'The guide says "extended thinking". An independent review still finds more than extended thinking in the same session.',
    today: 'Extended thinking with a fixed budget is deprecated. Current models use adaptive thinking, and the effort setting controls the depth.',
    url: `${API}/build-with-claude/adaptive-thinking`,
  },
  mcpScopes: {
    topic: 'MCP server scopes',
    exam: 'Two scopes: project (.mcp.json) for the team and user (~/.claude.json) for personal servers.',
    today: 'There is also a local scope, and it is the default. It is private, valid only in the current project, and stored in ~/.claude.json too.',
    url: `${CODE}/mcp`,
  },
  searchTools: {
    topic: 'Grep and Glob',
    exam: 'Built-in tools: Grep searches file contents, Glob finds files by name.',
    today: 'Both are absent by default on macOS, Linux and WSL. Claude runs grep and find through Bash there, so hooks and permission rules see Bash calls.',
    url: `${CODE}/tools-reference`,
  },
  memoryCommand: {
    topic: 'Check which memory files are loaded',
    exam: '/memory shows the loaded memory files.',
    today: '/context all lists the files that are really loaded. /memory is for editing them.',
    url: `${CODE}/memory`,
  },
  pathRules: {
    topic: 'When path-scoped rules load',
    exam: 'Rules with paths load only when Claude edits matching files.',
    today: 'They load when Claude works with matching files, not only when it edits them.',
    url: `${CODE}/memory`,
  },
  allowedTools: {
    topic: 'allowed-tools in a skill',
    exam: 'Restricts which tools the skill can use.',
    today: 'Only pre-approves the listed tools. To block tools, use disallowed-tools or deny rules.',
    url: `${CODE}/skills`,
  },
  argumentHint: {
    topic: 'argument-hint in a skill',
    exam: 'Prompts developers for required parameters when they call the skill without arguments.',
    today: 'Only a hint in autocomplete. It does not enforce input, so the skill must handle missing arguments.',
    url: `${CODE}/skills`,
  },
};
