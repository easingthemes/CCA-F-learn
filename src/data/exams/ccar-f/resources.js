export const resources = {
  official: [
    { title: 'Anthropic Academy (Skilljar)', url: 'https://anthropic.skilljar.com/' },
    { title: 'CCAR-F Certification Page (guide & registration)', url: 'https://anthropic-partners.skilljar.com/claude-certified-architect-foundations-certification' },
    { title: "Architect's Playbook (diagrams embedded in Domain pages)", url: '/domains/d1' },
  ],
  documentation: [
    { title: 'Claude API Docs', url: 'https://platform.claude.com/docs/en/home' },
    { title: 'Tool Use', url: 'https://platform.claude.com/docs/en/agents-and-tools/tool-use/overview' },
    { title: 'Prompt Engineering', url: 'https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/overview' },
    { title: 'Batch Processing', url: 'https://platform.claude.com/docs/en/build-with-claude/batch-processing' },
    { title: 'Prompt Caching', url: 'https://platform.claude.com/docs/en/build-with-claude/prompt-caching' },
    { title: 'Context Windows', url: 'https://platform.claude.com/docs/en/build-with-claude/context-windows' },
    { title: 'Agent SDK', url: 'https://code.claude.com/docs/en/agent-sdk/overview' },
    { title: 'Claude Code', url: 'https://code.claude.com/docs/en/overview' },
    { title: 'Claude Code Configuration', url: 'https://code.claude.com/docs/en/settings' },
    { title: 'Claude Code CLI Reference', url: 'https://code.claude.com/docs/en/cli-reference' },
    { title: 'Claude Code MCP Integration', url: 'https://code.claude.com/docs/en/mcp' },
    { title: 'Structured Outputs', url: 'https://platform.claude.com/docs/en/build-with-claude/structured-outputs' },
    { title: 'MCP Specification', url: 'https://modelcontextprotocol.io/specification/latest' },
    { title: 'MCP Quickstart', url: 'https://modelcontextprotocol.io/docs/develop/build-server' },
  ],
  cookbooks: [
    { title: 'Claude Cookbooks (GitHub)', url: 'https://github.com/anthropics/claude-cookbooks' },
    { title: 'Agent Patterns', url: 'https://github.com/anthropics/claude-cookbooks/tree/main/patterns/agents' },
    { title: 'Agent SDK Examples', url: 'https://github.com/anthropics/claude-cookbooks/tree/main/claude_agent_sdk' },
    { title: 'Tool Use Examples', url: 'https://github.com/anthropics/claude-cookbooks/tree/main/tool_use' },
  ],
  community: [
    { title: 'Reddit: Passed CCAR-F with 985/1000', url: 'https://www.reddit.com/r/ClaudeAI/comments/1ruf70b/just_passed_the_new_claude_certified_architect/' },
  ],
  coursesToSkip: [
    'AI Fluency: Framework & Foundations (general AI literacy)',
    'AI Fluency for educators / students / nonprofits (audience-specific)',
    'Teaching AI Fluency (instructor course)',
    'Claude with Amazon Bedrock (cloud-specific deployment)',
    "Claude with Google Cloud's Vertex AI (cloud-specific deployment)",
  ],
};

export const courseWatchFors = {
  'Course 2': 'KI Project uses callAI() with Vercel AI SDK wrapping Claude API. You know tool use, structured output, multi-model. Watch for: formal API patterns (prompt caching API, extended thinking mode, RAG) that may differ from SDK abstractions you used.',
  'Course 3': 'Key exam distinction: Tools = model-controlled (Claude decides when to call), Resources = application-controlled (app decides what to expose), Prompts = user-controlled (user selects a pre-built workflow).',
  'Course 4': 'You implemented both stdio and HTTP transports in your MCP servers, plus session management in MoltBook. Watch for: Sampling (server-initiated LLM calls), Roots (file access permissions), and formal transport selection criteria — these may have concepts beyond what you implemented.',
};
